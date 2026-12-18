import 'dotenv/config';
import express from 'express';
import type { Request, Response } from 'express';
import crypto from 'node:crypto';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import {
  FREE_SHIPPING_THRESHOLD_INR,
  STANDARD_SHIPPING_FEE_INR,
  resolveBagCatalogItem,
} from './src/data/catalog.ts';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

interface OrderItemRecord {
  id: string;
  name: string;
  category: string;
  unitPriceInr: number;
  quantity: number;
  lineTotalInr: number;
}

interface CustomerDetails {
  name: string;
  phone: string;
  email: string;
  address: string;
  city: string;
  pincode: string;
}

type PaymentMethod = 'razorpay' | 'stripe' | 'cod' | 'sandbox';
type OrderStatus = 'PENDING_PAYMENT' | 'PAID' | 'PAID_SANDBOX' | 'CONFIRMED_COD' | 'FAILED';

interface OrderRecord {
  orderId: string;
  accessToken: string;
  items: OrderItemRecord[];
  subtotalInr: number;
  shippingInr: number;
  totalInr: number;
  currency: 'INR';
  customer: CustomerDetails;
  paymentMethod: PaymentMethod;
  status: OrderStatus;
  paymentReference?: string;
  gatewayOrderId?: string;
  paymentChannelLabel?: string;
  createdAt: string;
  updatedAt: string;
}

const ordersStore = new Map<string, OrderRecord>();

function getRazorpayConfig() {
  const keyId = process.env.RAZORPAY_KEY_ID?.trim() || '';
  const keySecret = process.env.RAZORPAY_KEY_SECRET?.trim() || '';
  return {
    enabled: Boolean(keyId && keySecret),
    keyId,
    keySecret,
  };
}

function getStripeConfig() {
  const secretKey = process.env.STRIPE_SECRET_KEY?.trim() || '';
  return {
    enabled: Boolean(secretKey),
    secretKey,
  };
}

function resolveAppOrigin(req: Request): string {
  const envOrigin = process.env.APP_URL?.trim();
  if (envOrigin && envOrigin.startsWith('http')) {
    return envOrigin.replace(/\/+$/, '');
  }
  const forwardedProto = req.get('x-forwarded-proto');
  const proto = forwardedProto === 'https' || req.protocol === 'https' ? 'https' : 'http';
  const host = req.get('x-forwarded-host') || req.get('host') || 'localhost:3000';
  // Allowlist host characters to prevent header injection
  const safeHost = /^[a-zA-Z0-9.:-]+$/.test(host) ? host : 'localhost:3000';
  return `${proto}://${safeHost}`;
}

function sanitizeOrderForClient(order: OrderRecord) {
  return {
    orderId: order.orderId,
    items: order.items,
    subtotalInr: order.subtotalInr,
    shippingInr: order.shippingInr,
    totalInr: order.totalInr,
    currency: order.currency,
    customer: order.customer,
    paymentMethod: order.paymentMethod,
    status: order.status,
    paymentReference: order.paymentReference,
    paymentChannelLabel: order.paymentChannelLabel,
    createdAt: order.createdAt,
  };
}

function validateCustomerInput(raw: unknown): { valid: true; data: CustomerDetails } | { valid: false; error: string } {
  if (!raw || typeof raw !== 'object') {
    return { valid: false, error: 'Customer details are required.' };
  }
  const body = raw as Record<string, unknown>;
  const name = typeof body.name === 'string' ? body.name.trim() : '';
  const phone = typeof body.phone === 'string' ? body.phone.replace(/[\s()-]/g, '').trim() : '';
  const email = typeof body.email === 'string' ? body.email.trim() : '';
  const address = typeof body.address === 'string' ? body.address.trim() : '';
  const city = typeof body.city === 'string' ? body.city.trim() : '';
  const pincode = typeof body.pincode === 'string' ? body.pincode.trim() : '';

  if (name.length < 2 || name.length > 80) {
    return { valid: false, error: 'Please enter a valid full name.' };
  }
  if (!/^\+?\d{10,15}$/.test(phone)) {
    return { valid: false, error: 'Please enter a valid 10-digit mobile number.' };
  }
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email) || email.length > 120) {
    return { valid: false, error: 'Please enter a valid email address.' };
  }
  if (address.length < 5 || address.length > 220) {
    return { valid: false, error: 'Please enter a complete delivery street address.' };
  }
  if (city.length < 2 || city.length > 60) {
    return { valid: false, error: 'Please enter a valid city.' };
  }
  if (!/^[a-zA-Z0-9\s-]{4,10}$/.test(pincode)) {
    return { valid: false, error: 'Please enter a valid 6-digit PIN / postal code.' };
  }

  return {
    valid: true,
    data: { name, phone, email, address, city, pincode },
  };
}

async function createServer() {
  const app = express();
  app.set('trust proxy', 1);
  app.use(express.json({ limit: '100kb' }));

  app.get('/api/health', (_req: Request, res: Response) => {
    res.json({ status: 'ok', service: 'pawfurrs-payments' });
  });

  // Returns public gateway capability flags (never returns private secrets)
  app.get('/api/payments/config', (_req: Request, res: Response) => {
    const razorpay = getRazorpayConfig();
    const stripe = getStripeConfig();

    res.json({
      currency: 'INR',
      freeShippingThresholdInr: FREE_SHIPPING_THRESHOLD_INR,
      standardShippingFeeInr: STANDARD_SHIPPING_FEE_INR,
      gateways: {
        razorpay: {
          enabled: razorpay.enabled,
          keyId: razorpay.enabled ? razorpay.keyId : null,
        },
        stripe: {
          enabled: stripe.enabled,
        },
        cod: {
          enabled: true,
        },
        sandboxAvailable: !razorpay.enabled || !stripe.enabled,
      },
    });
  });

  // Authoritative order creation & payment initiation
  app.post('/api/orders/create', async (req: Request, res: Response) => {
    try {
      const body = req.body as Record<string, unknown>;
      const rawItems = Array.isArray(body?.items) ? body.items : [];
      const requestedMethod = typeof body?.paymentMethod === 'string' ? body.paymentMethod : '';

      if (!['razorpay', 'stripe', 'cod', 'sandbox'].includes(requestedMethod)) {
        res.status(400).json({ error: 'Unsupported payment method selected.' });
        return;
      }

      if (rawItems.length === 0 || rawItems.length > 20) {
        res.status(400).json({ error: 'Your bag must contain at least one valid product.' });
        return;
      }

      const customerResult = validateCustomerInput(body?.customer);
      if (!customerResult.valid) {
        res.status(400).json({ error: customerResult.error });
        return;
      }

      // Merge duplicate IDs & compute authoritative prices from shared catalog
      const mergedQuantities = new Map<string, number>();
      for (const entry of rawItems) {
        if (!entry || typeof entry !== 'object') {
          res.status(400).json({ error: 'Invalid item format.' });
          return;
        }
        const itemId = typeof (entry as Record<string, unknown>).id === 'string'
          ? ((entry as Record<string, unknown>).id as string)
          : '';
        const resolved = resolveBagCatalogItem(itemId);
        const qty = Number((entry as Record<string, unknown>).quantity);
        if (!resolved || !Number.isInteger(qty) || qty < 1 || qty > 20) {
          res.status(400).json({ error: 'Invalid product or quantity requested.' });
          return;
        }
        const current = mergedQuantities.get(resolved.id) || 0;
        if (current + qty > 20) {
          res.status(400).json({ error: 'Maximum quantity per item is 20.' });
          return;
        }
        mergedQuantities.set(resolved.id, current + qty);
      }

      const items: OrderItemRecord[] = [];
      let subtotalInr = 0;

      for (const [id, quantity] of mergedQuantities.entries()) {
        const catalogItem = resolveBagCatalogItem(id)!;
        const lineTotalInr = catalogItem.priceInr * quantity;
        subtotalInr += lineTotalInr;
        items.push({
          id: catalogItem.id,
          name: catalogItem.name,
          category: catalogItem.category,
          unitPriceInr: catalogItem.priceInr,
          quantity,
          lineTotalInr,
        });
      }

      const shippingInr = subtotalInr >= FREE_SHIPPING_THRESHOLD_INR ? 0 : STANDARD_SHIPPING_FEE_INR;
      const totalInr = subtotalInr + shippingInr;

      const orderId = `PF-${new Date().getFullYear()}-${crypto.randomBytes(3).toString('hex').toUpperCase()}`;
      const accessToken = crypto.randomBytes(24).toString('hex');
      const now = new Date().toISOString();

      const paymentMethod = requestedMethod as PaymentMethod;
      const order: OrderRecord = {
        orderId,
        accessToken,
        items,
        subtotalInr,
        shippingInr,
        totalInr,
        currency: 'INR',
        customer: customerResult.data,
        paymentMethod,
        status: paymentMethod === 'cod' ? 'CONFIRMED_COD' : 'PENDING_PAYMENT',
        paymentChannelLabel: paymentMethod === 'cod' ? 'Cash on Delivery' : undefined,
        paymentReference: paymentMethod === 'cod' ? `COD-${orderId}` : undefined,
        createdAt: now,
        updatedAt: now,
      };

      // Handle live Razorpay order creation
      if (paymentMethod === 'razorpay') {
        const razorpay = getRazorpayConfig();
        if (razorpay.enabled) {
          const authHeader = Buffer.from(`${razorpay.keyId}:${razorpay.keySecret}`).toString('base64');
          const rzpResp = await fetch('https://api.razorpay.com/v1/orders', {
            method: 'POST',
            headers: {
              Authorization: `Basic ${authHeader}`,
              'Content-Type': 'application/json',
            },
            body: JSON.stringify({
              amount: totalInr * 100, // Razorpay expects amount in paise
              currency: 'INR',
              receipt: orderId,
              notes: {
                orderId,
                customerEmail: customerResult.data.email,
              },
            }),
          });

          if (!rzpResp.ok) {
            const errText = await rzpResp.text();
            console.error('Razorpay order creation failed:', rzpResp.status, errText);
            res.status(502).json({ error: 'Unable to reach Razorpay payment gateway right now.' });
            return;
          }

          const rzpData = (await rzpResp.json()) as { id: string; amount: number; currency: string };
          order.gatewayOrderId = rzpData.id;
          ordersStore.set(orderId, order);

          res.status(201).json({
            mode: 'razorpay_live',
            orderToken: accessToken,
            order: sanitizeOrderForClient(order),
            razorpayOrder: {
              id: rzpData.id,
              amount: rzpData.amount,
              currency: rzpData.currency,
              keyId: razorpay.keyId,
            },
          });
          return;
        }

        // Sandbox fallback when Razorpay keys are not configured yet
        ordersStore.set(orderId, order);
        res.status(201).json({
          mode: 'sandbox',
          gatewayName: 'Razorpay (UPI / Cards / NetBanking)',
          orderToken: accessToken,
          order: sanitizeOrderForClient(order),
        });
        return;
      }

      // Handle live Stripe Checkout Session creation
      if (paymentMethod === 'stripe') {
        const stripe = getStripeConfig();
        if (stripe.enabled) {
          const origin = resolveAppOrigin(req);
          const params = new URLSearchParams();
          params.append('mode', 'payment');
          params.append(
            'success_url',
            `${origin}/?payment=stripe_success&order_id=${encodeURIComponent(orderId)}&token=${encodeURIComponent(accessToken)}&session_id={CHECKOUT_SESSION_ID}`
          );
          params.append(
            'cancel_url',
            `${origin}/?payment=stripe_cancelled&order_id=${encodeURIComponent(orderId)}`
          );
          params.append('customer_email', customerResult.data.email);
          params.append('metadata[orderId]', orderId);

          items.forEach((item, index) => {
            params.append(`line_items[${index}][price_data][currency]`, 'inr');
            params.append(`line_items[${index}][price_data][product_data][name]`, item.name);
            params.append(
              `line_items[${index}][price_data][unit_amount]`,
              String(item.unitPriceInr * 100)
            );
            params.append(`line_items[${index}][quantity]`, String(item.quantity));
          });

          if (shippingInr > 0) {
            const shipIdx = items.length;
            params.append(`line_items[${shipIdx}][price_data][currency]`, 'inr');
            params.append(`line_items[${shipIdx}][price_data][product_data][name]`, 'Standard Delivery');
            params.append(`line_items[${shipIdx}][price_data][unit_amount]`, String(shippingInr * 100));
            params.append(`line_items[${shipIdx}][quantity]`, '1');
          }

          const stripeResp = await fetch('https://api.stripe.com/v1/checkout/sessions', {
            method: 'POST',
            headers: {
              Authorization: `Bearer ${stripe.secretKey}`,
              'Content-Type': 'application/x-www-form-urlencoded',
            },
            body: params.toString(),
          });

          if (!stripeResp.ok) {
            const errText = await stripeResp.text();
            console.error('Stripe session creation failed:', stripeResp.status, errText);
            res.status(502).json({ error: 'Unable to initialize Stripe Checkout session right now.' });
            return;
          }

          const stripeSession = (await stripeResp.json()) as { id: string; url: string };
          order.gatewayOrderId = stripeSession.id;
          ordersStore.set(orderId, order);

          res.status(201).json({
            mode: 'stripe_live',
            orderToken: accessToken,
            order: sanitizeOrderForClient(order),
            stripeCheckoutUrl: stripeSession.url,
          });
          return;
        }

        // Sandbox fallback when Stripe secret key is not configured yet
        ordersStore.set(orderId, order);
        res.status(201).json({
          mode: 'sandbox',
          gatewayName: 'Stripe (Credit / Debit Card)',
          orderToken: accessToken,
          order: sanitizeOrderForClient(order),
        });
        return;
      }

      // Cash on Delivery or explicit sandbox
      ordersStore.set(orderId, order);
      res.status(201).json({
        mode: paymentMethod === 'cod' ? 'cod' : 'sandbox',
        orderToken: accessToken,
        order: sanitizeOrderForClient(order),
      });
    } catch (err) {
      console.error('Error creating order:', err);
      res.status(500).json({ error: 'Internal server error while creating your order.' });
    }
  });

  // Verify Razorpay Payment Signature (HMAC-SHA256)
  app.post('/api/payments/razorpay/verify', (req: Request, res: Response) => {
    const razorpay = getRazorpayConfig();
    if (!razorpay.enabled) {
      res.status(400).json({ error: 'Live Razorpay gateway is not configured.' });
      return;
    }

    const body = req.body as Record<string, unknown>;
    const orderId = typeof body.orderId === 'string' ? body.orderId : '';
    const orderToken = typeof body.orderToken === 'string' ? body.orderToken : '';
    const rzpOrderId = typeof body.razorpay_order_id === 'string' ? body.razorpay_order_id : '';
    const rzpPaymentId = typeof body.razorpay_payment_id === 'string' ? body.razorpay_payment_id : '';
    const rzpSignature = typeof body.razorpay_signature === 'string' ? body.razorpay_signature : '';

    const order = ordersStore.get(orderId);
    if (!order || order.accessToken !== orderToken) {
      res.status(404).json({ error: 'Order not found or unauthorized.' });
      return;
    }

    if (!order.gatewayOrderId || order.gatewayOrderId !== rzpOrderId || !rzpPaymentId || !rzpSignature) {
      res.status(400).json({ error: 'Invalid payment verification payload.' });
      return;
    }

    const expectedSignature = crypto
      .createHmac('sha256', razorpay.keySecret)
      .update(`${rzpOrderId}|${rzpPaymentId}`)
      .digest('hex');

    const sigBuffer = Buffer.from(rzpSignature, 'utf8');
    const expectedBuffer = Buffer.from(expectedSignature, 'utf8');

    if (sigBuffer.length !== expectedBuffer.length || !crypto.timingSafeEqual(sigBuffer, expectedBuffer)) {
      order.status = 'FAILED';
      order.updatedAt = new Date().toISOString();
      res.status(400).json({ error: 'Payment signature verification failed.' });
      return;
    }

    order.status = 'PAID';
    order.paymentReference = rzpPaymentId;
    order.paymentChannelLabel = 'Paid via Razorpay';
    order.updatedAt = new Date().toISOString();

    res.json({ verified: true, order: sanitizeOrderForClient(order) });
  });

  // Verify Stripe Checkout Session return
  app.post('/api/payments/stripe/verify', async (req: Request, res: Response) => {
    const stripe = getStripeConfig();
    if (!stripe.enabled) {
      res.status(400).json({ error: 'Live Stripe gateway is not configured.' });
      return;
    }

    const body = req.body as Record<string, unknown>;
    const orderId = typeof body.orderId === 'string' ? body.orderId : '';
    const orderToken = typeof body.orderToken === 'string' ? body.orderToken : '';
    const sessionId = typeof body.sessionId === 'string' ? body.sessionId : '';

    const order = ordersStore.get(orderId);
    if (!order || order.accessToken !== orderToken) {
      res.status(404).json({ error: 'Order not found or unauthorized.' });
      return;
    }

    if (!sessionId || order.gatewayOrderId !== sessionId) {
      res.status(400).json({ error: 'Invalid Stripe session reference.' });
      return;
    }

    try {
      const resp = await fetch(`https://api.stripe.com/v1/checkout/sessions/${encodeURIComponent(sessionId)}`, {
        headers: { Authorization: `Bearer ${stripe.secretKey}` },
      });

      if (!resp.ok) {
        res.status(502).json({ error: 'Could not verify payment with Stripe.' });
        return;
      }

      const session = (await resp.json()) as {
        payment_status?: string;
        payment_intent?: string;
      };

      if (session.payment_status !== 'paid') {
        res.status(400).json({ error: 'Payment has not completed yet.' });
        return;
      }

      order.status = 'PAID';
      order.paymentReference = session.payment_intent || sessionId;
      order.paymentChannelLabel = 'Paid via Stripe';
      order.updatedAt = new Date().toISOString();

      res.json({ verified: true, order: sanitizeOrderForClient(order) });
    } catch (err) {
      console.error('Stripe verify error:', err);
      res.status(500).json({ error: 'Error verifying Stripe payment.' });
    }
  });

  // Complete Sandbox Payment (for preview/testing when live API keys are not yet configured)
  app.post('/api/payments/sandbox/complete', (req: Request, res: Response) => {
    const body = req.body as Record<string, unknown>;
    const orderId = typeof body.orderId === 'string' ? body.orderId : '';
    const orderToken = typeof body.orderToken === 'string' ? body.orderToken : '';
    const channel = typeof body.channel === 'string' ? body.channel : 'upi';
    const upiId = typeof body.upiId === 'string' ? body.upiId.trim() : '';

    const order = ordersStore.get(orderId);
    if (!order || order.accessToken !== orderToken) {
      res.status(404).json({ error: 'Order not found or unauthorized.' });
      return;
    }

    if (order.status !== 'PENDING_PAYMENT') {
      res.status(400).json({ error: 'Order is no longer pending payment.' });
      return;
    }

    if (channel === 'upi' && upiId && !/^[a-zA-Z0-9._-]{2,}@[a-zA-Z0-9]{2,}$/.test(upiId)) {
      res.status(400).json({ error: 'Please enter a valid UPI ID (e.g., name@okaxis).' });
      return;
    }

    const label =
      channel === 'upi'
        ? `UPI Test Mode (${upiId || 'GPay / PhonePe'})`
        : channel === 'netbanking'
          ? 'NetBanking Test Mode'
          : 'Card Test Mode';

    order.status = 'PAID_SANDBOX';
    order.paymentReference = `TEST-${crypto.randomBytes(4).toString('hex').toUpperCase()}`;
    order.paymentChannelLabel = label;
    order.updatedAt = new Date().toISOString();

    res.json({ verified: true, order: sanitizeOrderForClient(order) });
  });

  // Protected order lookup using per-order token
  app.get('/api/orders/:orderId', (req: Request, res: Response) => {
    const orderId = typeof req.params.orderId === 'string' ? req.params.orderId : '';
    const token = typeof req.query.token === 'string' ? req.query.token : req.get('x-order-token') || '';
    const order = ordersStore.get(orderId);

    if (!order || !token || order.accessToken !== token) {
      res.status(404).json({ error: 'Order not found.' });
      return;
    }

    res.json({ order: sanitizeOrderForClient(order) });
  });

  // Mount Vite dev middleware or serve production static assets
  if (process.env.NODE_ENV !== 'production') {
    const { createServer: createViteServer } = await import('vite');
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: 'spa',
    });
    app.use(vite.middlewares);
  } else {
    const distDir = path.resolve(__dirname, 'dist');
    app.use(express.static(distDir));
    app.get('*', (_req: Request, res: Response) => {
      res.sendFile(path.join(distDir, 'index.html'));
    });
  }

  const port = Number(process.env.PORT) || 3000;
  app.listen(port, '0.0.0.0', () => {
    console.log(`Pawfurrs server listening on http://0.0.0.0:${port}`);
  });
}

createServer().catch((err) => {
  console.error('Failed to start Pawfurrs server:', err);
  process.exit(1);
});

import React, { useState, useEffect } from 'react';
import { useCart } from '../context/CartContext';
import { CATALOG_ITEMS } from '../data/catalog';
import { buildWhatsAppLink } from '../data/pawfurrsData';
import {
  X,
  ShoppingBag,
  Plus,
  Minus,
  Trash2,
  ShieldCheck,
  CreditCard,
  Smartphone,
  Banknote,
  ArrowLeft,
  CheckCircle2,
  Lock,
  MessageCircle,
  Loader2,
  AlertCircle,
} from 'lucide-react';

interface GatewayConfigResponse {
  currency: string;
  freeShippingThresholdInr: number;
  standardShippingFeeInr: number;
  gateways: {
    razorpay: { enabled: boolean; keyId: string | null };
    stripe: { enabled: boolean };
    cod: { enabled: boolean };
    sandboxAvailable: boolean;
  };
}

interface OrderReceipt {
  orderId: string;
  items: Array<{
    id: string;
    name: string;
    category: string;
    unitPriceInr: number;
    quantity: number;
    lineTotalInr: number;
  }>;
  subtotalInr: number;
  shippingInr: number;
  totalInr: number;
  currency: string;
  customer: {
    name: string;
    phone: string;
    email: string;
    address: string;
    city: string;
    pincode: string;
  };
  paymentMethod: string;
  status: string;
  paymentReference?: string;
  paymentChannelLabel?: string;
  createdAt: string;
}

type DrawerStep = 'bag' | 'checkout' | 'sandbox_pay' | 'receipt';
type PaymentMethodChoice = 'razorpay' | 'stripe' | 'cod';
type SandboxChannel = 'upi' | 'card' | 'netbanking';

declare global {
  interface Window {
    Razorpay?: new (options: Record<string, unknown>) => {
      open: () => void;
    };
  }
}

function loadRazorpayScript(): Promise<boolean> {
  return new Promise((resolve) => {
    if (window.Razorpay) {
      resolve(true);
      return;
    }
    const existing = document.querySelector('script[src="https://checkout.razorpay.com/v1/checkout.js"]');
    if (existing) {
      existing.addEventListener('load', () => resolve(true));
      existing.addEventListener('error', () => resolve(false));
      return;
    }
    const script = document.createElement('script');
    script.src = 'https://checkout.razorpay.com/v1/checkout.js';
    script.async = true;
    script.onload = () => resolve(true);
    script.onerror = () => resolve(false);
    document.body.appendChild(script);
  });
}

export const CheckoutDrawer: React.FC = () => {
  const {
    items,
    totalCount,
    isDrawerOpen,
    openDrawer,
    closeDrawer,
    addItem,
    updateQuantity,
    removeItem,
    clearBag,
  } = useCart();

  const [step, setStep] = useState<DrawerStep>('bag');
  const [gatewayConfig, setGatewayConfig] = useState<GatewayConfigResponse | null>(null);
  const [paymentMethod, setPaymentMethod] = useState<PaymentMethodChoice>('razorpay');
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [errorMsg, setErrorMsg] = useState<string | null>(null);

  // Customer form state
  const [name, setName] = useState('');
  const [phone, setPhone] = useState('');
  const [email, setEmail] = useState('');
  const [address, setAddress] = useState('');
  const [city, setCity] = useState('Bangalore');
  const [pincode, setPincode] = useState('');

  // Pending order / sandbox state
  const [pendingOrder, setPendingOrder] = useState<OrderReceipt | null>(null);
  const [pendingToken, setPendingToken] = useState<string>('');
  const [pendingGatewayLabel, setPendingGatewayLabel] = useState<string>('');
  const [sandboxChannel, setSandboxChannel] = useState<SandboxChannel>('upi');
  const [upiId, setUpiId] = useState('petparent@okaxis');

  // Final receipt state
  const [receipt, setReceipt] = useState<OrderReceipt | null>(null);

  // Fetch gateway config when drawer opens
  useEffect(() => {
    if (!isDrawerOpen) return;
    fetch('/api/payments/config')
      .then((res) => (res.ok ? res.json() : null))
      .then((data: GatewayConfigResponse | null) => {
        if (data) setGatewayConfig(data);
      })
      .catch(() => {
        // Non-blocking fallback
      });
  }, [isDrawerOpen]);

  // Handle Stripe Checkout return URL query params
  useEffect(() => {
    const params = new URLSearchParams(window.location.search);
    const paymentParam = params.get('payment');
    const orderId = params.get('order_id');
    const token = params.get('token');
    const sessionId = params.get('session_id');

    if (paymentParam === 'stripe_success' && orderId && token && sessionId) {
      openDrawer();
      setIsSubmitting(true);
      setErrorMsg(null);
      fetch('/api/payments/stripe/verify', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ orderId, orderToken: token, sessionId }),
      })
        .then(async (res) => {
          const data = await res.json();
          if (!res.ok) throw new Error(data.error || 'Could not verify Stripe payment.');
          setReceipt(data.order);
          setStep('receipt');
          clearBag();
        })
        .catch((err: unknown) => {
          setErrorMsg(err instanceof Error ? err.message : 'Payment verification failed.');
          setStep('checkout');
        })
        .finally(() => {
          setIsSubmitting(false);
          window.history.replaceState({}, '', window.location.pathname);
        });
    } else if (paymentParam === 'stripe_cancelled') {
      openDrawer();
      setStep('checkout');
      setErrorMsg('Card checkout was cancelled. You can retry or choose another payment method.');
      window.history.replaceState({}, '', window.location.pathname);
    }
  }, [openDrawer, clearBag]);

  // Reset back to bag view if closed after viewing receipt
  const handleClose = () => {
    closeDrawer();
    if (step === 'receipt') {
      setTimeout(() => {
        setStep('bag');
        setReceipt(null);
        setErrorMsg(null);
      }, 250);
    }
  };

  const handleCheckoutSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setErrorMsg(null);

    if (items.length === 0) {
      setErrorMsg('Your bag is empty.');
      return;
    }

    setIsSubmitting(true);

    try {
      const response = await fetch('/api/orders/create', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          items: items.map((line) => ({ id: line.item.id, quantity: line.quantity })),
          customer: {
            name: name.trim(),
            phone: phone.trim(),
            email: email.trim(),
            address: address.trim(),
            city: city.trim(),
            pincode: pincode.trim(),
          },
          paymentMethod,
        }),
      });

      const data = await response.json();
      if (!response.ok) {
        throw new Error(data.error || 'Unable to process checkout. Please check your details.');
      }

      if (data.mode === 'cod') {
        setReceipt(data.order);
        setStep('receipt');
        clearBag();
        return;
      }

      if (data.mode === 'stripe_live' && data.stripeCheckoutUrl) {
        window.location.href = data.stripeCheckoutUrl;
        return;
      }

      if (data.mode === 'razorpay_live' && data.razorpayOrder) {
        const loaded = await loadRazorpayScript();
        if (!loaded || !window.Razorpay) {
          throw new Error('Could not load Razorpay checkout SDK. Please try again.');
        }

        const options: Record<string, unknown> = {
          key: data.razorpayOrder.keyId,
          amount: data.razorpayOrder.amount,
          currency: data.razorpayOrder.currency,
          name: 'PAWFURRS',
          description: `Order ${data.order.orderId} · Spoiling Pets Since Day 1`,
          order_id: data.razorpayOrder.id,
          prefill: {
            name: data.order.customer.name,
            email: data.order.customer.email,
            contact: data.order.customer.phone,
          },
          theme: {
            color: '#244A3B',
          },
          handler: async (rzpResponse: Record<string, string>) => {
            try {
              setIsSubmitting(true);
              const verifyRes = await fetch('/api/payments/razorpay/verify', {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify({
                  orderId: data.order.orderId,
                  orderToken: data.orderToken,
                  razorpay_order_id: rzpResponse.razorpay_order_id,
                  razorpay_payment_id: rzpResponse.razorpay_payment_id,
                  razorpay_signature: rzpResponse.razorpay_signature,
                }),
              });
              const verifyData = await verifyRes.json();
              if (!verifyRes.ok) {
                throw new Error(verifyData.error || 'Payment verification failed.');
              }
              setReceipt(verifyData.order);
              setStep('receipt');
              clearBag();
            } catch (err: unknown) {
              setErrorMsg(err instanceof Error ? err.message : 'Payment verification failed.');
            } finally {
              setIsSubmitting(false);
            }
          },
        };

        const rzp = new window.Razorpay(options);
        rzp.open();
        return;
      }

      // Sandbox / Preview mode
      setPendingOrder(data.order);
      setPendingToken(data.orderToken);
      setPendingGatewayLabel(data.gatewayName || 'Online Payment Gateway');
      setStep('sandbox_pay');
    } catch (err: unknown) {
      setErrorMsg(err instanceof Error ? err.message : 'Something went wrong during checkout.');
    } finally {
      setIsSubmitting(false);
    }
  };

  const handleSandboxAuthorize = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!pendingOrder || !pendingToken) return;
    setErrorMsg(null);
    setIsSubmitting(true);

    try {
      const response = await fetch('/api/payments/sandbox/complete', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          orderId: pendingOrder.orderId,
          orderToken: pendingToken,
          channel: sandboxChannel,
          upiId: sandboxChannel === 'upi' ? upiId : undefined,
        }),
      });

      const data = await response.json();
      if (!response.ok) {
        throw new Error(data.error || 'Unable to authorize test payment.');
      }

      setReceipt(data.order);
      setStep('receipt');
      clearBag();
    } catch (err: unknown) {
      setErrorMsg(err instanceof Error ? err.message : 'Unable to complete payment.');
    } finally {
      setIsSubmitting(false);
    }
  };

  if (!isDrawerOpen) return null;

  const isLiveGatewayReady =
    (paymentMethod === 'razorpay' && gatewayConfig?.gateways.razorpay.enabled) ||
    (paymentMethod === 'stripe' && gatewayConfig?.gateways.stripe.enabled);

  return (
    <div
      className="fixed inset-0 z-50 flex flex-col justify-end sm:flex-row sm:justify-end bg-black/50 backdrop-blur-xs"
      role="dialog"
      aria-modal="true"
      aria-label="Order Bag and Payment Checkout"
    >
      {/* Backdrop click closes */}
      <div className="flex-1" onClick={handleClose} aria-hidden="true" />

      {/* Mobile Bottom Sheet / Desktop Slide-over panel */}
      <div className="w-full sm:max-w-lg bg-[#FFF9F2] text-[#292B28] max-h-[92dvh] sm:max-h-full sm:h-full rounded-t-3xl sm:rounded-none flex flex-col shadow-2xl border-t sm:border-t-0 sm:border-l border-[#244A3B]/15 animate-in slide-in-from-bottom sm:slide-in-from-right duration-250 overflow-hidden">
        {/* Mobile Sheet Drag Handle */}
        <div className="sm:hidden bg-white pt-2.5 pb-1 flex justify-center shrink-0">
          <span className="w-10 h-1.5 rounded-full bg-[#244A3B]/20" aria-hidden="true" />
        </div>

        {/* Drawer Header */}
        <div className="px-5 sm:px-6 py-3.5 sm:py-4 bg-white border-b border-[#244A3B]/10 flex items-center justify-between shrink-0">
          <div className="flex items-center gap-3">
            {(step === 'checkout' || step === 'sandbox_pay') && (
              <button
                type="button"
                onClick={() => {
                  setErrorMsg(null);
                  setStep(step === 'sandbox_pay' ? 'checkout' : 'bag');
                }}
                className="p-2 -ml-2 rounded-lg text-[#244A3B] hover:bg-[#FFF9F2] transition-colors"
                aria-label="Go back"
              >
                <ArrowLeft className="w-5 h-5" />
              </button>
            )}
            <div className="flex items-center gap-2">
              <ShoppingBag className="w-5 h-5 text-[#244A3B]" />
              <h2 className="text-lg font-bold text-[#244A3B]">
                {step === 'bag' && `Order Bag (${totalCount})`}
                {step === 'checkout' && 'Delivery & Payment'}
                {step === 'sandbox_pay' && 'Gateway Authorization'}
                {step === 'receipt' && 'Order Confirmed'}
              </h2>
            </div>
          </div>

          <button
            type="button"
            onClick={handleClose}
            className="p-2 rounded-full text-[#292B28]/70 hover:text-[#244A3B] hover:bg-[#FFF9F2] transition-colors"
            aria-label="Close drawer"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Drawer Scrollable Body */}
        <div className="flex-1 overflow-y-auto px-6 py-5 space-y-5">
          {errorMsg && (
            <div className="p-3.5 rounded-xl bg-red-50 border border-red-200 text-red-800 text-xs sm:text-sm flex items-start gap-2.5">
              <AlertCircle className="w-4 h-4 shrink-0 mt-0.5 text-red-600" />
              <span>{errorMsg}</span>
            </div>
          )}

          {/* STEP 1: BAG */}
          {step === 'bag' && (
            <>
              {items.length === 0 ? (
                <div className="py-12 text-center space-y-5">
                  <div className="w-16 h-16 rounded-2xl bg-[#C8D8C0]/30 text-[#244A3B] flex items-center justify-center mx-auto">
                    <ShoppingBag className="w-8 h-8" />
                  </div>
                  <div>
                    <h3 className="text-lg font-bold text-[#244A3B]">Your Pawfurrs Bag is Empty</h3>
                    <p className="text-sm text-[#292B28]/70 mt-1 max-w-xs mx-auto">
                      Add our curated pet essentials or the 4-in-1 Signature Combo to check out with UPI, Card, or Cash on Delivery.
                    </p>
                  </div>

                  <div className="pt-2 space-y-2.5 max-w-xs mx-auto">
                    <button
                      type="button"
                      onClick={() => addItem('premium-combo', true)}
                      className="w-full py-3 px-4 rounded-xl bg-[#244A3B] text-white text-sm font-bold hover:bg-[#1a372c] transition-colors"
                    >
                      Add Premium Combo
                    </button>
                    <div className="grid grid-cols-2 gap-2">
                      {CATALOG_ITEMS.slice(0, 2).map((prod) => (
                        <button
                          key={prod.id}
                          type="button"
                          onClick={() => addItem(prod.id, true)}
                          className="py-2.5 px-3 rounded-xl bg-white border border-[#244A3B]/15 text-xs font-semibold text-[#244A3B] hover:border-[#244A3B]/40 transition-colors"
                        >
                          + {prod.category}
                        </button>
                      ))}
                    </div>
                  </div>
                </div>
              ) : (
                <>
                  {/* Line Items */}
                  <div className="space-y-3">
                    {items.map(({ item, quantity }) => (
                      <div
                        key={item.id}
                        className="p-3.5 rounded-2xl bg-white border border-[#244A3B]/10 flex gap-3.5 items-center"
                      >
                        <img
                          src={item.image}
                          alt={item.name}
                          className="w-16 h-16 rounded-xl object-cover shrink-0 bg-[#FFF9F2]"
                          referrerPolicy="no-referrer"
                        />
                        <div className="flex-1 min-w-0">
                          <span className="text-[11px] uppercase tracking-wider font-semibold text-[#244A3B]/60 block">
                            {item.category}
                          </span>
                          <h4 className="text-sm font-bold text-[#244A3B] truncate">
                            {item.name}
                          </h4>
                        </div>

                        <div className="flex flex-col items-end gap-2">
                          <button
                            type="button"
                            onClick={() => removeItem(item.id)}
                            className="p-1 text-[#292B28]/40 hover:text-red-600 transition-colors"
                            aria-label={`Remove ${item.name}`}
                          >
                            <Trash2 className="w-4 h-4" />
                          </button>

                          <div className="inline-flex items-center rounded-lg border border-[#244A3B]/15 bg-[#FFF9F2]">
                            <button
                              type="button"
                              onClick={() => updateQuantity(item.id, quantity - 1)}
                              className="w-7 h-7 flex items-center justify-center text-[#244A3B] hover:bg-[#C8D8C0]/30 rounded-l-lg"
                              aria-label="Decrease quantity"
                            >
                              <Minus className="w-3.5 h-3.5" />
                            </button>
                            <span className="w-7 text-center text-xs font-bold text-[#244A3B] tabular-nums">
                              {quantity}
                            </span>
                            <button
                              type="button"
                              onClick={() => updateQuantity(item.id, quantity + 1)}
                              className="w-7 h-7 flex items-center justify-center text-[#244A3B] hover:bg-[#C8D8C0]/30 rounded-r-lg"
                              aria-label="Increase quantity"
                            >
                              <Plus className="w-3.5 h-3.5" />
                            </button>
                          </div>
                        </div>
                      </div>
                    ))}
                  </div>
                </>
              )}
            </>
          )}

          {/* STEP 2: DELIVERY & PAYMENT GATEWAY SELECTION */}
          {step === 'checkout' && (
            <form id="pawfurrs-checkout-form" onSubmit={handleCheckoutSubmit} className="space-y-5">
              {/* Customer Details */}
              <div className="p-4 rounded-2xl bg-white border border-[#244A3B]/10 space-y-3.5">
                <h3 className="text-xs font-bold uppercase tracking-wider text-[#244A3B]">
                  1. Delivery Details
                </h3>

                <div>
                  <label className="block text-xs font-semibold text-[#292B28] mb-1">
                    Full Name *
                  </label>
                  <input
                    type="text"
                    required
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    placeholder="e.g. Ananya Deshmukh"
                    className="w-full px-3.5 py-2.5 text-sm bg-[#FFF9F2] border border-[#244A3B]/20 rounded-xl focus:outline-none focus:ring-2 focus:ring-[#244A3B]/30"
                  />
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                  <div>
                    <label className="block text-xs font-semibold text-[#292B28] mb-1">
                      Mobile Number *
                    </label>
                    <input
                      type="tel"
                      required
                      value={phone}
                      onChange={(e) => setPhone(e.target.value)}
                      placeholder="10-digit mobile"
                      className="w-full px-3.5 py-2.5 text-sm bg-[#FFF9F2] border border-[#244A3B]/20 rounded-xl focus:outline-none focus:ring-2 focus:ring-[#244A3B]/30"
                    />
                  </div>
                  <div>
                    <label className="block text-xs font-semibold text-[#292B28] mb-1">
                      Email Address *
                    </label>
                    <input
                      type="email"
                      required
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                      placeholder="you@example.com"
                      className="w-full px-3.5 py-2.5 text-sm bg-[#FFF9F2] border border-[#244A3B]/20 rounded-xl focus:outline-none focus:ring-2 focus:ring-[#244A3B]/30"
                    />
                  </div>
                </div>

                <div>
                  <label className="block text-xs font-semibold text-[#292B28] mb-1">
                    Street Address *
                  </label>
                  <input
                    type="text"
                    required
                    value={address}
                    onChange={(e) => setAddress(e.target.value)}
                    placeholder="House / Flat No., Street, Landmark"
                    className="w-full px-3.5 py-2.5 text-sm bg-[#FFF9F2] border border-[#244A3B]/20 rounded-xl focus:outline-none focus:ring-2 focus:ring-[#244A3B]/30"
                  />
                </div>

                <div className="grid grid-cols-2 gap-3">
                  <div>
                    <label className="block text-xs font-semibold text-[#292B28] mb-1">
                      City *
                    </label>
                    <input
                      type="text"
                      required
                      value={city}
                      onChange={(e) => setCity(e.target.value)}
                      placeholder="Bangalore"
                      className="w-full px-3.5 py-2.5 text-sm bg-[#FFF9F2] border border-[#244A3B]/20 rounded-xl focus:outline-none focus:ring-2 focus:ring-[#244A3B]/30"
                    />
                  </div>
                  <div>
                    <label className="block text-xs font-semibold text-[#292B28] mb-1">
                      PIN Code *
                    </label>
                    <input
                      type="text"
                      required
                      value={pincode}
                      onChange={(e) => setPincode(e.target.value)}
                      placeholder="560068"
                      className="w-full px-3.5 py-2.5 text-sm bg-[#FFF9F2] border border-[#244A3B]/20 rounded-xl focus:outline-none focus:ring-2 focus:ring-[#244A3B]/30 tabular-nums"
                    />
                  </div>
                </div>
              </div>

              {/* Payment Gateway Method */}
              <div className="p-4 rounded-2xl bg-white border border-[#244A3B]/10 space-y-3">
                <div className="flex items-center justify-between">
                  <h3 className="text-xs font-bold uppercase tracking-wider text-[#244A3B]">
                    2. Payment Gateway
                  </h3>
                  <span className="inline-flex items-center gap-1 text-[11px] font-medium text-[#244A3B]/70">
                    <Lock className="w-3 h-3" />
                    256-bit Encrypted
                  </span>
                </div>

                {/* Razorpay Option */}
                <label
                  className={`flex items-start gap-3 p-3.5 rounded-xl border cursor-pointer transition-all ${
                    paymentMethod === 'razorpay'
                      ? 'border-[#244A3B] bg-[#FFF9F2] shadow-xs'
                      : 'border-[#244A3B]/15 hover:border-[#244A3B]/30'
                  }`}
                >
                  <input
                    type="radio"
                    name="paymentMethod"
                    value="razorpay"
                    checked={paymentMethod === 'razorpay'}
                    onChange={() => setPaymentMethod('razorpay')}
                    className="mt-1 accent-[#244A3B]"
                  />
                  <Smartphone className="w-5 h-5 text-[#244A3B] shrink-0 mt-0.5" />
                  <div className="flex-1">
                    <div className="flex items-center justify-between gap-2">
                      <span className="text-sm font-bold text-[#244A3B]">
                        UPI, Cards & NetBanking
                      </span>
                      <span className="text-[11px] font-semibold text-[#244A3B]/70">
                        Razorpay
                      </span>
                    </div>
                    <p className="text-xs text-[#292B28]/70 mt-0.5">
                      GPay, PhonePe, Paytm UPI, RuPay, Visa, Mastercard & Indian banks.
                    </p>
                  </div>
                </label>

                {/* Stripe Option */}
                <label
                  className={`flex items-start gap-3 p-3.5 rounded-xl border cursor-pointer transition-all ${
                    paymentMethod === 'stripe'
                      ? 'border-[#244A3B] bg-[#FFF9F2] shadow-xs'
                      : 'border-[#244A3B]/15 hover:border-[#244A3B]/30'
                  }`}
                >
                  <input
                    type="radio"
                    name="paymentMethod"
                    value="stripe"
                    checked={paymentMethod === 'stripe'}
                    onChange={() => setPaymentMethod('stripe')}
                    className="mt-1 accent-[#244A3B]"
                  />
                  <CreditCard className="w-5 h-5 text-[#244A3B] shrink-0 mt-0.5" />
                  <div className="flex-1">
                    <div className="flex items-center justify-between gap-2">
                      <span className="text-sm font-bold text-[#244A3B]">
                        Credit / Debit Card Checkout
                      </span>
                      <span className="text-[11px] font-semibold text-[#244A3B]/70">
                        Stripe
                      </span>
                    </div>
                    <p className="text-xs text-[#292B28]/70 mt-0.5">
                      Pay securely with domestic or international credit & debit cards.
                    </p>
                  </div>
                </label>

                {/* COD Option */}
                <label
                  className={`flex items-start gap-3 p-3.5 rounded-xl border cursor-pointer transition-all ${
                    paymentMethod === 'cod'
                      ? 'border-[#244A3B] bg-[#FFF9F2] shadow-xs'
                      : 'border-[#244A3B]/15 hover:border-[#244A3B]/30'
                  }`}
                >
                  <input
                    type="radio"
                    name="paymentMethod"
                    value="cod"
                    checked={paymentMethod === 'cod'}
                    onChange={() => setPaymentMethod('cod')}
                    className="mt-1 accent-[#244A3B]"
                  />
                  <Banknote className="w-5 h-5 text-[#244A3B] shrink-0 mt-0.5" />
                  <div className="flex-1">
                    <div className="flex items-center justify-between gap-2">
                      <span className="text-sm font-bold text-[#244A3B]">
                        Cash on Delivery (COD)
                      </span>
                      <span className="text-[11px] font-semibold text-[#244A3B]/70">
                        Doorstep Pay
                      </span>
                    </div>
                    <p className="text-xs text-[#292B28]/70 mt-0.5">
                      Pay via cash or UPI QR when your Pawfurrs package arrives.
                    </p>
                  </div>
                </label>

                {paymentMethod !== 'cod' && !isLiveGatewayReady && (
                  <p className="text-[11px] text-[#292B28]/70 bg-[#C8D8C0]/25 px-3 py-2 rounded-lg">
                    Preview Sandbox Mode active — live gateway credentials can be added in server secrets to process real charges.
                  </p>
                )}
              </div>
            </form>
          )}

          {/* STEP 3: INTERACTIVE SANDBOX GATEWAY AUTHORIZATION */}
          {step === 'sandbox_pay' && pendingOrder && (
            <form id="pawfurrs-sandbox-form" onSubmit={handleSandboxAuthorize} className="space-y-5">
              <div className="p-4 rounded-2xl bg-[#244A3B] text-white">
                <span className="text-[11px] uppercase tracking-widest text-[#C8D8C0] font-semibold block">
                  {pendingGatewayLabel} · Test Mode
                </span>
                <div className="flex items-baseline justify-between mt-1">
                  <span className="text-sm text-white/80">Order {pendingOrder.orderId}</span>
                  <span className="text-xs font-bold uppercase tracking-wider text-[#C8D8C0]">
                    Ready to Authorize
                  </span>
                </div>
              </div>

              <div className="p-4 rounded-2xl bg-white border border-[#244A3B]/10 space-y-4">
                <div className="grid grid-cols-3 gap-2 p-1 rounded-xl bg-[#FFF9F2] border border-[#244A3B]/10">
                  {(['upi', 'card', 'netbanking'] as SandboxChannel[]).map((ch) => (
                    <button
                      key={ch}
                      type="button"
                      onClick={() => setSandboxChannel(ch)}
                      className={`py-2 px-2 text-xs font-bold rounded-lg transition-colors capitalize ${
                        sandboxChannel === ch
                          ? 'bg-[#244A3B] text-white'
                          : 'text-[#244A3B]/70 hover:text-[#244A3B]'
                      }`}
                    >
                      {ch === 'upi' ? 'UPI / QR' : ch === 'card' ? 'Card' : 'NetBanking'}
                    </button>
                  ))}
                </div>

                {sandboxChannel === 'upi' && (
                  <div>
                    <label className="block text-xs font-semibold text-[#292B28] mb-1.5">
                      Enter UPI ID (GPay, PhonePe, Paytm)
                    </label>
                    <input
                      type="text"
                      required
                      value={upiId}
                      onChange={(e) => setUpiId(e.target.value)}
                      placeholder="yourname@okaxis"
                      className="w-full px-3.5 py-2.5 text-sm bg-[#FFF9F2] border border-[#244A3B]/20 rounded-xl focus:outline-none focus:ring-2 focus:ring-[#244A3B]/30"
                    />
                    <p className="text-[11px] text-[#292B28]/60 mt-1.5">
                      Simulated UPI verification for preview testing — no real money will be debited.
                    </p>
                  </div>
                )}

                {sandboxChannel === 'card' && (
                  <div className="space-y-3 text-xs text-[#292B28]/80">
                    <div className="p-3 rounded-xl bg-[#FFF9F2] border border-[#244A3B]/15">
                      <span className="text-[11px] uppercase tracking-wider text-[#244A3B]/60 font-bold block">
                        Test Card Selected
                      </span>
                      <span className="text-sm font-bold text-[#244A3B] tabular-nums mt-0.5 block">
                        Visa •••• •••• •••• 4242
                      </span>
                      <span className="text-[11px] text-[#292B28]/60 block mt-0.5">
                        Exp 12/29 · Test Mode Authorization
                      </span>
                    </div>
                  </div>
                )}

                {sandboxChannel === 'netbanking' && (
                  <div className="p-3 rounded-xl bg-[#FFF9F2] border border-[#244A3B]/15 text-xs text-[#292B28]/80">
                    <span className="font-bold text-[#244A3B] block mb-1">
                      HDFC / ICICI / SBI / Axis Bank (Test Bank)
                    </span>
                    Proceed to authorize simulated NetBanking confirmation for order {pendingOrder.orderId}.
                  </div>
                )}
              </div>
            </form>
          )}

          {/* STEP 4: CONFIRMED RECEIPT */}
          {step === 'receipt' && receipt && (
            <div className="space-y-5">
              <div className="p-5 rounded-2xl bg-[#244A3B] text-white text-center space-y-2">
                <div className="w-12 h-12 rounded-full bg-[#C8D8C0] text-[#244A3B] flex items-center justify-center mx-auto">
                  <CheckCircle2 className="w-7 h-7" />
                </div>
                <h3 className="text-xl font-extrabold">Thank You, {receipt.customer.name}!</h3>
                <p className="text-xs text-[#C8D8C0] font-semibold uppercase tracking-wider">
                  {receipt.paymentChannelLabel || 'Order Confirmed'}
                </p>
                <div className="pt-1 text-xs text-white/80 tabular-nums">
                  Order ID: <span className="font-bold text-white">{receipt.orderId}</span>
                  {receipt.paymentReference && (
                    <>
                      <span className="mx-2">·</span>
                      Ref: <span className="font-semibold text-white">{receipt.paymentReference}</span>
                    </>
                  )}
                </div>
              </div>

              <div className="p-4 rounded-2xl bg-white border border-[#244A3B]/10 space-y-3">
                <h4 className="text-xs font-bold uppercase tracking-wider text-[#244A3B]">
                  Order Summary
                </h4>
                <div className="divide-y divide-[#244A3B]/10">
                  {receipt.items.map((item) => (
                    <div key={item.id} className="py-2 flex items-center justify-between text-xs sm:text-sm">
                      <span className="font-semibold text-[#244A3B]">{item.name}</span>
                      <span className="text-[#292B28]/70 font-semibold tabular-nums">× {item.quantity}</span>
                    </div>
                  ))}
                </div>
              </div>

              <div className="p-4 rounded-2xl bg-white border border-[#244A3B]/10 text-xs text-[#292B28]/80 space-y-1">
                <span className="font-bold text-[#244A3B] uppercase tracking-wider block mb-1">
                  Delivering To
                </span>
                <p className="font-semibold text-[#244A3B]">{receipt.customer.name}</p>
                <p>{receipt.customer.address}</p>
                <p>
                  {receipt.customer.city} – {receipt.customer.pincode}
                </p>
                <p className="tabular-nums">{receipt.customer.phone}</p>
              </div>

              <a
                href={buildWhatsAppLink(
                  `Hi Pawfurrs! I just completed order ${receipt.orderId} for ${receipt.customer.name}. Looking forward to updates!`
                )}
                target="_blank"
                rel="noopener noreferrer"
                className="w-full inline-flex items-center justify-center gap-2 py-3.5 px-5 rounded-xl bg-[#244A3B] text-white text-sm font-bold hover:bg-[#1a372c] transition-colors"
              >
                <MessageCircle className="w-4 h-4 text-[#25D366]" />
                <span>Share Order ID on WhatsApp for Updates</span>
              </a>
            </div>
          )}
        </div>

        {/* Drawer Sticky Footer */}
        {((step === 'bag' && items.length > 0) || step === 'checkout' || step === 'sandbox_pay') && (
          <div className="px-6 py-4 bg-white border-t border-[#244A3B]/10 space-y-3 shrink-0">
            <div className="flex items-center justify-between text-xs sm:text-sm">
              <span className="text-[#292B28]/75 font-medium">Items Selected</span>
              <span className="font-bold text-[#244A3B] tabular-nums">
                {step === 'sandbox_pay' && pendingOrder
                  ? `${pendingOrder.items.reduce((sum, i) => sum + i.quantity, 0)} items`
                  : `${totalCount} ${totalCount === 1 ? 'item' : 'items'}`}
              </span>
            </div>

            {step === 'bag' && (
              <button
                type="button"
                onClick={() => {
                  setErrorMsg(null);
                  setStep('checkout');
                }}
                className="w-full py-3.5 px-6 rounded-xl bg-[#244A3B] text-white text-sm font-bold hover:bg-[#1a372c] active:scale-98 transition-all shadow-md flex items-center justify-center gap-2"
              >
                <ShieldCheck className="w-4 h-4 text-[#C8D8C0]" />
                <span>Proceed to Checkout</span>
              </button>
            )}

            {step === 'checkout' && (
              <button
                type="submit"
                form="pawfurrs-checkout-form"
                disabled={isSubmitting}
                className="w-full py-3.5 px-6 rounded-xl bg-[#244A3B] text-white text-sm font-bold hover:bg-[#1a372c] disabled:opacity-60 transition-all shadow-md flex items-center justify-center gap-2"
              >
                {isSubmitting ? (
                  <>
                    <Loader2 className="w-4 h-4 animate-spin" />
                    <span>Initializing Payment...</span>
                  </>
                ) : (
                  <>
                    <Lock className="w-4 h-4 text-[#C8D8C0]" />
                    <span>
                      {paymentMethod === 'cod' ? 'Confirm COD Order' : 'Continue to Payment'}
                    </span>
                  </>
                )}
              </button>
            )}

            {step === 'sandbox_pay' && (
              <button
                type="submit"
                form="pawfurrs-sandbox-form"
                disabled={isSubmitting}
                className="w-full py-3.5 px-6 rounded-xl bg-[#244A3B] text-white text-sm font-bold hover:bg-[#1a372c] disabled:opacity-60 transition-all shadow-md flex items-center justify-center gap-2"
              >
                {isSubmitting ? (
                  <>
                    <Loader2 className="w-4 h-4 animate-spin" />
                    <span>Authorizing...</span>
                  </>
                ) : (
                  <>
                    <ShieldCheck className="w-4 h-4 text-[#C8D8C0]" />
                    <span>Authorize Test Payment</span>
                  </>
                )}
              </button>
            )}
          </div>
        )}
      </div>
    </div>
  );
};

import React from 'react';

interface PawfurrsLogoProps {
  className?: string;
  isLight?: boolean;
  size?: 'sm' | 'md' | 'lg';
}

export const PawfurrsLogo: React.FC<PawfurrsLogoProps> = ({
  className = '',
  isLight = false,
  size = 'md',
}) => {
  const iconSizes = {
    sm: 'w-6 h-6',
    md: 'w-8 h-8',
    lg: 'w-10 h-10',
  };

  const textSizes = {
    sm: 'text-base tracking-wider',
    md: 'text-xl tracking-wider',
    lg: 'text-2xl tracking-widest',
  };

  const markColor = isLight ? '#C8D8C0' : '#244A3B';
  const textColor = isLight ? 'text-white' : 'text-[#244A3B]';

  return (
    <div className={`inline-flex items-center gap-2.5 whitespace-nowrap shrink-0 select-none ${className}`}>
      {/* Stylized boutique Paw icon */}
      <div className={`relative flex items-center justify-center shrink-0 ${iconSizes[size]}`}>
        <svg
          viewBox="0 0 40 40"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
          className="w-full h-full"
        >
          {/* Main paw pad */}
          <path
            d="M20 18C14.5 18 11 22.8 11 27.5C11 31.8 14.8 35 20 35C25.2 35 29 31.8 29 27.5C29 22.8 25.5 18 20 18Z"
            fill={markColor}
          />
          {/* Left bottom toe */}
          <ellipse cx="9" cy="18" rx="3.5" ry="5" transform="rotate(-20 9 18)" fill={markColor} />
          {/* Left top toe */}
          <ellipse cx="15" cy="11.5" rx="3.5" ry="5.5" transform="rotate(-8 15 11.5)" fill={markColor} />
          {/* Right top toe */}
          <ellipse cx="25" cy="11.5" rx="3.5" ry="5.5" transform="rotate(8 25 11.5)" fill={markColor} />
          {/* Right bottom toe */}
          <ellipse cx="31" cy="18" rx="3.5" ry="5" transform="rotate(20 31 18)" fill={markColor} />
          {/* Subtle accent highlight on main pad */}
          <ellipse cx="20" cy="28.5" rx="4" ry="2" fill={isLight ? '#244A3B' : '#FFF9F2'} opacity="0.4" />
        </svg>
      </div>

      {/* Brand Wordmark */}
      <span className={`font-bold uppercase font-['Manrope'] ${textSizes[size]} ${textColor}`}>
        PAWFURRS
      </span>
    </div>
  );
};

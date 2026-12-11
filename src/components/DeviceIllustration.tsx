import React from 'react';
import type { DeviceFormFactor } from '../data/iphones';

interface DeviceIllustrationProps {
  formFactor: DeviceFormFactor;
  hex: string;
  frameHex?: string;
  accentHex?: string;
  unfolded?: boolean;
  size?: 'sm' | 'md' | 'lg';
  className?: string;
}

export const DeviceIllustration: React.FC<DeviceIllustrationProps> = ({
  formFactor,
  hex,
  frameHex = '#3A3A3D',
  accentHex = '#5A5A60',
  unfolded = true,
  size = 'md',
  className = '',
}) => {
  const heightClass =
    size === 'sm' ? 'h-36' : size === 'lg' ? 'h-72 sm:h-80' : 'h-48';

  if (formFactor === 'duo') {
    if (!unfolded) {
      // Folded cover-screen view + hinge edge
      return (
        <svg
          viewBox="0 0 180 280"
          className={`${heightClass} w-auto drop-shadow-[0_18px_28px_rgba(0,0,0,0.18)] ${className}`}
          aria-label="iPhone Duo folded"
        >
          <defs>
            <linearGradient id={`duo-folded-${hex}`} x1="0" y1="0" x2="1" y2="1">
              <stop offset="0%" stopColor={frameHex} />
              <stop offset="50%" stopColor={hex} />
              <stop offset="100%" stopColor={accentHex} />
            </linearGradient>
            <linearGradient id="duo-cover-screen" x1="0" y1="0" x2="1" y2="1">
              <stop offset="0%" stopColor="#0E1525" />
              <stop offset="55%" stopColor="#1B3258" />
              <stop offset="100%" stopColor="#090D16" />
            </linearGradient>
          </defs>
          {/* Titanium spine hinge */}
          <rect x="28" y="16" width="14" height="248" rx="6" fill={frameHex} />
          <line x1="35" y1="36" x2="35" y2="244" stroke={accentHex} strokeWidth="1" opacity="0.55" />
          {/* Main folded chassis */}
          <rect x="34" y="14" width="114" height="252" rx="22" fill={`url(#duo-folded-${hex})`} stroke={frameHex} strokeWidth="2" />
          {/* Cover OLED display */}
          <rect x="40" y="20" width="102" height="240" rx="18" fill="url(#duo-cover-screen)" />
          {/* Dynamic wallpaper glow */}
          <ellipse cx="95" cy="135" rx="44" ry="70" fill="#3B82F6" opacity="0.18" />
          <ellipse cx="82" cy="110" rx="28" ry="44" fill="#60A5FA" opacity="0.16" />
          {/* Minimal status / lockscreen clock */}
          <text x="91" y="72" textAnchor="middle" fill="#FFFFFF" fontSize="22" fontWeight="600" fontFamily="Plus Jakarta Sans, sans-serif" opacity="0.92">
            9:41
          </text>
          <rect x="74" y="26" width="34" height="7" rx="3.5" fill="#050507" />
          {/* Bottom home bar */}
          <rect x="72" y="250" width="38" height="3" rx="1.5" fill="#FFFFFF" opacity="0.45" />
        </svg>
      );
    }

    // Unfolded dual-panel book canvas
    return (
      <svg
        viewBox="0 0 280 280"
        className={`${heightClass} w-auto drop-shadow-[0_20px_32px_rgba(0,0,0,0.2)] ${className}`}
        aria-label="iPhone Duo unfolded"
      >
        <defs>
          <linearGradient id={`duo-frame-${hex}`} x1="0" y1="0" x2="1" y2="1">
            <stop offset="0%" stopColor={frameHex} />
            <stop offset="100%" stopColor={accentHex} />
          </linearGradient>
          <linearGradient id="duo-inner-screen" x1="0" y1="0" x2="1" y2="1">
            <stop offset="0%" stopColor="#070B14" />
            <stop offset="45%" stopColor="#122B4D" />
            <stop offset="80%" stopColor="#1D4A7C" />
            <stop offset="100%" stopColor="#070B14" />
          </linearGradient>
        </defs>
        {/* Outer titanium frame */}
        <rect x="16" y="18" width="248" height="244" rx="22" fill={`url(#duo-frame-${hex})`} />
        {/* Thin inner bezel */}
        <rect x="20" y="22" width="240" height="236" rx="19" fill="#0A0A0D" />
        {/* Continuous 7.9" OLED canvas */}
        <rect x="25" y="27" width="230" height="226" rx="15" fill="url(#duo-inner-screen)" />
        {/* Ambient titanium-blue architectural curve */}
        <path
          d="M25 180 C80 120, 190 210, 255 100 L255 253 L25 253 Z"
          fill="#38BDF8"
          opacity="0.16"
        />
        <path
          d="M25 140 C100 95, 175 185, 255 72"
          fill="none"
          stroke="#93C5FD"
          strokeWidth="1.5"
          opacity="0.35"
        />
        {/* Zero-gap subtle center hinge axis reflection */}
        <line x1="140" y1="22" x2="140" y2="258" stroke="#FFFFFF" strokeWidth="0.75" opacity="0.14" />
        {/* Dual-pane productivity widgets */}
        <rect x="42" y="54" width="84" height="70" rx="12" fill="#FFFFFF" opacity="0.09" />
        <rect x="42" y="136" width="84" height="86" rx="12" fill="#FFFFFF" opacity="0.07" />
        <rect x="154" y="54" width="84" height="168" rx="12" fill="#FFFFFF" opacity="0.09" />
        {/* Under-display camera subtle dot */}
        <circle cx="206" cy="34" r="2" fill="#1E293B" />
        {/* Dock bar */}
        <rect x="96" y="238" width="88" height="3.5" rx="1.75" fill="#FFFFFF" opacity="0.5" />
      </svg>
    );
  }

  // Standard bar phones (back view showing finish & iconic camera architecture)
  const widthMap: Record<DeviceFormFactor, number> = {
    'duo': 248,
    'pro-18': 126,
    'air': 122,
    'standard-17': 120,
    'entry-17e': 116,
    'standard-16': 116,
    'legacy-15pro': 120,
    'legacy-12': 116,
    'legacy-x': 114,
    'legacy-5s': 98,
    'legacy-4': 102,
    'legacy-2007': 108,
  };

  const w = widthMap[formFactor] || 120;
  const x = (180 - w) / 2;
  const isBoxyLegacy = formFactor === 'legacy-4' || formFactor === 'legacy-5s' || formFactor === 'legacy-2007';
  const rx = formFactor === 'legacy-2007' ? 20 : isBoxyLegacy ? 14 : 24;
  const isLightBody = ['#F3F2EE', '#DCE7EE', '#E3E4E6', '#EFE5D5', '#DAE7F2', '#CBD7C9', '#C6D4E5', '#DDD6E8', '#F4F4F2', '#EAEAEA', '#E4D2BA', '#C2C4C8'].includes(hex);

  return (
    <svg
      viewBox="0 0 180 280"
      className={`${heightClass} w-auto drop-shadow-[0_18px_28px_rgba(0,0,0,0.16)] ${className}`}
      aria-label={`iPhone ${formFactor} hardware illustration`}
    >
      <defs>
        <linearGradient id={`body-${formFactor}-${hex.replace('#', '')}`} x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stopColor={hex} />
          <stop offset="58%" stopColor={hex} />
          <stop offset="100%" stopColor={accentHex} />
        </linearGradient>
        <linearGradient id={`sheen-${formFactor}`} x1="0" y1="0" x2="1" y2="0">
          <stop offset="0%" stopColor="#FFFFFF" stopOpacity="0.22" />
          <stop offset="25%" stopColor="#FFFFFF" stopOpacity="0.02" />
          <stop offset="100%" stopColor="#000000" stopOpacity="0.08" />
        </linearGradient>
      </defs>

      {/* Side buttons */}
      <rect x={x - 2.5} y="84" width="3" height="28" rx="1.5" fill={frameHex} />
      <rect x={x + w - 0.5} y="76" width="3" height="24" rx="1.5" fill={frameHex} />
      {formFactor === 'pro-18' || formFactor === 'standard-16' || formFactor === 'standard-17' ? (
        <rect x={x + w - 0.5} y="168" width="2.5" height="20" rx="1" fill={frameHex} />
      ) : null}

      {/* Main frame + back glass */}
      <rect
        x={x}
        y="16"
        width={w}
        height="248"
        rx={rx}
        fill={frameHex}
      />
      <rect
        x={x + 3.5}
        y="19.5"
        width={w - 7}
        height="241"
        rx={Math.max(rx - 3, 8)}
        fill={`url(#body-${formFactor}-${hex.replace('#', '')})`}
      />
      <rect
        x={x + 3.5}
        y="19.5"
        width={w - 7}
        height="241"
        rx={Math.max(rx - 3, 8)}
        fill={`url(#sheen-${formFactor})`}
      />

      {/* Original 2007 iPhone lower black antenna cap */}
      {formFactor === 'legacy-2007' && (
        <path
          d={`M${x + 3.5} 214 L${x + w - 3.5} 214 L${x + w - 3.5} 242 Q${x + w - 3.5} 260 ${x + w - 20} 260 L${x + 20} 260 Q${x + 3.5} 260 ${x + 3.5} 242 Z`}
          fill="#1B1C1E"
        />
      )}

      {/* Subtle Apple-style minimalist emblem mark in center back */}
      <circle
        cx="90"
        cy="138"
        r="9"
        fill={isLightBody ? '#000000' : '#FFFFFF'}
        opacity={isLightBody ? '0.12' : '0.16'}
      />

      {/* Camera Modules by generation */}
      {(formFactor === 'pro-18' || formFactor === 'legacy-15pro') && (
        <g>
          {/* Pro camera plateau */}
          <rect
            x={x + 11}
            y="27"
            width="58"
            height="62"
            rx="16"
            fill={frameHex}
            opacity="0.92"
            stroke={isLightBody ? 'rgba(0,0,0,0.08)' : 'rgba(255,255,255,0.16)'}
            strokeWidth="1"
          />
          {/* Top-left lens (Variable aperture blades on 18 Pro) */}
          <circle cx={x + 27} cy="43" r="10.5" fill="#111215" stroke="#3E4047" strokeWidth="1.5" />
          <circle cx={x + 27} cy="43" r="6" fill="#0B132B" />
          {formFactor === 'pro-18' && (
            <circle cx={x + 27} cy="43" r="3.5" fill="none" stroke="#93C5FD" strokeWidth="0.7" opacity="0.7" />
          )}
          <circle cx={x + 25} cy="41" r="1.5" fill="#FFFFFF" opacity="0.45" />

          {/* Bottom-left lens */}
          <circle cx={x + 27} cy="72" r="10.5" fill="#111215" stroke="#3E4047" strokeWidth="1.5" />
          <circle cx={x + 27} cy="72" r="5.5" fill="#0B132B" />
          <circle cx={x + 25} cy="70" r="1.5" fill="#FFFFFF" opacity="0.45" />

          {/* Middle-right telephoto lens */}
          <circle cx={x + 53} cy="57.5" r="10.5" fill="#111215" stroke="#3E4047" strokeWidth="1.5" />
          <circle cx={x + 53} cy="57.5" r="5" fill="#0B132B" />
          <circle cx={x + 51} cy="55.5" r="1.5" fill="#FFFFFF" opacity="0.45" />

          {/* Flash & LiDAR */}
          <circle cx={x + 53} cy="37" r="3.5" fill="#FDE68A" opacity="0.85" />
          <circle cx={x + 53} cy="78" r="3.5" fill="#18181B" />
        </g>
      )}

      {formFactor === 'air' && (
        <g>
          {/* Sleek horizontal visor camera bar for ultra-thin iPhone Air */}
          <rect
            x={x + 12}
            y="28"
            width={w - 24}
            height="28"
            rx="14"
            fill={frameHex}
            opacity="0.95"
            stroke={isLightBody ? 'rgba(0,0,0,0.08)' : 'rgba(255,255,255,0.16)'}
            strokeWidth="1"
          />
          <circle cx={x + 28} cy="42" r="9.5" fill="#111215" stroke="#3F4248" strokeWidth="1.5" />
          <circle cx={x + 28} cy="42" r="4.5" fill="#0B132B" />
          <circle cx={x + 26} cy="40" r="1.4" fill="#FFFFFF" opacity="0.45" />
          <circle cx={x + w - 26} cy="42" r="3.5" fill="#FDE68A" opacity="0.85" />
        </g>
      )}

      {(formFactor === 'standard-17' || formFactor === 'standard-16' || formFactor === 'legacy-x') && (
        <g>
          {/* Vertical dual-lens pill */}
          <rect
            x={x + 12}
            y="28"
            width="28"
            height="54"
            rx="14"
            fill={frameHex}
            opacity="0.92"
          />
          <circle cx={x + 26} cy="42" r="9.5" fill="#111215" stroke="#3F4248" strokeWidth="1.4" />
          <circle cx={x + 26} cy="42" r="4.5" fill="#0B132B" />
          <circle cx={x + 24} cy="40" r="1.3" fill="#FFFFFF" opacity="0.45" />
          <circle cx={x + 26} cy="68" r="9.5" fill="#111215" stroke="#3F4248" strokeWidth="1.4" />
          <circle cx={x + 26} cy="68" r="4.5" fill="#0B132B" />
          <circle cx={x + 24} cy="66" r="1.3" fill="#FFFFFF" opacity="0.45" />
          <circle cx={x + 48} cy="42" r="3.2" fill="#FDE68A" opacity="0.85" />
        </g>
      )}

      {formFactor === 'legacy-12' && (
        <g>
          <rect x={x + 12} y="28" width="46" height="46" rx="12" fill={frameHex} opacity="0.9" />
          <circle cx={x + 25} cy="41" r="8.5" fill="#111215" stroke="#3F4248" strokeWidth="1.2" />
          <circle cx={x + 25} cy="61" r="8.5" fill="#111215" stroke="#3F4248" strokeWidth="1.2" />
          <circle cx={x + 45} cy="41" r="3" fill="#FDE68A" opacity="0.85" />
        </g>
      )}

      {formFactor === 'entry-17e' && (
        <g>
          <circle cx={x + 27} cy="42" r="11" fill="#111215" stroke={frameHex} strokeWidth="2" />
          <circle cx={x + 27} cy="42" r="5" fill="#0B132B" />
          <circle cx={x + 25} cy="40" r="1.4" fill="#FFFFFF" opacity="0.45" />
          <circle cx={x + 45} cy="42" r="3.2" fill="#FDE68A" opacity="0.85" />
        </g>
      )}

      {(formFactor === 'legacy-4' || formFactor === 'legacy-5s' || formFactor === 'legacy-2007') && (
        <g>
          <circle cx={x + 23} cy="38" r="6" fill="#111215" stroke="#52525B" strokeWidth="1.2" />
          <circle cx={x + 23} cy="38" r="2.5" fill="#1E293B" />
          {formFactor !== 'legacy-2007' && (
            <circle cx={x + 36} cy="38" r="2.8" fill="#FDE68A" opacity="0.8" />
          )}
        </g>
      )}
    </svg>
  );
};

// Thin-line icons matching the brochure's promise and package rows.
// Stroke, size and colour come from the parent's CSS (.promise__icon etc.).
type IconProps = { className?: string };

const base = { viewBox: "0 0 24 24", "aria-hidden": true, focusable: false } as const;

export const EyeIcon = ({ className }: IconProps) => (
  <svg {...base} className={className}>
    <path d="M2.5 12s3.5-6 9.5-6 9.5 6 9.5 6-3.5 6-9.5 6-9.5-6-9.5-6z" />
    <circle cx="12" cy="12" r="2.8" />
  </svg>
);

export const WalletIcon = ({ className }: IconProps) => (
  <svg {...base} className={className}>
    <rect x="3" y="6" width="18" height="13" rx="2.5" />
    <path d="M3 10h18M16 14.5h2" />
  </svg>
);

export const RefreshIcon = ({ className }: IconProps) => (
  <svg {...base} className={className}>
    <path d="M20 12a8 8 0 1 1-2.6-5.9" />
    <path d="M20 4v5h-5" />
  </svg>
);

export const WrenchIcon = ({ className }: IconProps) => (
  <svg {...base} className={className}>
    <path d="M14.5 6.5a4 4 0 0 0 5 5L9.7 21.3a2.1 2.1 0 0 1-3-3l9.8-9.8z" />
    <path d="M19.5 4.5l-3 3" />
  </svg>
);

export const MonitorIcon = ({ className }: IconProps) => (
  <svg {...base} className={className}>
    <rect x="3" y="4.5" width="18" height="12" rx="2" />
    <path d="M9 20h6M12 16.5V20" />
  </svg>
);

export const CalendarIcon = ({ className }: IconProps) => (
  <svg {...base} className={className}>
    <rect x="3" y="4.5" width="18" height="16" rx="2" />
    <path d="M3 9.5h18M8 2.5v4M16 2.5v4M8 14h3M13 14h3" />
  </svg>
);

export const ShieldIcon = ({ className }: IconProps) => (
  <svg {...base} className={className}>
    <path d="M12 3 5 6v5c0 4.5 3 8 7 10 4-2 7-5.5 7-10V6l-7-3z" />
    <path d="m9.2 11.8 2 2 3.6-4" />
  </svg>
);

export const KeyIcon = ({ className }: IconProps) => (
  <svg {...base} className={className}>
    <circle cx="8" cy="12" r="3.5" />
    <path d="M11.5 12H21M18 12v3M15 12v2.5" />
  </svg>
);

export const PhoneIcon = ({ className }: IconProps) => (
  <svg {...base} className={className}>
    <path d="M6.5 3.5h4l1.5 4.5-2.2 1.6a13 13 0 0 0 4.6 4.6l1.6-2.2 4.5 1.5v4a1.8 1.8 0 0 1-2 1.8C10.9 18.6 5.4 13.1 4.7 5.5a1.8 1.8 0 0 1 1.8-2z" />
  </svg>
);

export const ChevronIcon = ({ className }: IconProps) => (
  <svg {...base} className={className}>
    <path d="m6 9 6 6 6-6" />
  </svg>
);

export const FlagIcon = ({ className }: IconProps) => (
  <svg {...base} className={className}>
    <path d="M5 21V4" strokeWidth="1.8" fill="none" stroke="currentColor" strokeLinecap="round" />
    <path d="M5 4h11l-2.5 4L16 12H5z" fill="currentColor" stroke="none" />
  </svg>
);

export function LogoMark({ size = 34 }) {
  return (
    <svg width={size} height={size} viewBox="0 0 40 40" fill="none" aria-hidden="true" className="logo-mark">
      <rect x="1" y="1" width="38" height="38" rx="12" fill="currentColor" opacity="0.1" />
      <circle cx="20" cy="27" r="3.4" fill="currentColor" />
      <path d="M12.6 22.4a10 10 0 0 1 14.8 0" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" />
      <path d="M8.2 16.8a16 16 0 0 1 23.6 0" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" opacity="0.72" />
      <path d="M4 11.2a22 22 0 0 1 32 0" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" opacity="0.4" />
    </svg>
  );
}

const common = { fill: 'none', stroke: 'currentColor', strokeWidth: 1.6, strokeLinecap: 'round', strokeLinejoin: 'round' };

export function ModalityIcon({ slug, size = 26 }) {
  const props = { width: size, height: size, viewBox: '0 0 24 24', 'aria-hidden': 'true', ...common };
  switch (slug) {
    case 'xray':
      return (
        <svg {...props}>
          <path d="M9 3v18M15 3v18M9 8h6M9 13h6M9 18h6" />
        </svg>
      );
    case 'ultrasound':
      return (
        <svg {...props}>
          <path d="M3 12h3l2-5 3 11 2.5-8 2 5 2-3h3.5" />
        </svg>
      );
    case 'ct':
      return (
        <svg {...props}>
          <circle cx="12" cy="12" r="8" />
          <circle cx="12" cy="12" r="3.2" />
          <path d="M12 4v3M12 17v3M4 12h3M17 12h3" />
        </svg>
      );
    case 'mri':
      return (
        <svg {...props}>
          <rect x="4" y="4" width="16" height="16" rx="8" />
          <rect x="8" y="8" width="8" height="8" rx="4" />
          <path d="M12 2v2M12 20v2" />
        </svg>
      );
    case 'mammography':
      return (
        <svg {...props}>
          <path d="M6 4v9a6 6 0 0 0 12 0" />
          <path d="M4 20h16" />
          <circle cx="18" cy="8" r="1.6" />
        </svg>
      );
    case 'dexa':
      return (
        <svg {...props}>
          <path d="M8 3v7a4 4 0 0 0 8 0V3" />
          <path d="M8 6.5h8M8 10h8" />
          <path d="M12 14v7" />
        </svg>
      );
    case 'doppler':
      return (
        <svg {...props}>
          <path d="M3 16c3 0 3-8 6-8s3 8 6 8 3-8 6-8" />
          <circle cx="6" cy="6" r="1.4" />
        </svg>
      );
    default:
      return (
        <svg {...props}>
          <circle cx="12" cy="12" r="8" />
        </svg>
      );
  }
}

export function ArrowIcon({ size = 16 }) {
  return (
    <svg width={size} height={size} viewBox="0 0 16 16" fill="none" aria-hidden="true" className="arrow-icon">
      <path d="M3 8h10M9 4l4 4-4 4" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}

export function CheckIcon({ size = 16 }) {
  return (
    <svg width={size} height={size} viewBox="0 0 16 16" fill="none" aria-hidden="true">
      <path d="M3.5 8.5l3 3 6-7" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}

export function PinIcon({ size = 16 }) {
  return (
    <svg width={size} height={size} viewBox="0 0 16 16" fill="none" aria-hidden="true">
      <path d="M8 14s5-4.2 5-7.6A5 5 0 0 0 3 6.4C3 9.8 8 14 8 14z" stroke="currentColor" strokeWidth="1.4" />
      <circle cx="8" cy="6.4" r="1.7" stroke="currentColor" strokeWidth="1.4" />
    </svg>
  );
}

export function ClockIcon({ size = 16 }) {
  return (
    <svg width={size} height={size} viewBox="0 0 16 16" fill="none" aria-hidden="true">
      <circle cx="8" cy="8" r="6" stroke="currentColor" strokeWidth="1.4" />
      <path d="M8 4.6V8l2.4 1.6" stroke="currentColor" strokeWidth="1.4" strokeLinecap="round" />
    </svg>
  );
}

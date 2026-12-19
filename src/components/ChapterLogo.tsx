import ibmUgLogo from '../assets/ibm-ug-logo.png';

interface ChapterLogoProps {
  compact?: boolean;
  onDark?: boolean;
}

export function ChapterLogo({ compact = false, onDark = false }: ChapterLogoProps) {
  return (
    <span className="inline-flex items-center gap-2.5 select-none">
      <span
        className={`inline-flex shrink-0 items-center justify-center ${
          onDark ? 'bg-white p-0.5' : ''
        }`}
      >
        <img
          src={ibmUgLogo}
          alt="IBM User Group logo"
          width={28}
          height={28}
          className="h-7 w-7 object-contain"
        />
      </span>
      {!compact && (
        <span
          className={`text-[14px] leading-none tracking-[-0.01em] ${
            onDark ? 'text-white' : 'text-[var(--cds-text-primary)]'
          }`}
        >
          <span className="font-semibold">IBM UG</span>{' '}
          <span
            className={`font-light ${
              onDark ? 'text-[#c6c6c6]' : 'text-[var(--cds-text-secondary)]'
            }`}
          >
            Amravati
          </span>
        </span>
      )}
    </span>
  );
}

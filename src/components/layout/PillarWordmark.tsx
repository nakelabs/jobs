interface PillarWordmarkProps {
  theme?: 'light' | 'dark';
}

export function PillarWordmark({ theme = 'light' }: PillarWordmarkProps) {
  const inkClass = theme === 'dark' ? 'text-white' : 'text-[#101512]';
  const fluteCutout = theme === 'dark' ? '#0A0A0A' : '#FFFFFF';

  return (
    <span className="inline-flex items-center gap-1.5 whitespace-nowrap select-none">
      <span className={`text-sm font-bold tracking-[-0.02em] uppercase ${inkClass}`}>
        JOBS BY
      </span>
      <span
        className={`inline-flex items-center text-[15px] font-bold tracking-[-0.04em] leading-none ${inkClass}`}
        aria-label="Pillar"
      >
        <span>P</span>
        <svg
          viewBox="0 0 97 212"
          className="h-[15px] w-auto mx-[1px] -mt-[1px]"
          aria-hidden="true"
        >
          <g fill="#24B36B">
            <path d="M5 0H92L97 5L92 12H5L0 7L5 0Z" />
            <path d="M10 18H87L78 34H19L10 18Z" />
            <path d="M20 40H77L70 169H27L20 40Z" />
            <path d="M19 175H78L88 193H9L19 175Z" />
            <path d="M5 199H92L97 206L92 212H5L0 207L5 199Z" />
            <path
              d="M29 48H36L33 160H27L29 48ZM61 48H68L70 160H64L61 48Z"
              fill={fluteCutout}
            />
            <path d="M43 42H54V167H43V42Z" fill="#1D955A" />
          </g>
        </svg>
        <span>LLAR</span>
      </span>
    </span>
  );
}

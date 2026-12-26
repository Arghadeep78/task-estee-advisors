type P = { className?: string };

export const LogoIcon = ({ className }: P) => (
  <svg className={className} viewBox="0 0 48 44" fill="none">
    <g fill="#5b63f0">
      <rect x="2" y="27" width="11" height="15" rx="2" />
      <rect x="18" y="21" width="11" height="21" rx="2" />
      <rect x="34" y="14" width="11" height="28" rx="2" />
    </g>
    <path
      d="M3 20 14 10l7 5L40 2"
      stroke="#5b63f0"
      strokeWidth="3.5"
      strokeLinecap="round"
      strokeLinejoin="round"
    />
    <path
      d="M33 2h8v8"
      stroke="#5b63f0"
      strokeWidth="3.5"
      strokeLinecap="round"
      strokeLinejoin="round"
    />
  </svg>
);

export const RefreshIcon = ({ className }: P) => (
  <svg
    className={className}
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth="2.4"
    strokeLinecap="round"
    strokeLinejoin="round"
  >
    <path d="M20 12a8 8 0 1 1-2.34-5.66" />
    <path d="M20 4v5h-5" />
  </svg>
);

export const ChevronDown = ({ className }: P) => (
  <svg
    className={className}
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth="2.2"
    strokeLinecap="round"
    strokeLinejoin="round"
  >
    <path d="m6 9 6 6 6-6" />
  </svg>
);

export const CloseIcon = ({ className }: P) => (
  <svg
    className={className}
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth="2.2"
    strokeLinecap="round"
  >
    <path d="M6 6l12 12M18 6 6 18" />
  </svg>
);

export const SortIcon = ({ dir }: { dir: 1 | -1 | 0 }) => (
  <svg className="sort-icon" viewBox="0 0 10 14">
    <path d="M5 1 9 5.5H1z" fill={dir === 1 ? "#1b2238" : "#a3a8ba"} />
    <path d="M5 13 1 8.5h8z" fill={dir === -1 ? "#1b2238" : "#a3a8ba"} />
  </svg>
);

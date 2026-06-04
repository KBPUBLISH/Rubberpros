export function Logo({ className }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 40 40"
      fill="none"
      className={className}
      aria-hidden="true"
    >
      <rect
        x="2.5"
        y="2.5"
        width="35"
        height="35"
        rx="11"
        stroke="currentColor"
        strokeWidth="2.5"
      />
      <path
        d="M13 28V12h7.5a4.75 4.75 0 0 1 1.6 9.22L26 28h-4.3l-3.4-6H17v6h-4Zm4-9.4h3.1a1.9 1.9 0 0 0 0-3.8H17v3.8Z"
        fill="currentColor"
      />
    </svg>
  );
}

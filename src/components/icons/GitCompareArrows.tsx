type Props = { size?: number; className?: string };

export function GitCompareArrows({ size = 24, className }: Props) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
      className={className}
    >
      <circle fill="currentColor" cx="5" cy="6" r="3"/>
      <path fill="currentColor" d="M12 6h5a2 2 0 0 1 2 2v7"/>
      <path fill="currentColor" d="m15 9l-3-3l3-3"/>
      <circle fill="currentColor" cx="19" cy="18" r="3"/>
      <path fill="currentColor" d="M12 18H7a2 2 0 0 1-2-2V9"/>
      <path fill="currentColor" d="m9 15l3 3l-3 3"/>
    </svg>
  );
}
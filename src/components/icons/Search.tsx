type Props = { size?: number; className?: string };

export function Search({ size = 24, className }: Props) {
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
      <path fill="currentColor" d="m21 21l-4.34-4.34"/>
      <circle fill="currentColor" cx="11" cy="11" r="8"/>
    </svg>
  );
}
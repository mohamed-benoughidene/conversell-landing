type Props = {
  className?: string;
};

export default function SweepShape({ className }: Props) {
  return (
    <svg
      className={className}
      viewBox="0 0 1440 500"
      preserveAspectRatio="none"
      aria-hidden="true"
    >
      <path
        d="M0,280 C360,80 720,360 1440,180 L1440,500 L0,500 Z"
        fill="rgba(255,255,255,0.08)"
      />
      <path
        d="M0,380 C480,200 960,400 1440,280 L1440,500 L0,500 Z"
        fill="rgba(255,255,255,0.04)"
      />
    </svg>
  );
}

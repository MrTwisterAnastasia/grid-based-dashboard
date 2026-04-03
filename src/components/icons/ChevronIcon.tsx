type ChevronDirection = 'up' | 'down';

const ROTATION: Record<ChevronDirection, number> = {
  down: 0,
  up: 180,
};

interface ChevronIconProps {
  direction?: ChevronDirection;
}

export function ChevronIcon({ direction = 'down' }: ChevronIconProps) {
  return (
    <svg
      width="16"
      height="16"
      viewBox="0 0 16 16"
      fill="none"
      aria-hidden="true"
      focusable="false"
      style={{ transform: `rotate(${ROTATION[direction]}deg)`, transition: 'transform var(--transition-fast)' }}
    >
      <path
        d="M4 6L8 10L12 6"
        stroke="currentColor"
        strokeWidth="2"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}

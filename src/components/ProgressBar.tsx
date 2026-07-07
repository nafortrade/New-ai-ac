interface ProgressBarProps {
  value: number; // 0–100
  className?: string;
  trackClassName?: string;
  barClassName?: string;
  label?: string;
}

export default function ProgressBar({
  value,
  className = '',
  trackClassName = 'bg-navy-100',
  barClassName = 'bg-gradient-to-r from-emerald-500 to-emerald-400',
  label,
}: ProgressBarProps) {
  const clamped = Math.min(100, Math.max(0, value));
  return (
    <div
      className={className}
      role="progressbar"
      aria-valuenow={clamped}
      aria-valuemin={0}
      aria-valuemax={100}
      aria-label={label ?? 'Progress'}
    >
      <div className={`h-2 w-full overflow-hidden rounded-full ${trackClassName}`}>
        <div
          className={`h-full rounded-full transition-all duration-700 ${barClassName}`}
          style={{ width: `${clamped}%` }}
        />
      </div>
    </div>
  );
}

"use client";

interface ProgressRingProps {
  value: number;
  size?: number;
  strokeWidth?: number;
  className?: string;
  label?: string;
  variant?: "default" | "on-dark";
}

export default function ProgressRing({
  value,
  size = 120,
  strokeWidth = 10,
  className = "",
  label,
  variant = "default",
}: ProgressRingProps) {
  const radius = (size - strokeWidth) / 2;
  const circumference = 2 * Math.PI * radius;
  const offset = circumference - (value / 100) * circumference;

  const isOnDark = variant === "on-dark";

  const getColor = (v: number) => {
    if (isOnDark) {
      if (v >= 75) return "#6ee7b7";
      if (v >= 50) return "#ffffff";
      if (v >= 25) return "#fde047";
      return "#fda4af";
    }
    if (v >= 75) return "var(--color-success)";
    if (v >= 50) return "var(--color-info)";
    if (v >= 25) return "var(--color-warning)";
    return "var(--color-danger)";
  };

  return (
    <div className={`relative inline-flex items-center justify-center ${className}`}>
      <svg
        width={size}
        height={size}
        className="-rotate-90"
        role="progressbar"
        aria-valuenow={value}
        aria-valuemin={0}
        aria-valuemax={100}
        aria-label={label || `${value}% پیشرفت`}
      >
        {/* Background circle */}
        <circle
          cx={size / 2}
          cy={size / 2}
          r={radius}
          fill="none"
          stroke="currentColor"
          strokeWidth={strokeWidth}
          className={isOnDark ? "text-white/25" : "text-surface-200 dark:text-surface-700"}
        />
        {/* Progress circle */}
        <circle
          cx={size / 2}
          cy={size / 2}
          r={radius}
          fill="none"
          stroke={getColor(value)}
          strokeWidth={strokeWidth}
          strokeLinecap="round"
          strokeDasharray={circumference}
          strokeDashoffset={offset}
          className="progress-ring-circle"
          style={
            {
              "--circumference": circumference,
              "--offset": offset,
            } as React.CSSProperties
          }
        />
      </svg>
      <div className="absolute inset-0 flex flex-col items-center justify-center">
        <span
          className={
            isOnDark
              ? "text-3xl font-black text-white drop-shadow-xs"
              : "text-2xl font-bold text-surface-900 dark:text-surface-100"
          }
        >
          {value}%
        </span>
        {label && (
          <span
            className={
              isOnDark
                ? "text-xs font-medium text-brand-50 mt-0.5"
                : "text-[11px] text-surface-600 dark:text-surface-300 mt-0.5"
            }
          >
            {label}
          </span>
        )}
      </div>
    </div>
  );
}

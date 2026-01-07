interface ProgressBarProps {
  value: number;
  max?: number;
  variant?: 'success' | 'warning' | 'error' | 'info';
  showLabel?: boolean;
  size?: 'sm' | 'md' | 'lg';
  className?: string;
}

const variantColors: Record<string, string> = {
  success: 'bg-success',
  warning: 'bg-warning',
  error: 'bg-error',
  info: 'bg-info',
};

const sizeStyles: Record<string, string> = {
  sm: 'h-1',
  md: 'h-2',
  lg: 'h-3',
};

export function ProgressBar({
  value,
  max = 100,
  variant = 'info',
  showLabel = false,
  size = 'md',
  className = '',
}: ProgressBarProps) {
  const percentage = Math.min(100, Math.max(0, (value / max) * 100));

  return (
    <div className={`w-full ${className}`}>
      <div className={`bg-neutral-dark rounded-full overflow-hidden ${sizeStyles[size]}`}>
        <div
          className={`${sizeStyles[size]} rounded-full transition-all duration-300 ${variantColors[variant]}`}
          style={{ width: `${percentage}%` }}
        />
      </div>
      {showLabel && (
        <div className="text-xs text-text-secondary mt-1 text-right">{percentage.toFixed(0)}%</div>
      )}
    </div>
  );
}

export function RiskBar({ percentage, label }: { percentage: number; label: string }) {
  const getVariant = (pct: number): 'success' | 'warning' | 'error' => {
    if (pct < 30) return 'success';
    if (pct < 70) return 'warning';
    return 'error';
  };

  return (
    <div className="flex items-center gap-3">
      <span className="text-sm text-text-secondary w-24 truncate">{label}</span>
      <div className="flex-1 flex items-center gap-2">
        <div className="flex-1 bg-neutral-dark rounded h-2 overflow-hidden">
          <div
            className={`h-full rounded ${variantColors[getVariant(percentage)]}`}
            style={{ width: `${percentage}%` }}
          />
        </div>
        <span className="text-xs text-text-muted w-12 text-right">{percentage}%</span>
      </div>
    </div>
  );
}

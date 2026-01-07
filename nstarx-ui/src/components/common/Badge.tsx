import type { RiskLevel, TestStatus, FailureCategory } from '../../types';

type BadgeVariant = 'success' | 'warning' | 'error' | 'info' | 'neutral';

interface BadgeProps {
  variant?: BadgeVariant;
  children: React.ReactNode;
  className?: string;
}

const variantStyles: Record<BadgeVariant, string> = {
  success: 'bg-success/20 text-success border-success/30',
  warning: 'bg-warning/20 text-warning border-warning/30',
  error: 'bg-error/20 text-error border-error/30',
  info: 'bg-info/20 text-info border-info/30',
  neutral: 'bg-neutral-light text-text-secondary border-border',
};

export function Badge({ variant = 'neutral', children, className = '' }: BadgeProps) {
  return (
    <span
      className={`inline-flex items-center px-2 py-0.5 text-xs font-medium rounded border ${variantStyles[variant]} ${className}`}
    >
      {children}
    </span>
  );
}

export function StatusBadge({ status }: { status: TestStatus }) {
  const variants: Record<TestStatus, BadgeVariant> = {
    pass: 'success',
    fail: 'error',
    warning: 'warning',
    pending: 'neutral',
    blocked: 'error',
    skipped: 'neutral',
  };

  const labels: Record<TestStatus, string> = {
    pass: 'Pass',
    fail: 'Fail',
    warning: 'Warning',
    pending: 'Pending',
    blocked: 'Blocked',
    skipped: 'Skipped',
  };

  return <Badge variant={variants[status]}>{labels[status]}</Badge>;
}

export function RiskBadge({ level }: { level: RiskLevel }) {
  const variants: Record<RiskLevel, BadgeVariant> = {
    low: 'success',
    medium: 'warning',
    high: 'error',
    critical: 'error',
  };

  const icons: Record<RiskLevel, string> = {
    low: '🟢',
    medium: '🟡',
    high: '🔴',
    critical: '🔴',
  };

  return (
    <Badge variant={variants[level]}>
      {icons[level]} {level.charAt(0).toUpperCase() + level.slice(1)}
    </Badge>
  );
}

export function CategoryBadge({ category }: { category: FailureCategory }) {
  const config: Record<FailureCategory, { variant: BadgeVariant; icon: string; label: string }> = {
    product_bug: { variant: 'error', icon: '🐛', label: 'Product Bug' },
    test_bug: { variant: 'warning', icon: '🧪', label: 'Test Bug' },
    environment: { variant: 'info', icon: '🌐', label: 'Environment' },
    flaky: { variant: 'warning', icon: '⚡', label: 'Flaky' },
    unknown: { variant: 'neutral', icon: '❓', label: 'Unknown' },
  };

  const { variant, icon, label } = config[category];

  return (
    <Badge variant={variant}>
      {icon} {label}
    </Badge>
  );
}

import {
  CheckCircle,
  XCircle,
  AlertTriangle,
  Clock,
  Ban,
  SkipForward,
} from 'lucide-react';
import type { TestStatus } from '../../types';

interface StatusIconProps {
  status: TestStatus;
  size?: number;
  className?: string;
}

export function StatusIcon({ status, size = 16, className = '' }: StatusIconProps) {
  const config: Record<TestStatus, { icon: typeof CheckCircle; color: string }> = {
    pass: { icon: CheckCircle, color: 'text-success' },
    fail: { icon: XCircle, color: 'text-error' },
    warning: { icon: AlertTriangle, color: 'text-warning' },
    pending: { icon: Clock, color: 'text-text-muted' },
    blocked: { icon: Ban, color: 'text-error' },
    skipped: { icon: SkipForward, color: 'text-text-muted' },
  };

  const { icon: Icon, color } = config[status];

  return <Icon size={size} className={`${color} ${className}`} />;
}

export function StatusCell({ status, duration }: { status: TestStatus; duration?: number }) {
  const labels: Record<TestStatus, string> = {
    pass: '✅',
    fail: '🔴',
    warning: '🟡',
    pending: '⏳',
    blocked: '⏸️',
    skipped: '⏭️',
  };

  return (
    <div className="flex flex-col items-center gap-0.5">
      <span className="text-lg">{labels[status]}</span>
      {duration !== undefined && duration > 0 && (
        <span className="text-xs text-text-muted">{duration.toFixed(1)}s</span>
      )}
      {status === 'fail' && <span className="text-xs text-error">FAIL</span>}
      {status === 'blocked' && <span className="text-xs text-text-muted">BLOCKED</span>}
      {status === 'skipped' && <span className="text-xs text-text-muted">N/A</span>}
    </div>
  );
}

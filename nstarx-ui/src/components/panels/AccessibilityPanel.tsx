import {
  Accessibility,
  AlertTriangle,
  AlertCircle,
  Info,
  CheckCircle,
  User,
  Keyboard,
  Eye,
  Code,
} from 'lucide-react';
import { Panel } from '../common/Panel';
import { Card } from '../common/Card';
import { Button } from '../common/Button';
import { Badge } from '../common/Badge';
import { mockAccessibilityIssues, mockA11ySummary } from '../../data/mockData';

export function AccessibilityPanel() {
  const severityConfig = {
    critical: { color: 'error', icon: AlertCircle, label: 'Critical' },
    serious: { color: 'warning', icon: AlertTriangle, label: 'Serious' },
    moderate: { color: 'info', icon: Info, label: 'Moderate' },
    minor: { color: 'success', icon: CheckCircle, label: 'Minor' },
  };

  return (
    <div className="space-y-6">
      {/* Scan Summary */}
      <div className="flex items-center justify-between bg-neutral-bg rounded-lg border border-border p-4">
        <div className="flex items-center gap-4">
          <Accessibility size={32} className="text-info" />
          <div>
            <h3 className="text-lg font-semibold text-text-primary">WCAG 2.1 AA Compliance</h3>
            <p className="text-sm text-text-secondary">Current Page: /checkout</p>
          </div>
        </div>
        <div className="flex gap-4">
          {Object.entries(mockA11ySummary).map(([severity, count]) => {
            const config = severityConfig[severity as keyof typeof severityConfig];
            const Icon = config.icon;
            return (
              <Card key={severity} className="text-center min-w-[80px] p-3">
                <Icon size={20} className={`text-${config.color} mx-auto mb-1`} />
                <p className="text-2xl font-bold text-text-primary">{count}</p>
                <p className="text-xs text-text-muted capitalize">{config.label}</p>
              </Card>
            );
          })}
        </div>
      </div>

      {/* Critical Issues */}
      <Panel title="Critical Issues">
        <div className="space-y-4">
          {mockAccessibilityIssues.map((issue) => (
            <Card key={issue.id} className="bg-error/5 border-error/30">
              <div className="flex items-start gap-3">
                <AlertCircle className="text-error shrink-0 mt-0.5" size={20} />
                <div className="flex-1">
                  <div className="flex items-center gap-2 mb-2">
                    <Badge variant="error">{issue.severity.toUpperCase()}</Badge>
                    <p className="text-sm font-medium text-text-primary">{issue.issue}</p>
                  </div>

                  <div className="bg-neutral-dark rounded p-2 mb-3">
                    <code className="text-xs text-error font-mono">{issue.element}</code>
                  </div>

                  {/* User Impact */}
                  <div className="mb-3">
                    <div className="flex items-center gap-2 mb-1">
                      <User size={14} className="text-info" />
                      <span className="text-xs font-medium text-text-muted">USER IMPACT (AI Analysis):</span>
                    </div>
                    <p className="text-sm text-text-secondary italic">"{issue.userImpact}"</p>
                  </div>

                  {/* Affected Users */}
                  <div className="mb-3">
                    <div className="flex items-center gap-2 mb-1">
                      <Eye size={14} className="text-warning" />
                      <span className="text-xs font-medium text-text-muted">AFFECTED USER BASE:</span>
                    </div>
                    <div className="text-sm text-text-secondary whitespace-pre-line">{issue.affectedUsers}</div>
                  </div>

                  {/* Recommended Fix */}
                  <div className="mb-3">
                    <div className="flex items-center gap-2 mb-1">
                      <Code size={14} className="text-success" />
                      <span className="text-xs font-medium text-text-muted">RECOMMENDED FIX:</span>
                    </div>
                    <div className="bg-neutral-dark rounded p-3">
                      <pre className="text-xs text-success font-mono overflow-x-auto">{issue.fix}</pre>
                    </div>
                  </div>

                  <div className="flex gap-2">
                    <Button size="sm" variant="success">Apply Fix</Button>
                    <Button size="sm" variant="secondary">Create Task</Button>
                    <Button size="sm" variant="ghost">Learn More</Button>
                  </div>
                </div>
              </div>
            </Card>
          ))}
        </div>
      </Panel>

      {/* Keyboard Navigation Flow */}
      <Panel title="KEYBOARD NAVIGATION FLOW">
        <Card>
          <p className="text-sm text-text-muted mb-4">Tab Order Analysis:</p>

          <div className="flex items-center justify-center gap-4 py-6">
            {['Email', 'Name', 'Card', 'TRAP', 'Submit'].map((field, index) => (
              <div key={field} className="flex items-center gap-4">
                <div className={`
                  w-16 h-16 rounded-lg border-2 flex flex-col items-center justify-center
                  ${field === 'TRAP' ? 'bg-warning/20 border-warning' : 'bg-neutral-light border-border'}
                `}>
                  <span className="text-xs text-text-muted">{index + 1}</span>
                  <span className={`text-sm font-medium ${field === 'TRAP' ? 'text-warning' : 'text-text-primary'}`}>
                    {field === 'TRAP' ? '⚠️' : field}
                  </span>
                </div>
                {index < 4 && (
                  <span className="text-text-muted">→</span>
                )}
              </div>
            ))}
          </div>

          <Card className="bg-warning/10 border-warning/30 mt-4">
            <div className="flex items-start gap-3">
              <AlertTriangle className="text-warning shrink-0" size={20} />
              <div>
                <p className="text-sm font-medium text-warning">Focus Trap Detected</p>
                <p className="text-sm text-text-secondary mt-1">
                  Date picker modal captures focus and doesn't release on Escape key
                </p>
                <div className="flex gap-2 mt-2">
                  <Button size="sm" variant="secondary">View Issue</Button>
                  <Button size="sm" variant="secondary">Watch Replay</Button>
                </div>
              </div>
            </div>
          </Card>
        </Card>
      </Panel>

      {/* Screen Reader Simulation */}
      <Panel title="Screen Reader Simulation">
        <Card>
          <p className="text-sm text-text-muted mb-3">What a screen reader user hears on this page:</p>
          <div className="space-y-2 font-mono text-sm">
            <div className="p-2 bg-neutral-dark rounded">
              <span className="text-info">[Heading Level 1]</span> <span className="text-text-secondary">"Checkout"</span>
            </div>
            <div className="p-2 bg-neutral-dark rounded">
              <span className="text-info">[Form]</span> <span className="text-text-secondary">"Checkout form"</span>
            </div>
            <div className="p-2 bg-neutral-dark rounded">
              <span className="text-info">[Edit]</span> <span className="text-text-secondary">"Email, required"</span>
            </div>
            <div className="p-2 bg-error/20 rounded border border-error/30">
              <span className="text-error">[Edit]</span> <span className="text-text-secondary">"edit text"</span>
              <span className="text-xs text-error ml-2">← Missing label!</span>
            </div>
            <div className="p-2 bg-neutral-dark rounded">
              <span className="text-info">[Button]</span> <span className="text-text-secondary">"Complete Purchase"</span>
            </div>
          </div>
          <div className="flex gap-2 mt-4">
            <Button variant="primary" icon={<Keyboard size={16} />}>
              Start Interactive Simulation
            </Button>
            <Button variant="secondary">Export Report</Button>
          </div>
        </Card>
      </Panel>
    </div>
  );
}

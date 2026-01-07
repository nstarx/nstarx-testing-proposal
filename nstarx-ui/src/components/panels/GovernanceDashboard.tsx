import {
  Eye,
  Settings,
  AlertTriangle,
  Zap,
} from 'lucide-react';
import { Panel } from '../common/Panel';
import { Card } from '../common/Card';
import { Button } from '../common/Button';
import { Badge, RiskBadge } from '../common/Badge';
import { mockGovernanceActions, mockTrustMetrics, mockAutonomousStats } from '../../data/mockData';

export function GovernanceDashboard() {
  return (
    <div className="space-y-6">
      {/* Trust Score Header */}
      <div className="flex items-center justify-between bg-neutral-bg rounded-lg border border-border p-4">
        <div className="flex items-center gap-4">
          <div className="w-16 h-16 rounded-full bg-success/20 border-2 border-success flex items-center justify-center">
            <span className="text-2xl font-bold text-success">94%</span>
          </div>
          <div>
            <h3 className="text-lg font-semibold text-text-primary">Trust Score</h3>
            <p className="text-sm text-text-secondary">Based on AI accuracy metrics over last 30 days</p>
          </div>
        </div>
        <Button variant="secondary" icon={<Settings size={16} />}>Configure Thresholds</Button>
      </div>

      <div className="grid grid-cols-2 gap-6">
        {/* Pending Actions */}
        <Panel title="AI ACTIONS PENDING REVIEW" actions={<Badge variant="warning">23 pending</Badge>}>
          <div className="space-y-3">
            {mockGovernanceActions.map((action) => (
              <Card key={action.id} className="bg-neutral-dark">
                <div className="flex items-start justify-between gap-4">
                  <div className="flex-1">
                    <div className="flex items-center gap-2 mb-1">
                      <span className="text-xs text-text-muted">#{action.id}</span>
                      <RiskBadge level={action.risk} />
                    </div>
                    <p className="text-sm font-medium text-text-primary">{action.action}</p>
                    <p className="text-xs text-text-secondary mt-1">{action.details}</p>
                    {action.confidence && (
                      <p className="text-xs text-text-muted mt-1">AI Confidence: {action.confidence}%</p>
                    )}
                  </div>
                  <div className="flex flex-col gap-1">
                    <Button size="sm" variant="success">Approve</Button>
                    <Button size="sm" variant="danger">Reject</Button>
                    <Button size="sm" variant="ghost" icon={<Eye size={14} />}>Details</Button>
                  </div>
                </div>
              </Card>
            ))}
          </div>
          <div className="flex gap-2 mt-4">
            <Button variant="success" size="sm">Bulk Approve Low Risk</Button>
            <Button variant="secondary" size="sm">Review Queue</Button>
          </div>
        </Panel>

        {/* Autonomous Actions */}
        <Panel title="AUTONOMOUS ACTIONS (Approved Auto-Apply)" actions={<span className="text-sm text-text-secondary">156 this week</span>}>
          <Card className="bg-success/10 border-success/30">
            <div className="flex items-start gap-3">
              <Zap className="text-success shrink-0" size={20} />
              <div>
                <p className="text-sm font-medium text-text-primary mb-2">
                  Self-Healing (Policy: Auto-approve when confidence {'>'} 95%)
                </p>
                <ul className="space-y-1 text-sm text-text-secondary">
                  <li>• {mockAutonomousStats.locatorUpdates} locator updates applied automatically</li>
                  <li>• {mockAutonomousStats.regressions} regressions detected (post-apply validation passed)</li>
                  <li>• Estimated time saved: {mockAutonomousStats.timeSaved}</li>
                </ul>
                <div className="flex gap-2 mt-3">
                  <Button size="sm" variant="secondary">View All Changes</Button>
                  <Button size="sm" variant="secondary">Audit Log</Button>
                  <Button size="sm" variant="ghost">Adjust Policy</Button>
                </div>
              </div>
            </div>
          </Card>
        </Panel>
      </div>

      {/* Trust Calibration */}
      <Panel title="Trust Calibration">
        <div className="grid grid-cols-2 gap-6">
          {/* Accuracy Metrics */}
          <Card title="AI ACCURACY METRICS (Last 30 Days)">
            <table className="w-full text-sm">
              <thead>
                <tr className="border-b border-border">
                  <th className="text-left py-2 text-text-secondary font-medium">Capability</th>
                  <th className="text-center py-2 text-text-secondary font-medium">Decisions</th>
                  <th className="text-center py-2 text-text-secondary font-medium">Accuracy</th>
                  <th className="text-center py-2 text-text-secondary font-medium">Overrides</th>
                </tr>
              </thead>
              <tbody>
                {mockTrustMetrics.map((metric) => (
                  <tr key={metric.capability} className="border-b border-border">
                    <td className="py-2 text-text-primary">{metric.capability}</td>
                    <td className="py-2 text-center text-text-secondary">{metric.decisions}</td>
                    <td className="py-2 text-center">
                      <span className={metric.accuracy >= 90 ? 'text-success' : metric.accuracy >= 80 ? 'text-warning' : 'text-error'}>
                        {metric.accuracy}%
                      </span>
                    </td>
                    <td className="py-2 text-center text-text-muted">
                      {metric.overrides} ({((metric.overrides / metric.decisions) * 100).toFixed(1)}%)
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
            <Card className="mt-4 bg-warning/10 border-warning/30">
              <div className="flex items-start gap-2">
                <AlertTriangle className="text-warning shrink-0" size={16} />
                <p className="text-sm text-text-secondary">
                  <span className="text-warning font-medium">Recommendation:</span> Test Generation accuracy is below threshold. Consider requiring human review for all generated tests.
                </p>
              </div>
            </Card>
          </Card>

          {/* Policy Configuration */}
          <Card title="POLICY CONFIGURATION">
            <div className="space-y-4">
              <div>
                <p className="text-sm font-medium text-text-primary mb-2">Self-Healing Auto-Approve:</p>
                <div className="space-y-2 text-sm">
                  <label className="flex items-center gap-3">
                    <span className="text-text-secondary">Confidence ≥ 95%</span>
                    <input type="checkbox" defaultChecked className="accent-success" />
                    <span className="text-text-muted">Auto-approve</span>
                  </label>
                  <label className="flex items-center gap-3">
                    <span className="text-text-secondary">Confidence 80-95%</span>
                    <input type="checkbox" className="accent-warning" />
                    <span className="text-text-muted">Auto-approve</span>
                    <input type="checkbox" defaultChecked className="accent-warning" />
                    <span className="text-text-muted">Queue for review</span>
                  </label>
                  <label className="flex items-center gap-3">
                    <span className="text-text-secondary">Confidence {'<'} 80%</span>
                    <input type="checkbox" className="accent-error" />
                    <span className="text-text-muted">Auto-approve</span>
                    <input type="checkbox" defaultChecked className="accent-error" />
                    <span className="text-text-muted">Require approval</span>
                  </label>
                </div>
              </div>

              <div className="pt-4 border-t border-border">
                <p className="text-sm font-medium text-text-primary mb-2">Test Generation:</p>
                <div className="space-y-2 text-sm">
                  <label className="flex items-center gap-3">
                    <span className="text-text-secondary">All generated tests</span>
                    <input type="checkbox" defaultChecked className="accent-info" />
                    <span className="text-text-muted">Require human review before commit</span>
                  </label>
                  <label className="flex items-center gap-3">
                    <span className="text-text-secondary">Edge case suggestions</span>
                    <input type="checkbox" className="accent-info" />
                    <span className="text-text-muted">Auto-add to queue</span>
                    <input type="checkbox" defaultChecked className="accent-info" />
                    <span className="text-text-muted">Notify only</span>
                  </label>
                </div>
              </div>

              <div className="flex gap-2 pt-4">
                <Button variant="primary" size="sm">Save Policies</Button>
                <Button variant="secondary" size="sm">Reset to Defaults</Button>
              </div>
            </div>
          </Card>
        </div>
      </Panel>
    </div>
  );
}

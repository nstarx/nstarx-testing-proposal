import {
  Activity,
  TrendingUp,
  TrendingDown,
  Clock,
  Zap,
  AlertTriangle,
  CheckCircle,
  Shield,
} from 'lucide-react';
import { Panel } from '../common/Panel';
import { Card } from '../common/Card';
import { Button } from '../common/Button';
import { RiskBadge } from '../common/Badge';
import { mockHealthMetrics, mockMaintenanceItems } from '../../data/mockData';

export function MaintenanceCenter() {
  const autoFixCount = mockMaintenanceItems.filter(item => item.autoFix).length;

  return (
    <div className="space-y-6">
      {/* Health Overview */}
      <div className="flex items-center justify-between bg-neutral-bg rounded-lg border border-border p-4">
        <div className="flex items-center gap-4">
          <div className="w-16 h-16 rounded-full bg-success/20 border-2 border-success flex items-center justify-center">
            <span className="text-2xl font-bold text-success">87</span>
          </div>
          <div>
            <h3 className="text-lg font-semibold text-text-primary">Health Score</h3>
            <p className="text-sm text-text-secondary">Suite health overview</p>
          </div>
        </div>
        <div className="flex gap-4">
          {mockHealthMetrics.map((metric) => (
            <Card key={metric.label} className="text-center min-w-[120px]">
              <div className="flex items-center justify-center gap-1 mb-1">
                {metric.label === 'STABILITY' && <Activity size={16} className="text-info" />}
                {metric.label === 'PERFORMANCE' && <Clock size={16} className="text-info" />}
                {metric.label === 'COVERAGE' && <Shield size={16} className="text-info" />}
              </div>
              <p className="text-xs text-text-muted">{metric.label}</p>
              <p className="text-xl font-bold text-text-primary">{metric.value}</p>
              <p className={`text-xs ${metric.trend === 'up' ? 'text-success' : metric.trend === 'down' ? 'text-error' : 'text-text-muted'}`}>
                {metric.change}
              </p>
            </Card>
          ))}
        </div>
      </div>

      {/* Proactive Alerts */}
      <Panel title="PROACTIVE ALERTS">
        <div className="space-y-4">
          {/* Degradation Alert */}
          <Card className="bg-warning/10 border-warning/30">
            <div className="flex items-start gap-3">
              <AlertTriangle className="text-warning shrink-0" size={20} />
              <div className="flex-1">
                <p className="text-sm font-medium text-warning">DEGRADATION PREDICTED</p>
                <p className="text-sm font-medium text-text-primary mt-1">
                  Test: "User Registration" is showing increasing instability
                </p>
                <div className="mt-2 text-sm text-text-secondary">
                  <p><span className="text-text-muted">Pattern:</span> 3 failures in last 7 days (was 0 for 30 days)</p>
                  <p><span className="text-text-muted">Likely Cause:</span> Captcha timeout (external service latency up 40%)</p>
                  <p className="mt-1"><span className="text-text-muted">Recommended:</span> Add captcha mock for CI environment</p>
                </div>
                <div className="flex gap-2 mt-3">
                  <Button size="sm" variant="success">Apply Fix</Button>
                  <Button size="sm" variant="secondary">Investigate</Button>
                  <Button size="sm" variant="ghost">Snooze 7 days</Button>
                </div>
              </div>
            </div>
          </Card>

          {/* Coverage Gap Alert */}
          <Card className="bg-warning/10 border-warning/30">
            <div className="flex items-start gap-3">
              <AlertTriangle className="text-warning shrink-0" size={20} />
              <div className="flex-1">
                <p className="text-sm font-medium text-warning">COVERAGE GAP DETECTED</p>
                <p className="text-sm text-text-secondary mt-1">
                  New feature "Gift Cards" deployed 3 days ago
                </p>
                <p className="text-sm text-text-muted">Test coverage: 0%</p>
                <div className="flex gap-2 mt-3">
                  <Button size="sm" variant="primary">Generate Test Suite from Feature Spec</Button>
                </div>
              </div>
            </div>
          </Card>
        </div>
      </Panel>

      {/* Maintenance Queue */}
      <Panel title="MAINTENANCE QUEUE" actions={<span className="text-sm text-text-secondary">{mockMaintenanceItems.length} items</span>}>
        <div className="overflow-x-auto">
          <table className="w-full text-sm">
            <thead>
              <tr className="border-b border-border">
                <th className="text-left py-2 px-3 text-text-secondary font-medium">Priority</th>
                <th className="text-left py-2 px-3 text-text-secondary font-medium">Task</th>
                <th className="text-center py-2 px-3 text-text-secondary font-medium">Effort</th>
                <th className="text-center py-2 px-3 text-text-secondary font-medium">Auto-Fix?</th>
                <th className="text-right py-2 px-3 text-text-secondary font-medium">Actions</th>
              </tr>
            </thead>
            <tbody>
              {mockMaintenanceItems.map((item) => (
                <tr key={item.id} className="border-b border-border hover:bg-neutral-light/50">
                  <td className="py-2 px-3">
                    <RiskBadge level={item.priority} />
                  </td>
                  <td className="py-2 px-3 text-text-primary">{item.task}</td>
                  <td className="py-2 px-3 text-center text-text-muted">{item.effort}</td>
                  <td className="py-2 px-3 text-center">
                    {item.autoFix ? (
                      <CheckCircle size={16} className="text-success mx-auto" />
                    ) : (
                      <span className="text-text-muted">Manual</span>
                    )}
                  </td>
                  <td className="py-2 px-3 text-right">
                    {item.autoFix ? (
                      <Button size="sm" variant="success">Apply Fix</Button>
                    ) : (
                      <Button size="sm" variant="secondary">View</Button>
                    )}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        <div className="flex gap-2 mt-4">
          <Button variant="success" icon={<Zap size={16} />}>
            Apply All Auto-Fixes ({autoFixCount})
          </Button>
          <Button variant="secondary">Generate Sprint Tasks</Button>
        </div>
      </Panel>

      {/* Trend Analysis */}
      <Panel title="Trend Analysis (Last 30 Days)">
        <div className="grid grid-cols-4 gap-4">
          <Card className="text-center">
            <TrendingDown size={24} className="text-success mx-auto mb-2" />
            <p className="text-2xl font-bold text-success">-23%</p>
            <p className="text-sm text-text-secondary">Flaky Tests</p>
            <p className="text-xs text-text-muted">47 → 36</p>
          </Card>
          <Card className="text-center">
            <TrendingUp size={24} className="text-success mx-auto mb-2" />
            <p className="text-2xl font-bold text-success">+12%</p>
            <p className="text-sm text-text-secondary">Pass Rate</p>
            <p className="text-xs text-text-muted">86% → 98%</p>
          </Card>
          <Card className="text-center">
            <TrendingDown size={24} className="text-success mx-auto mb-2" />
            <p className="text-2xl font-bold text-success">-35%</p>
            <p className="text-sm text-text-secondary">Avg Duration</p>
            <p className="text-xs text-text-muted">18min → 12min</p>
          </Card>
          <Card className="text-center">
            <TrendingUp size={24} className="text-error mx-auto mb-2" />
            <p className="text-2xl font-bold text-error">+8</p>
            <p className="text-sm text-text-secondary">New Failures</p>
            <p className="text-xs text-text-muted">Requires attention</p>
          </Card>
        </div>
      </Panel>
    </div>
  );
}

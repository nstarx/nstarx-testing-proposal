import {
  AlertCircle,
  Target,
  Network,
  Code,
  Terminal,
  Image,
  Zap,
  Shield,
  TrendingUp,
  ExternalLink,
} from 'lucide-react';
import { Panel } from '../common/Panel';
import { Card } from '../common/Card';
import { Button } from '../common/Button';
import { Badge, CategoryBadge } from '../common/Badge';
import { ProgressBar } from '../common/ProgressBar';
import { mockForensicsDiagnosis, mockFailureTriage } from '../../data/mockData';

export function ForensicsPanel() {
  const evidenceIcons = {
    network: Network,
    dom: Code,
    console: Terminal,
    screenshot: Image,
  };

  return (
    <div className="space-y-6">
      {/* Failure Summary */}
      <Panel
        title="Forensics Panel"
        actions={
          <div className="flex items-center gap-2 text-sm">
            <span className="text-text-secondary">Test: "{mockForensicsDiagnosis.testName}"</span>
            <Badge variant="error">Failed at {mockForensicsDiagnosis.failedAt}</Badge>
          </div>
        }
      >
        {/* Traditional vs AI Analysis */}
        <div className="space-y-4">
          <Card className="bg-error/10 border-error/30">
            <p className="text-xs text-text-muted mb-1">Traditional Output:</p>
            <code className="text-sm text-error font-mono">✗ {mockForensicsDiagnosis.traditionalError}</code>
          </Card>

          <Card className="bg-success/10 border-success/30">
            <div className="flex items-start gap-3">
              <Target className="text-success shrink-0 mt-0.5" size={20} />
              <div className="flex-1">
                <p className="text-xs text-text-muted mb-1">AI Analysis:</p>
                <p className="text-lg font-semibold text-text-primary">
                  ROOT CAUSE: {mockForensicsDiagnosis.rootCause}
                </p>

                {/* Evidence Chain */}
                <div className="mt-4">
                  <p className="text-sm text-text-secondary mb-3">Evidence Chain:</p>
                  <div className="space-y-3">
                    {mockForensicsDiagnosis.evidenceChain.map((evidence, index) => {
                      const Icon = evidenceIcons[evidence.type];
                      return (
                        <div key={index} className="flex items-start gap-3 text-sm">
                          <span className="text-text-muted">{index + 1}.</span>
                          <Icon size={16} className="text-info shrink-0 mt-0.5" />
                          <div className="flex-1">
                            <p className="text-text-secondary">
                              <span className="text-text-muted capitalize">{evidence.type} Log ({evidence.details}):</span>{' '}
                              {evidence.description}
                            </p>
                            <div className="flex gap-2 mt-1">
                              <button className="text-xs text-info hover:underline">View {evidence.type === 'screenshot' ? 'Screenshot' : evidence.type === 'network' ? 'Request' : evidence.type === 'dom' ? 'Snapshot' : 'Log'}</button>
                              {evidence.type === 'network' && <button className="text-xs text-info hover:underline">Compare to Baseline</button>}
                              {evidence.type === 'dom' && <button className="text-xs text-info hover:underline">Visual Diff</button>}
                            </div>
                          </div>
                        </div>
                      );
                    })}
                  </div>
                </div>

                <div className="mt-4 pt-4 border-t border-border flex items-center justify-between">
                  <p className="text-sm text-text-secondary">
                    <span className="font-medium">Conclusion:</span> Test data product went out of stock between test runs.
                  </p>
                  <Badge variant="success">Confidence: {mockForensicsDiagnosis.confidence}%</Badge>
                </div>
              </div>
            </div>
          </Card>

          {/* Recommended Actions */}
          <Card title="RECOMMENDED ACTIONS" icon={<Zap className="text-warning" size={18} />}>
            <div className="space-y-4">
              {mockForensicsDiagnosis.recommendations.map((rec, i) => (
                <div key={i} className="flex items-start gap-3">
                  {rec.type === 'quick_fix' && <Zap size={16} className="text-success shrink-0 mt-0.5" />}
                  {rec.type === 'prevention' && <Shield size={16} className="text-info shrink-0 mt-0.5" />}
                  {rec.type === 'pattern' && <TrendingUp size={16} className="text-warning shrink-0 mt-0.5" />}
                  <div className="flex-1">
                    <p className="text-sm text-text-primary">
                      {rec.type === 'quick_fix' && <span className="text-success font-medium">Quick Fix: </span>}
                      {rec.type === 'prevention' && <span className="text-info font-medium">Prevention: </span>}
                      {rec.type === 'pattern' && <span className="text-warning font-medium">Similar Failures: </span>}
                      {rec.description}
                    </p>
                    <div className="flex gap-2 mt-2">
                      {rec.type === 'quick_fix' && (
                        <>
                          <Button size="sm" variant="success">Apply Fix</Button>
                          <Button size="sm" variant="secondary">Create Task</Button>
                        </>
                      )}
                      {rec.type === 'prevention' && (
                        <>
                          <Button size="sm" variant="primary">Generate Code</Button>
                          <Button size="sm" variant="secondary">Review</Button>
                        </>
                      )}
                      {rec.type === 'pattern' && (
                        <>
                          <Button size="sm" variant="secondary">View Pattern</Button>
                          <Button size="sm" variant="secondary">Bulk Fix</Button>
                        </>
                      )}
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </Card>
        </div>
      </Panel>

      {/* Failure Triage */}
      <Panel title="Failure Triage" actions={<span className="text-sm text-text-secondary">Last 24 hours: {mockFailureTriage.total}</span>}>
        <div className="grid grid-cols-2 gap-6">
          {/* Classification */}
          <Card title="AUTOMATIC CLASSIFICATION">
            <div className="space-y-4">
              {mockFailureTriage.categories.map((cat) => (
                <div key={cat.type} className="flex items-center gap-3">
                  <CategoryBadge category={cat.type as any} />
                  <div className="flex-1">
                    <div className="flex items-center gap-2">
                      <ProgressBar
                        value={cat.count}
                        max={mockFailureTriage.total}
                        variant={cat.type === 'product_bug' ? 'error' : cat.type === 'environment' ? 'info' : 'warning'}
                        size="sm"
                      />
                      <span className="text-sm text-text-secondary w-8">{cat.count}</span>
                    </div>
                    <p className="text-xs text-text-muted mt-1">Action: {cat.action}</p>
                  </div>
                </div>
              ))}
            </div>
          </Card>

          {/* Product Bugs Detail */}
          <Card title="PRODUCT BUGS (12 failures → 3 unique bugs)" icon={<AlertCircle className="text-error" size={18} />}>
            <Card className="bg-neutral-dark">
              <p className="text-sm font-medium text-text-primary mb-2">
                Bug #1: Currency formatting breaks for values {'>'} $10,000
              </p>
              <div className="space-y-1 text-xs text-text-secondary">
                <p><span className="text-text-muted">Affected Tests:</span> checkout-large-order, cart-total-display (x5)</p>
                <p><span className="text-text-muted">First Seen:</span> PR #4518 (merged 2 days ago)</p>
                <p><span className="text-text-muted">Files Changed:</span> src/utils/currency.js (line 47)</p>
              </div>
              <div className="flex gap-2 mt-3">
                <Button size="sm" variant="primary">Auto-Generate Bug Report</Button>
                <Button size="sm" variant="secondary" icon={<ExternalLink size={14} />}>Link to PR</Button>
              </div>
            </Card>
          </Card>
        </div>
      </Panel>
    </div>
  );
}

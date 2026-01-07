import { Play, Calendar, Bug, AlertTriangle, Info } from 'lucide-react';
import { Panel } from '../common/Panel';
import { Card } from '../common/Card';
import { Button } from '../common/Button';
import { Badge } from '../common/Badge';
import { StatusCell } from '../common/StatusIcon';
import { RiskBar } from '../common/ProgressBar';
import { mockExecutionResults, mockRiskAnalysis } from '../../data/mockData';

export function ExecutionConsole() {
  const platforms = ['Chrome Desktop', 'Firefox Desktop', 'Safari Desktop', 'Mobile iOS', 'Mobile Android', 'API Only'];
  const steps = ['Step 1 Navigate', 'Step 2 Fill Form', 'Step 3 Submit', 'Step 4 Verify'];

  return (
    <div className="space-y-6">
      {/* Actions Bar */}
      <div className="flex items-center justify-between">
        <div>
          <h3 className="text-lg font-medium text-text-primary">Test: "User Registration Flow"</h3>
          <p className="text-sm text-text-secondary">Environments: 6 selected</p>
        </div>
        <div className="flex gap-2">
          <Button variant="secondary" size="sm" icon={<Calendar size={16} />}>Schedule</Button>
          <Button variant="secondary" size="sm" icon={<Bug size={16} />}>Debug</Button>
          <Button variant="primary" size="sm" icon={<Play size={16} />}>Run</Button>
        </div>
      </div>

      {/* Execution Matrix */}
      <Panel title="EXECUTION MATRIX">
        <div className="overflow-x-auto">
          <table className="w-full text-sm">
            <thead>
              <tr className="border-b border-border">
                <th className="text-left py-3 px-4 text-text-secondary font-medium"></th>
                {platforms.map((platform) => (
                  <th key={platform} className="text-center py-3 px-3 text-text-secondary font-medium text-xs">
                    {platform}
                  </th>
                ))}
              </tr>
            </thead>
            <tbody>
              {steps.map((step, stepIndex) => (
                <tr key={step} className="border-b border-border">
                  <td className="py-3 px-4 text-text-primary font-medium">{step}</td>
                  {mockExecutionResults.map((result) => {
                    const stepResult = result.stepResults[stepIndex];
                    return (
                      <td key={result.platform} className="text-center py-3 px-3">
                        <StatusCell status={stepResult.status} duration={stepResult.duration} />
                      </td>
                    );
                  })}
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        {/* Anomaly Detection */}
        <Card className="mt-4 bg-warning/10 border-warning/30">
          <div className="flex items-start gap-3">
            <AlertTriangle className="text-warning shrink-0" size={20} />
            <div className="space-y-3">
              <div>
                <p className="text-sm font-medium text-text-primary">Cross-Platform Anomaly Detected:</p>
                <p className="text-sm text-text-secondary mt-1">
                  Safari Step 2 is 3x slower than average. Visual inspection shows date picker rendering differently.
                  <button className="text-info hover:underline ml-2">[View Visual Diff]</button>
                </p>
              </div>
              <div>
                <p className="text-sm text-text-secondary">
                  Chrome Step 3 failed: Form validation error not visible in viewport.
                  Same test passes on all other platforms.
                  <button className="text-info hover:underline ml-2">[Jump to Forensics]</button>
                </p>
              </div>
            </div>
          </div>
        </Card>
      </Panel>

      {/* Risk-Based Test Selection */}
      <Panel
        title="Smart Test Selection"
        actions={<Badge variant="info">PR #4521: Open</Badge>}
      >
        <div className="grid grid-cols-2 gap-6">
          {/* Risk Analysis */}
          <Card title="RISK ANALYSIS FOR THIS PR">
            <div className="space-y-4">
              <div className="flex justify-between text-sm">
                <span className="text-text-secondary">Files Changed:</span>
                <span className="text-text-primary font-medium">{mockRiskAnalysis.filesChanged}</span>
              </div>
              <div className="flex justify-between text-sm">
                <span className="text-text-secondary">Components Affected:</span>
                <span className="text-text-primary font-medium">{mockRiskAnalysis.componentsAffected.join(', ')}</span>
              </div>

              <div className="pt-4 border-t border-border">
                <p className="text-xs text-text-muted mb-3">Historical Risk Map</p>
                <div className="space-y-2">
                  {mockRiskAnalysis.riskMap.map((item) => (
                    <RiskBar key={item.component} label={item.component} percentage={item.percentage} />
                  ))}
                </div>
              </div>
            </div>
          </Card>

          {/* Recommended Suite */}
          <Card title="RECOMMENDED TEST SUITE">
            <div className="space-y-4">
              <div className="grid grid-cols-2 gap-4 text-sm">
                <div className="p-3 bg-neutral-dark rounded">
                  <p className="text-text-muted text-xs mb-1">Full Suite</p>
                  <p className="text-text-primary font-medium">{mockRiskAnalysis.fullSuite.tests.toLocaleString()} tests</p>
                  <p className="text-text-secondary text-xs">{mockRiskAnalysis.fullSuite.time} | {mockRiskAnalysis.fullSuite.coverage}% coverage</p>
                </div>
                <div className="p-3 bg-success/10 rounded border border-success/30">
                  <p className="text-success text-xs mb-1">AI Recommended ✓</p>
                  <p className="text-text-primary font-medium">{mockRiskAnalysis.recommended.tests} tests</p>
                  <p className="text-success text-xs">{mockRiskAnalysis.recommended.time} | {mockRiskAnalysis.recommended.coverage}% risk coverage</p>
                </div>
              </div>

              <div>
                <p className="text-xs text-text-muted mb-2">Selected tests by risk score:</p>
                <div className="max-h-40 overflow-y-auto">
                  <table className="w-full text-xs">
                    <thead>
                      <tr className="border-b border-border">
                        <th className="text-left py-1.5 text-text-muted">Test Name</th>
                        <th className="text-center py-1.5 text-text-muted">Risk</th>
                        <th className="text-center py-1.5 text-text-muted">Last Fail</th>
                        <th className="text-center py-1.5 text-text-muted">Reason</th>
                      </tr>
                    </thead>
                    <tbody>
                      {mockRiskAnalysis.selectedTests.map((test) => (
                        <tr key={test.name} className="border-b border-border">
                          <td className="py-1.5 text-text-secondary">{test.name}</td>
                          <td className="py-1.5 text-center text-error font-medium">{test.risk}</td>
                          <td className="py-1.5 text-center text-text-muted">{test.lastFail}</td>
                          <td className="py-1.5 text-center">
                            <Badge variant={test.reason === 'Direct' ? 'error' : 'neutral'}>{test.reason}</Badge>
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              </div>

              <div className="flex gap-2">
                <Button variant="success" size="sm" className="flex-1">Run Recommended</Button>
                <Button variant="secondary" size="sm">Run Full Suite</Button>
                <Button variant="ghost" size="sm">Customize</Button>
              </div>
            </div>
          </Card>
        </div>

        {/* Explanation */}
        <Card className="mt-4 bg-info/10 border-info/30" icon={<Info className="text-info" size={18} />} title="Why these tests?">
          <ul className="space-y-1 text-sm text-text-secondary">
            <li>• {mockRiskAnalysis.reasons.direct} tests directly cover modified code paths</li>
            <li>• {mockRiskAnalysis.reasons.dependencies} tests cover downstream dependencies (cart → checkout → payments)</li>
            <li>• {mockRiskAnalysis.reasons.similar} tests cover similar patterns that historically fail together</li>
            <li className="text-text-muted">Excluded: {mockRiskAnalysis.reasons.excluded.toLocaleString()} tests with no code/dependency overlap</li>
          </ul>
        </Card>
      </Panel>
    </div>
  );
}

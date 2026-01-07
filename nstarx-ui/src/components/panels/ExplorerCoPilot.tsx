import { useState } from 'react';
import {
  Play,
  Pause,
  Square,
  Target,
  Lightbulb,
  Bug,
  CheckCircle,
  AlertTriangle,
  Clock,
  User,
  Share2,
  FileText,
} from 'lucide-react';
import { Panel } from '../common/Panel';
import { Card } from '../common/Card';
import { Button } from '../common/Button';
import { ProgressBar } from '../common/ProgressBar';
import { mockExploratorySession, mockSuggestions } from '../../data/mockData';

export function ExplorerCoPilot() {
  const [isRecording, setIsRecording] = useState(true);

  return (
    <div className="space-y-6">
      {/* Session Header */}
      <div className="flex items-center justify-between bg-neutral-bg rounded-lg border border-border p-4">
        <div className="flex items-center gap-4">
          {isRecording && (
            <div className="flex items-center gap-2">
              <span className="w-3 h-3 bg-error rounded-full animate-pulse" />
              <span className="text-error font-medium">Recording</span>
            </div>
          )}
          <div className="flex items-center gap-2 text-text-secondary">
            <Clock size={16} />
            <span>{mockExploratorySession.duration} min</span>
          </div>
        </div>
        <div className="flex gap-2">
          {isRecording ? (
            <>
              <Button variant="secondary" size="sm" icon={<Pause size={16} />} onClick={() => setIsRecording(false)}>
                Pause
              </Button>
              <Button variant="danger" size="sm" icon={<Square size={16} />}>
                Stop
              </Button>
            </>
          ) : (
            <Button variant="success" size="sm" icon={<Play size={16} />} onClick={() => setIsRecording(true)}>
              Resume
            </Button>
          )}
        </div>
      </div>

      <div className="grid grid-cols-3 gap-6">
        {/* Live Application View */}
        <div className="col-span-2">
          <Panel title="Live Application View">
            <div className="aspect-video bg-neutral-dark rounded-lg border border-border flex items-center justify-center">
              <div className="text-center text-text-muted">
                <div className="w-16 h-16 mx-auto mb-4 rounded-lg bg-neutral-light flex items-center justify-center">
                  <Play size={32} className="text-text-muted" />
                </div>
                <p className="text-sm">Your application running here</p>
                <p className="text-xs mt-1">Live browser session with AI observation</p>
              </div>
            </div>
          </Panel>

          {/* Session Timeline */}
          <Panel title="SESSION TIMELINE" className="mt-6">
            <div className="space-y-2 max-h-64 overflow-y-auto">
              {mockExploratorySession.timeline.map((entry, index) => (
                <div
                  key={index}
                  className={`flex items-start gap-3 p-2 rounded ${entry.isBug ? 'bg-error/10' : ''}`}
                >
                  <span className="text-xs text-text-muted w-12 shrink-0">{entry.time}</span>
                  <span className="text-sm text-text-secondary flex-1">{entry.action}</span>
                  {entry.result && (
                    <span className={`text-sm ${entry.isBug ? 'text-error' : 'text-success'}`}>
                      {entry.isBug ? `🐛 "${entry.result}"` : entry.result}
                    </span>
                  )}
                  {entry.isBug && (
                    <div className="flex gap-1">
                      <Button size="sm" variant="secondary">Create Bug Report</Button>
                      <Button size="sm" variant="secondary">Add to Regression</Button>
                    </div>
                  )}
                </div>
              ))}
            </div>
          </Panel>

          {/* Anomaly Detection */}
          <Card className="mt-6 bg-warning/10 border-warning/30" title="ANOMALY DETECTED" icon={<AlertTriangle className="text-warning" size={18} />}>
            <p className="text-sm text-text-secondary mb-3">
              At 14:26, you entered quantity "999" and the price calculation broke.
            </p>
            <div className="text-sm text-text-secondary mb-3">
              <p className="text-text-muted mb-1">Similar patterns in historical sessions:</p>
              <ul className="space-y-1 ml-4">
                <li>• Session #45: quantity {'>'} 100 caused overflow</li>
                <li>• Session #67: decimal quantities caused NaN</li>
              </ul>
            </div>
            <div className="flex gap-2">
              <Button size="sm" variant="primary">Investigate Pattern</Button>
              <Button size="sm" variant="secondary">Generate Boundary Test Suite</Button>
            </div>
          </Card>
        </div>

        {/* AI Co-Pilot Panel */}
        <div className="space-y-6">
          <Panel title="AI Co-Pilot Panel">
            <Card className="mb-4">
              <div className="flex items-center gap-2 mb-2">
                <Target size={16} className="text-info" />
                <span className="text-sm font-medium text-text-primary">Session Goal:</span>
              </div>
              <p className="text-sm text-text-secondary">"{mockExploratorySession.goal}"</p>
              <div className="mt-3">
                <p className="text-xs text-text-muted mb-1">Coverage So Far:</p>
                <ProgressBar value={mockExploratorySession.coverage} variant="info" showLabel />
              </div>
            </Card>

            <Card title="SUGGESTIONS" icon={<Lightbulb className="text-warning" size={18} />}>
              <p className="text-xs text-text-muted mb-3">You haven't tested:</p>
              <ul className="space-y-2">
                {mockSuggestions.map((suggestion, i) => (
                  <li key={i} className="flex items-center justify-between text-sm">
                    <span className="text-text-secondary">• {suggestion}</span>
                    <div className="flex gap-1">
                      <Button size="sm" variant="ghost">Try This</Button>
                      <Button size="sm" variant="ghost">Skip</Button>
                    </div>
                  </li>
                ))}
              </ul>
            </Card>
          </Panel>

          {/* Session Summary */}
          <Panel title="Session Summary">
            <div className="space-y-4">
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-2">
                  <User size={16} className="text-text-muted" />
                  <span className="text-sm text-text-secondary">{mockExploratorySession.tester}</span>
                </div>
                <span className="text-sm text-text-muted">{mockExploratorySession.duration} min</span>
              </div>

              <div className="grid grid-cols-3 gap-2">
                <Card className="text-center p-2">
                  <Bug size={20} className="text-error mx-auto mb-1" />
                  <p className="text-lg font-bold text-error">{mockExploratorySession.findings.bugs}</p>
                  <p className="text-xs text-text-muted">Bugs</p>
                </Card>
                <Card className="text-center p-2">
                  <CheckCircle size={20} className="text-success mx-auto mb-1" />
                  <p className="text-lg font-bold text-success">{mockExploratorySession.findings.validated}</p>
                  <p className="text-xs text-text-muted">Validated</p>
                </Card>
                <Card className="text-center p-2">
                  <AlertTriangle size={20} className="text-warning mx-auto mb-1" />
                  <p className="text-lg font-bold text-warning">{mockExploratorySession.findings.unexplored.length}</p>
                  <p className="text-xs text-text-muted">Unexplored</p>
                </Card>
              </div>

              <div>
                <p className="text-xs text-text-muted mb-2">Not Yet Explored:</p>
                <ul className="space-y-1">
                  {mockExploratorySession.findings.unexplored.map((item, i) => (
                    <li key={i} className="text-xs text-text-secondary">• {item}</li>
                  ))}
                </ul>
              </div>

              <div className="flex gap-2 pt-2">
                <Button size="sm" variant="primary" icon={<Play size={14} />}>Continue</Button>
                <Button size="sm" variant="secondary" icon={<Share2 size={14} />}>Share</Button>
                <Button size="sm" variant="secondary" icon={<FileText size={14} />}>Generate Tests</Button>
              </div>
            </div>
          </Panel>
        </div>
      </div>
    </div>
  );
}

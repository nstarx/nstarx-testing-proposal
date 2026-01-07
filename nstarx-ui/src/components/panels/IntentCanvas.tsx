import { useState } from 'react';
import {
  Target,
  Link,
  Mail,
  ShoppingCart,
  CreditCard,
  Lightbulb,
  MessageSquare,
  Camera,
  FileText,
  CheckCircle,
  Shield,
  History,
} from 'lucide-react';
import { Panel } from '../common/Panel';
import { Card } from '../common/Card';
import { Button } from '../common/Button';
import { Badge } from '../common/Badge';
import { mockTestCase, mockAiSuggestions, mockLocatorStrategy } from '../../data/mockData';

type ViewMode = 'nl' | 'visual' | 'code';

export function IntentCanvas() {
  const [viewMode, setViewMode] = useState<ViewMode>('nl');

  return (
    <div className="space-y-6">
      {/* Mode Selector */}
      <div className="flex items-center justify-between">
        <div className="flex gap-2">
          {(['nl', 'visual', 'code'] as ViewMode[]).map((mode) => (
            <Button
              key={mode}
              variant={viewMode === mode ? 'primary' : 'secondary'}
              size="sm"
              onClick={() => setViewMode(mode)}
            >
              {mode === 'nl' && 'Natural Language'}
              {mode === 'visual' && 'Visual'}
              {mode === 'code' && 'Code'}
            </Button>
          ))}
        </div>
        <div className="flex gap-2">
          <Button variant="secondary" size="sm">Import</Button>
          <Button variant="primary" size="sm">Run Test</Button>
        </div>
      </div>

      <div className="grid grid-cols-3 gap-6">
        {/* Journey Blueprint - Main Panel */}
        <div className="col-span-2">
          <Panel title="Intent Canvas" actions={<Badge variant="info">NL Mode</Badge>}>
            {/* Test Intent */}
            <Card className="mb-6 bg-info/10 border-info/30">
              <div className="flex items-start gap-3">
                <Target className="text-info mt-0.5" size={20} />
                <div className="flex-1">
                  <p className="text-text-primary font-medium">
                    {mockTestCase.intent}
                  </p>
                  <div className="flex items-center gap-2 mt-2 text-sm text-text-secondary">
                    <Link size={14} />
                    <span>Linked to: {mockTestCase.linkedTickets?.join(', ')}, {mockTestCase.linkedDocs?.join(', ')}</span>
                  </div>
                </div>
              </div>
            </Card>

            {/* Journey Steps */}
            <div className="flex items-start gap-4 overflow-x-auto pb-4">
              {mockTestCase.steps.map((step, index) => (
                <div key={step.id} className="flex items-start gap-4">
                  <Card className="w-48 shrink-0">
                    <div className="flex items-center gap-2 mb-3">
                      {index === 0 && <Mail size={18} className="text-info" />}
                      {index === 1 && <ShoppingCart size={18} className="text-info" />}
                      {index === 2 && <CreditCard size={18} className="text-info" />}
                      <span className="font-medium text-text-primary">{step.name}</span>
                    </div>
                    <p className="text-sm text-text-secondary mb-3">"{step.intent}"</p>

                    {/* Assertions */}
                    <div className="pt-3 border-t border-border">
                      <p className="text-xs text-text-muted mb-2">Assertions</p>
                      <ul className="space-y-1">
                        {step.assertions?.map((assertion, i) => (
                          <li key={i} className="flex items-center gap-1.5 text-xs text-text-secondary">
                            <CheckCircle size={12} className="text-success" />
                            {assertion}
                          </li>
                        ))}
                      </ul>
                    </div>
                  </Card>
                  {index < mockTestCase.steps.length - 1 && (
                    <div className="flex items-center h-full pt-8">
                      <div className="w-8 h-0.5 bg-border" />
                      <div className="w-0 h-0 border-t-4 border-b-4 border-l-4 border-transparent border-l-border" />
                    </div>
                  )}
                </div>
              ))}
            </div>

            {/* AI Suggestions */}
            <Card className="mt-4 bg-warning/10 border-warning/30" icon={<Lightbulb className="text-warning" size={18} />} title="AI Suggestions">
              <ul className="space-y-2">
                {mockAiSuggestions.map((suggestion, i) => (
                  <li key={i} className="flex items-start gap-2 text-sm text-text-secondary">
                    <span className="text-warning">•</span>
                    {suggestion}
                  </li>
                ))}
              </ul>
            </Card>
          </Panel>
        </div>

        {/* Right Sidebar */}
        <div className="space-y-6">
          {/* Multi-Modal Input */}
          <Panel title="Test Creation Methods">
            <div className="grid grid-cols-3 gap-3">
              <button className="flex flex-col items-center gap-2 p-4 rounded-lg bg-neutral-light hover:bg-neutral-bg border border-border hover:border-info transition-colors">
                <MessageSquare size={24} className="text-info" />
                <span className="text-xs text-text-secondary">Chat</span>
              </button>
              <button className="flex flex-col items-center gap-2 p-4 rounded-lg bg-neutral-light hover:bg-neutral-bg border border-border hover:border-info transition-colors">
                <Camera size={24} className="text-info" />
                <span className="text-xs text-text-secondary">Screenshot</span>
              </button>
              <button className="flex flex-col items-center gap-2 p-4 rounded-lg bg-neutral-light hover:bg-neutral-bg border border-border hover:border-info transition-colors">
                <FileText size={24} className="text-info" />
                <span className="text-xs text-text-secondary">Document</span>
              </button>
            </div>
          </Panel>

          {/* Locator Strategy */}
          <Panel title="Locator Strategy" actions={
            <div className="flex gap-1">
              <Button variant="ghost" size="sm">Auto</Button>
              <Button variant="ghost" size="sm">Manual</Button>
            </div>
          }>
            <div className="space-y-4">
              <div>
                <p className="text-xs text-text-muted mb-1">User Intent</p>
                <p className="text-sm text-text-secondary">"Click the Continue to Payment button"</p>
              </div>

              {/* Primary Strategy */}
              <Card className="bg-success/10 border-success/30">
                <div className="flex items-start gap-2 mb-2">
                  <Target size={16} className="text-success mt-0.5" />
                  <div>
                    <p className="text-xs text-text-muted">Primary Strategy (Confidence: {mockLocatorStrategy.confidence}%)</p>
                    <code className="text-sm text-success font-mono">{mockLocatorStrategy.primary}</code>
                  </div>
                </div>
                <p className="text-xs text-text-secondary mt-2">{mockLocatorStrategy.reasoning}</p>
              </Card>

              {/* Fallback Chain */}
              <Card>
                <div className="flex items-center gap-2 mb-3">
                  <Shield size={16} className="text-info" />
                  <p className="text-xs font-medium text-text-primary">Fallback Chain</p>
                </div>
                <ol className="space-y-2 text-xs">
                  {mockLocatorStrategy.fallbacks.map((fallback, i) => (
                    <li key={i} className="flex items-start gap-2 text-text-secondary">
                      <span className="text-text-muted">{i + 1}.</span>
                      <code className="font-mono">{fallback}</code>
                    </li>
                  ))}
                </ol>
                <div className="mt-3 pt-3 border-t border-border">
                  <p className="text-xs text-warning flex items-center gap-1">
                    <span>⚠️</span> Avoided: {mockLocatorStrategy.avoided[0]}
                  </p>
                </div>
              </Card>

              {/* Historical Stability */}
              <Card>
                <div className="flex items-center gap-2 mb-3">
                  <History size={16} className="text-info" />
                  <p className="text-xs font-medium text-text-primary">Historical Stability</p>
                </div>
                <p className="text-xs text-text-muted mb-2">This element changed 3 times in last 90 days:</p>
                <ul className="space-y-2">
                  {mockLocatorStrategy.history.map((event, i) => (
                    <li key={i} className="flex items-start gap-2 text-xs text-text-secondary">
                      <span className="text-text-muted">{event.date}:</span>
                      <span>{event.change}</span>
                      {event.healed && <CheckCircle size={12} className="text-success ml-auto shrink-0" />}
                    </li>
                  ))}
                </ul>
              </Card>

              <div className="flex gap-2">
                <Button variant="success" size="sm" className="flex-1">Accept Strategy</Button>
                <Button variant="secondary" size="sm">Customize</Button>
              </div>
            </div>
          </Panel>
        </div>
      </div>
    </div>
  );
}

import {
  FileText,
  Ticket,
  TestTube,
  Code,
  AlertTriangle,
  CheckCircle,
  Clock,
} from 'lucide-react';
import { Panel } from '../common/Panel';
import { Card } from '../common/Card';
import { Button } from '../common/Button';
import { Badge } from '../common/Badge';

interface GraphNode {
  id: string;
  type: 'prd' | 'ticket' | 'test' | 'code';
  label: string;
  subLabel?: string;
  status: 'done' | 'in_progress' | 'warning' | 'none';
  children?: GraphNode[];
}

const mockGraph: GraphNode = {
  id: 'prd-3.2',
  type: 'prd',
  label: 'PRD Section 3.2: Checkout',
  subLabel: 'Last Updated: Jan 3, 2026',
  status: 'done',
  children: [
    {
      id: 'jira-4521',
      type: 'ticket',
      label: 'JIRA-4521',
      status: 'done',
      children: [
        { id: 'test-cart', type: 'test', label: 'Test: Cart', status: 'done' },
        { id: 'test-checkout', type: 'test', label: 'Test: Checkout', status: 'done' },
      ],
    },
    {
      id: 'jira-4522',
      type: 'ticket',
      label: 'JIRA-4522',
      status: 'in_progress',
      children: [
        { id: 'test-payment', type: 'test', label: 'Test: Payment', status: 'warning' },
      ],
    },
  ],
};

const NodeIcon = ({ type, status }: { type: string; status: string }) => {
  const statusColor = {
    done: 'text-success',
    in_progress: 'text-info',
    warning: 'text-warning',
    none: 'text-text-muted',
  }[status];

  const icons = {
    prd: FileText,
    ticket: Ticket,
    test: TestTube,
    code: Code,
  };

  const Icon = icons[type as keyof typeof icons] || FileText;
  return <Icon size={16} className={statusColor} />;
};

const StatusIndicator = ({ status }: { status: string }) => {
  if (status === 'done') return <CheckCircle size={14} className="text-success" />;
  if (status === 'in_progress') return <Clock size={14} className="text-info" />;
  if (status === 'warning') return <AlertTriangle size={14} className="text-warning" />;
  return null;
};

function GraphNodeComponent({ node, level = 0 }: { node: GraphNode; level?: number }) {
  return (
    <div className={`${level > 0 ? 'ml-8 mt-2' : ''}`}>
      <div className="flex items-center gap-2">
        {level > 0 && (
          <div className="flex items-center">
            <div className="w-6 h-px bg-border" />
            <div className="w-2 h-2 rounded-full bg-border" />
          </div>
        )}
        <div className={`
          flex items-center gap-2 px-3 py-2 rounded-lg border
          ${node.status === 'warning' ? 'bg-warning/10 border-warning/30' : 'bg-neutral-light border-border'}
        `}>
          <NodeIcon type={node.type} status={node.status} />
          <div>
            <p className="text-sm font-medium text-text-primary">{node.label}</p>
            {node.subLabel && <p className="text-xs text-text-muted">{node.subLabel}</p>}
          </div>
          <StatusIndicator status={node.status} />
          {node.status === 'warning' && (
            <Badge variant="warning">⚠️ None</Badge>
          )}
        </div>
      </div>
      {node.children?.map((child) => (
        <GraphNodeComponent key={child.id} node={child} level={level + 1} />
      ))}
    </div>
  );
}

export function RequirementsGraph() {
  return (
    <div className="space-y-6">
      <Panel title="Requirements Graph" actions={<span className="text-sm text-text-secondary">Feature: User Checkout</span>}>
        {/* Visual Graph */}
        <Card className="mb-6">
          <div className="p-4">
            <GraphNodeComponent node={mockGraph} />

            {/* Code Implementation */}
            <div className="ml-8 mt-4">
              <div className="flex items-center gap-2">
                <div className="w-6 h-px bg-border" />
                <div className="w-2 h-2 rounded-full bg-border" />
              </div>
              <div className="ml-8 mt-2">
                <div className="flex items-center gap-2 px-3 py-2 rounded-lg bg-neutral-light border border-border">
                  <Code size={16} className="text-info" />
                  <div>
                    <p className="text-sm font-medium text-text-primary">💻 Implementation</p>
                  </div>
                </div>
                <div className="ml-6 mt-2 space-y-1">
                  <div className="flex items-center gap-2 text-sm">
                    <CheckCircle size={14} className="text-success" />
                    <span className="text-text-secondary">checkout.ts</span>
                  </div>
                  <div className="flex items-center gap-2 text-sm">
                    <CheckCircle size={14} className="text-success" />
                    <span className="text-text-secondary">cart.ts</span>
                  </div>
                  <div className="flex items-center gap-2 text-sm">
                    <AlertTriangle size={14} className="text-warning" />
                    <span className="text-text-secondary">payment.ts</span>
                    <span className="text-xs text-warning ml-2">← "Modified but no test coverage"</span>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </Card>

        {/* Drift Detection */}
        <Card title="DRIFT DETECTION" icon={<AlertTriangle className="text-warning" size={18} />}>
          <div className="space-y-4">
            <div className="flex items-start gap-3 p-3 bg-warning/10 rounded border border-warning/30">
              <AlertTriangle className="text-warning shrink-0 mt-0.5" size={16} />
              <div className="flex-1">
                <p className="text-sm text-text-primary">
                  <span className="font-medium">payment.ts</span> modified in PR #4530 but has no test coverage
                </p>
                <p className="text-xs text-text-secondary mt-1">
                  → Recommend: Generate test from JIRA-4522 acceptance criteria
                </p>
                <div className="flex gap-2 mt-2">
                  <Button size="sm" variant="primary">Generate Test</Button>
                  <Button size="sm" variant="secondary">Mark as Accepted Risk</Button>
                </div>
              </div>
            </div>

            <div className="flex items-start gap-3 p-3 bg-warning/10 rounded border border-warning/30">
              <AlertTriangle className="text-warning shrink-0 mt-0.5" size={16} />
              <div className="flex-1">
                <p className="text-sm text-text-primary">
                  <span className="font-medium">PRD Section 3.2.4 "Gift card support"</span> has no linked tickets
                </p>
                <p className="text-xs text-text-secondary mt-1">
                  → Recommend: Create implementation task or mark as descoped
                </p>
                <div className="flex gap-2 mt-2">
                  <Button size="sm" variant="primary">Create Ticket</Button>
                  <Button size="sm" variant="secondary">Mark Descoped</Button>
                </div>
              </div>
            </div>
          </div>
        </Card>
      </Panel>

      {/* Coverage Matrix */}
      <Panel title="Coverage Matrix">
        <div className="grid grid-cols-4 gap-4">
          <Card className="text-center">
            <p className="text-3xl font-bold text-success">12</p>
            <p className="text-sm text-text-secondary">Requirements</p>
            <p className="text-xs text-success">100% linked</p>
          </Card>
          <Card className="text-center">
            <p className="text-3xl font-bold text-info">8</p>
            <p className="text-sm text-text-secondary">Tickets</p>
            <p className="text-xs text-info">6 done, 2 in progress</p>
          </Card>
          <Card className="text-center">
            <p className="text-3xl font-bold text-warning">15</p>
            <p className="text-sm text-text-secondary">Tests</p>
            <p className="text-xs text-warning">1 missing coverage</p>
          </Card>
          <Card className="text-center">
            <p className="text-3xl font-bold text-text-primary">24</p>
            <p className="text-sm text-text-secondary">Files</p>
            <p className="text-xs text-text-muted">3 untested</p>
          </Card>
        </div>
      </Panel>
    </div>
  );
}

// NstarX Type Definitions

export type TestStatus = 'pass' | 'fail' | 'warning' | 'pending' | 'blocked' | 'skipped';

export type RiskLevel = 'low' | 'medium' | 'high' | 'critical';

export type FailureCategory = 'product_bug' | 'test_bug' | 'environment' | 'flaky' | 'unknown';

export interface TestStep {
  id: string;
  name: string;
  intent: string;
  status: TestStatus;
  duration?: number;
  assertions?: string[];
}

export interface TestCase {
  id: string;
  name: string;
  intent: string;
  steps: TestStep[];
  linkedTickets?: string[];
  linkedDocs?: string[];
}

export interface ExecutionResult {
  testId: string;
  platform: string;
  status: TestStatus;
  duration: number;
  stepResults: {
    stepId: string;
    status: TestStatus;
    duration: number;
  }[];
}

export interface LocatorStrategy {
  primary: string;
  confidence: number;
  reasoning: string;
  fallbacks: string[];
  avoided: string[];
  history: {
    date: string;
    change: string;
    healed: boolean;
  }[];
}

export interface ForensicsEvidence {
  type: 'network' | 'dom' | 'console' | 'screenshot';
  description: string;
  timestamp: string;
  details: string;
}

export interface FailureDiagnosis {
  testName: string;
  failedAt: string;
  traditionalError: string;
  rootCause: string;
  confidence: number;
  evidenceChain: ForensicsEvidence[];
  recommendations: {
    type: 'quick_fix' | 'prevention' | 'pattern';
    description: string;
  }[];
}

export interface GovernanceAction {
  id: number;
  action: string;
  details: string;
  risk: RiskLevel;
  confidence?: number;
  status: 'pending' | 'approved' | 'rejected';
}

export interface TrustMetric {
  capability: string;
  decisions: number;
  accuracy: number;
  overrides: number;
}

export interface MaintenanceItem {
  id: string;
  priority: RiskLevel;
  task: string;
  effort: string;
  autoFix: boolean;
}

export interface HealthMetric {
  label: string;
  value: string;
  change: string;
  trend: 'up' | 'down' | 'stable';
}

export interface ExploratorySession {
  id: string;
  tester: string;
  duration: number;
  goal: string;
  coverage: number;
  findings: {
    bugs: number;
    validated: number;
    unexplored: string[];
  };
  timeline: {
    time: string;
    action: string;
    result?: string;
    isBug?: boolean;
  }[];
}

export interface AccessibilityIssue {
  id: string;
  severity: 'critical' | 'serious' | 'moderate' | 'minor';
  issue: string;
  element: string;
  userImpact: string;
  affectedUsers: string;
  fix: string;
}

export interface RequirementNode {
  id: string;
  type: 'prd' | 'ticket' | 'test' | 'code';
  label: string;
  status: 'done' | 'in_progress' | 'pending' | 'warning';
  children?: RequirementNode[];
}

export type PanelType =
  | 'intent-canvas'
  | 'execution-console'
  | 'forensics'
  | 'governance'
  | 'requirements'
  | 'explorer'
  | 'maintenance'
  | 'accessibility';

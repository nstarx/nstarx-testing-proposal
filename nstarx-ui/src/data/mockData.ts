import type {
  TestCase,
  ExecutionResult,
  LocatorStrategy,
  FailureDiagnosis,
  GovernanceAction,
  TrustMetric,
  MaintenanceItem,
  HealthMetric,
  ExploratorySession,
  AccessibilityIssue,
} from '../types';

export const mockTestCase: TestCase = {
  id: 'test-001',
  name: 'Returning customer completes checkout with saved card',
  intent: 'Returning customer completes checkout with saved card',
  linkedTickets: ['JIRA-4521'],
  linkedDocs: ['PRD Section 3.2'],
  steps: [
    {
      id: 'step-1',
      name: 'Login',
      intent: 'Sign in as returning customer',
      status: 'pass',
      duration: 1.2,
      assertions: ['Dashboard visible', 'Welcome message'],
    },
    {
      id: 'step-2',
      name: 'Add Item',
      intent: 'Add first available product',
      status: 'pass',
      duration: 0.8,
      assertions: ['Cart updated', 'Price shown'],
    },
    {
      id: 'step-3',
      name: 'Checkout',
      intent: 'Complete purchase with saved payment',
      status: 'pass',
      duration: 2.1,
      assertions: ['Order confirm', 'Email sent'],
    },
  ],
};

export const mockAiSuggestions = [
  'Consider edge case: expired saved card',
  'Similar test "Guest checkout" covers 60% overlap—merge?',
  'Missing: What if item goes out of stock during checkout?',
];

export const mockLocatorStrategy: LocatorStrategy = {
  primary: 'role=button[name="Continue to Payment"]',
  confidence: 98,
  reasoning: 'ARIA role + accessible name is most change-resilient. This pattern survived 23/24 UI refactors in similar apps.',
  fallbacks: [
    'text="Continue to Payment" (visible text match)',
    'data-testid="checkout-continue-btn" (if exists)',
    '.checkout-actions > button:contains("Payment")',
  ],
  avoided: ['#btn-47x-continue (generated ID, high fragility)'],
  history: [
    { date: 'Dec 15', change: 'Button text "Proceed" → "Continue to Payment"', healed: true },
    { date: 'Dec 28', change: 'CSS class renamed', healed: true },
    { date: 'Jan 3', change: 'Button moved to new container', healed: true },
  ],
};

export const mockExecutionResults: ExecutionResult[] = [
  { testId: 'test-001', platform: 'Chrome Desktop', status: 'fail', duration: 5.5, stepResults: [
    { stepId: 'step-1', status: 'pass', duration: 1.2 },
    { stepId: 'step-2', status: 'pass', duration: 0.8 },
    { stepId: 'step-3', status: 'fail', duration: 3.5 },
    { stepId: 'step-4', status: 'blocked', duration: 0 },
  ]},
  { testId: 'test-001', platform: 'Firefox Desktop', status: 'pass', duration: 5.9, stepResults: [
    { stepId: 'step-1', status: 'pass', duration: 1.4 },
    { stepId: 'step-2', status: 'pass', duration: 0.9 },
    { stepId: 'step-3', status: 'pass', duration: 2.1 },
    { stepId: 'step-4', status: 'pass', duration: 1.5 },
  ]},
  { testId: 'test-001', platform: 'Safari Desktop', status: 'pass', duration: 7.3, stepResults: [
    { stepId: 'step-1', status: 'pass', duration: 1.8 },
    { stepId: 'step-2', status: 'warning', duration: 3.2 },
    { stepId: 'step-3', status: 'pass', duration: 2.4 },
    { stepId: 'step-4', status: 'pass', duration: 1.9 },
  ]},
  { testId: 'test-001', platform: 'Mobile iOS', status: 'pass', duration: 8.6, stepResults: [
    { stepId: 'step-1', status: 'pass', duration: 2.1 },
    { stepId: 'step-2', status: 'pass', duration: 1.5 },
    { stepId: 'step-3', status: 'pass', duration: 2.8 },
    { stepId: 'step-4', status: 'pass', duration: 2.2 },
  ]},
  { testId: 'test-001', platform: 'Mobile Android', status: 'pass', duration: 7.8, stepResults: [
    { stepId: 'step-1', status: 'pass', duration: 1.9 },
    { stepId: 'step-2', status: 'pass', duration: 1.3 },
    { stepId: 'step-3', status: 'pass', duration: 2.6 },
    { stepId: 'step-4', status: 'pass', duration: 2.0 },
  ]},
  { testId: 'test-001', platform: 'API Only', status: 'pass', duration: 0.6, stepResults: [
    { stepId: 'step-1', status: 'skipped', duration: 0 },
    { stepId: 'step-2', status: 'pass', duration: 0.2 },
    { stepId: 'step-3', status: 'pass', duration: 0.3 },
    { stepId: 'step-4', status: 'pass', duration: 0.1 },
  ]},
];

export const mockForensicsDiagnosis: FailureDiagnosis = {
  testName: 'Checkout Flow',
  failedAt: '14:23',
  traditionalError: 'Element not found: #checkout-button (timeout: 30000ms)',
  rootCause: 'Cart was empty when checkout was attempted',
  confidence: 94,
  evidenceChain: [
    {
      type: 'network',
      description: 'POST /api/cart/add returned 200 but response.items.length = 0 (unexpected)',
      timestamp: '14:23:13.102',
      details: 'req-47',
    },
    {
      type: 'dom',
      description: 'Cart badge shows "0 items". Expected: "1 item" based on test step 3',
      timestamp: '14:23:14.567',
      details: 'frame-128',
    },
    {
      type: 'console',
      description: '"Product SKU-12345 unavailable" warning',
      timestamp: '14:23:15.234',
      details: '2.1s before failure',
    },
    {
      type: 'screenshot',
      description: 'Checkout button IS present but has disabled state (opacity: 0.5, cursor: not-allowed)',
      timestamp: '14:23:17.890',
      details: 'screenshot-final',
    },
  ],
  recommendations: [
    { type: 'quick_fix', description: 'Seed test database with guaranteed-available product' },
    { type: 'prevention', description: 'Add pre-condition check for product availability' },
    { type: 'pattern', description: '12 similar failures in last 7 days (same root cause)' },
  ],
};

export const mockFailureTriage = {
  total: 47,
  categories: [
    { type: 'product_bug', count: 12, action: 'File bug report' },
    { type: 'test_bug', count: 8, action: 'Fix test code' },
    { type: 'environment', count: 15, action: 'Infrastructure team' },
    { type: 'flaky', count: 9, action: 'Add stability wait' },
    { type: 'unknown', count: 3, action: 'Human review required' },
  ],
};

export const mockGovernanceActions: GovernanceAction[] = [
  { id: 47, action: 'Self-healed locator in checkout test', details: 'button#pay → role=button[name=Pay]', risk: 'low', status: 'pending' },
  { id: 48, action: 'Generated new edge case test', details: '"Checkout with 100+ items"', risk: 'medium', status: 'pending' },
  { id: 49, action: 'Proposed test deletion', details: '"Duplicate of cart-update-test"', risk: 'high', confidence: 78, status: 'pending' },
];

export const mockTrustMetrics: TrustMetric[] = [
  { capability: 'Self-Healing', decisions: 487, accuracy: 99.2, overrides: 4 },
  { capability: 'Failure Triage', decisions: 312, accuracy: 94.5, overrides: 17 },
  { capability: 'Test Generation', decisions: 23, accuracy: 78.3, overrides: 5 },
  { capability: 'Risk Scoring', decisions: 1204, accuracy: 97.1, overrides: 35 },
  { capability: 'Duplicate Detection', decisions: 45, accuracy: 82.2, overrides: 8 },
];

export const mockAutonomousStats = {
  locatorUpdates: 89,
  regressions: 0,
  timeSaved: '12.5 hours',
};

export const mockHealthMetrics: HealthMetric[] = [
  { label: 'STABILITY', value: '94.2%', change: '▲ 2.1%', trend: 'up' },
  { label: 'PERFORMANCE', value: '12.3 min', change: '▲ 15% faster', trend: 'up' },
  { label: 'COVERAGE', value: '78%', change: '▼ 3%', trend: 'down' },
];

export const mockMaintenanceItems: MaintenanceItem[] = [
  { id: 'm1', priority: 'high', task: 'Fix broken login locator', effort: '~5 min', autoFix: true },
  { id: 'm2', priority: 'high', task: 'Update API endpoint (v1→v2)', effort: '~15min', autoFix: false },
  { id: 'm3', priority: 'medium', task: 'Remove 3 duplicate tests', effort: '~10min', autoFix: true },
  { id: 'm4', priority: 'medium', task: 'Update test data (expired SKU)', effort: '~5 min', autoFix: true },
  { id: 'm5', priority: 'low', task: 'Optimize slow selector', effort: '~20min', autoFix: true },
];

export const mockExploratorySession: ExploratorySession = {
  id: 'session-001',
  tester: 'Sarah Chen',
  duration: 47,
  goal: 'Test checkout edge cases',
  coverage: 67,
  findings: {
    bugs: 3,
    validated: 12,
    unexplored: ['Checkout with saved addresses', 'International shipping options', 'Split payment scenarios'],
  },
  timeline: [
    { time: '14:23', action: 'Navigated to /checkout' },
    { time: '14:24', action: 'Added item to cart (SKU: 12345)' },
    { time: '14:25', action: 'Applied coupon "SAVE10"', result: '✓' },
    { time: '14:26', action: 'Changed quantity to 999', result: 'Price shows NaN', isBug: true },
    { time: '14:27', action: 'Attempted checkout with empty email', result: 'Validation worked ✓' },
  ],
};

export const mockSuggestions = [
  'Checkout with 0 qty',
  'Expired promo code',
  'Network disconnect during payment',
  'Browser back during processing',
];

export const mockAccessibilityIssues: AccessibilityIssue[] = [
  {
    id: 'a11y-1',
    severity: 'critical',
    issue: 'Form input missing label',
    element: '<input type="text" id="cc-number">',
    userImpact: 'A screen reader user cannot determine this is the credit card number field. They would hear "edit text" with no context. This blocks completing checkout for ~15% of assistive tech users.',
    affectedUsers: 'Screen reader users: ~2.3% of your traffic\nVoice control users: ~0.8% of your traffic\nEstimated blocked conversions: 47/month',
    fix: '<label for="cc-number">Credit Card Number</label>\n<input type="text" id="cc-number" autocomplete="cc-number">',
  },
  {
    id: 'a11y-2',
    severity: 'critical',
    issue: 'Button has no accessible name',
    element: '<button><svg class="icon-search"></svg></button>',
    userImpact: 'Screen reader announces "button" with no indication of purpose.',
    affectedUsers: 'Screen reader users: ~2.3%',
    fix: '<button aria-label="Search"><svg class="icon-search"></svg></button>',
  },
];

export const mockA11ySummary = {
  critical: 2,
  serious: 5,
  moderate: 8,
  minor: 12,
};

export const mockRiskAnalysis = {
  filesChanged: 12,
  componentsAffected: ['checkout', 'cart', 'payments'],
  riskMap: [
    { component: 'checkout/', percentage: 78 },
    { component: 'cart/', percentage: 45 },
    { component: 'payments/', percentage: 92 },
    { component: 'auth/', percentage: 12 },
  ],
  fullSuite: { tests: 2400, time: '~45 min', coverage: 100 },
  recommended: { tests: 186, time: '~8 min', coverage: 97 },
  selectedTests: [
    { name: 'Checkout with multiple items', risk: 95, lastFail: 'Yesterday', reason: 'Direct' },
    { name: 'Payment validation edge cases', risk: 92, lastFail: '2 days', reason: 'Direct' },
    { name: 'Cart total calculation', risk: 89, lastFail: '1 week', reason: 'Dep' },
    { name: 'Guest checkout flow', risk: 85, lastFail: '2 weeks', reason: 'Similar' },
    { name: 'Coupon application', risk: 78, lastFail: '3 days', reason: 'Dep' },
  ],
  reasons: {
    direct: 68,
    dependencies: 45,
    similar: 73,
    excluded: 2214,
  },
};

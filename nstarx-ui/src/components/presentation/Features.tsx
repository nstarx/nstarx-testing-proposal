import {
  Crosshair,
  Play,
  Search,
  Shield,
  GitBranch,
  Compass,
  Wrench,
  Accessibility,
  ArrowRight,
} from 'lucide-react';

type ColorType = 'info' | 'success' | 'warning' | 'error';

interface Feature {
  icon: typeof Crosshair;
  title: string;
  description: string;
  highlights: string[];
  color: ColorType;
}

const features: Feature[] = [
  {
    icon: Crosshair,
    title: 'Intent Canvas',
    description: 'Design tests using natural language, screenshots, or imported specs. No selectors required.',
    highlights: ['Natural language test design', 'Screenshot annotation', 'Semantic locator compiler'],
    color: 'info',
  },
  {
    icon: Play,
    title: 'Execution Console',
    description: 'Run tests across web, mobile, and API from a single unified interface.',
    highlights: ['Cross-platform matrix', 'Risk-based test selection', 'Real-time anomaly detection'],
    color: 'success',
  },
  {
    icon: Search,
    title: 'AI Forensics',
    description: 'Get root cause analysis with evidence chains, not cryptic error messages.',
    highlights: ['Evidence correlation', 'Confidence scoring', 'Auto-generated bug reports'],
    color: 'warning',
  },
  {
    icon: Shield,
    title: 'Governance Dashboard',
    description: 'Stay in control with approval workflows and trust calibration for AI decisions.',
    highlights: ['Audit trails', 'Configurable policies', 'Accuracy metrics'],
    color: 'error',
  },
  {
    icon: GitBranch,
    title: 'Requirements Graph',
    description: 'Live visualization connecting specs to code with automatic drift detection.',
    highlights: ['Real-time traceability', 'Coverage mapping', 'Gap identification'],
    color: 'info',
  },
  {
    icon: Compass,
    title: 'Explorer Co-Pilot',
    description: 'AI assistant that watches your exploratory sessions and suggests what to test next.',
    highlights: ['Real-time suggestions', 'Session recording', 'Knowledge transfer'],
    color: 'success',
  },
  {
    icon: Wrench,
    title: 'Maintenance Center',
    description: 'Proactive alerts predict test degradation before it impacts your pipeline.',
    highlights: ['Health monitoring', 'Auto-fix queue', 'Trend analysis'],
    color: 'warning',
  },
  {
    icon: Accessibility,
    title: 'Accessibility Intel',
    description: 'WCAG compliance with human-readable impact analysis, not just violation lists.',
    highlights: ['User impact scoring', 'Keyboard flow visualization', 'Screen reader simulation'],
    color: 'error',
  },
];

const iconBgStyles: Record<ColorType, string> = {
  info: 'bg-info/20',
  success: 'bg-success/20',
  warning: 'bg-warning/20',
  error: 'bg-error/20',
};

const textColorStyles: Record<ColorType, string> = {
  info: 'text-info',
  success: 'text-success',
  warning: 'text-warning',
  error: 'text-error',
};

export function Features() {
  return (
    <section id="features" className="py-24 bg-neutral-bg">
      <div className="max-w-6xl mx-auto px-6">
        <div className="text-center mb-16">
          <h2 className="text-4xl font-bold text-text-primary mb-4">
            8 Powerful Modules
          </h2>
          <p className="text-xl text-text-secondary max-w-2xl mx-auto">
            Each panel addresses a specific gap in today's testing tools,
            powered by AI that explains its reasoning.
          </p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
          {features.map(({ icon: Icon, title, description, highlights, color }) => (
            <div
              key={title}
              className="group p-6 bg-neutral-dark rounded-xl border border-border hover:border-info/50 transition-all hover:-translate-y-1"
            >
              <div className={`w-12 h-12 rounded-lg ${iconBgStyles[color]} flex items-center justify-center mb-4`}>
                <Icon size={24} className={textColorStyles[color]} />
              </div>
              <h3 className="text-lg font-semibold text-text-primary mb-2">{title}</h3>
              <p className="text-sm text-text-secondary mb-4">{description}</p>
              <ul className="space-y-1">
                {highlights.map((highlight) => (
                  <li key={highlight} className="flex items-center gap-2 text-xs text-text-muted">
                    <ArrowRight size={12} className={textColorStyles[color]} />
                    {highlight}
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

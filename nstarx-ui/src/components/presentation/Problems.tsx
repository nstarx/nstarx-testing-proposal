import { X, Check, ArrowRight } from 'lucide-react';

const problems = [
  {
    problem: 'Locator fragility causes 15-25% test failures per release',
    solution: 'Transparent Intent Canvas with explainable self-healing',
  },
  {
    problem: '40-60% of automation effort goes to maintenance',
    solution: 'Unified Maintenance Command Center with auto-fixes',
  },
  {
    problem: 'Non-technical team members excluded from test creation',
    solution: 'Natural Language + Visual Test Design interface',
  },
  {
    problem: 'Failure diagnosis requires hours of manual investigation',
    solution: 'AI Forensics Panel with evidence chains',
  },
  {
    problem: '67% of teams distrust AI decisions without review',
    solution: 'Human-in-Loop Governance Dashboard',
  },
  {
    problem: 'Spec ⇄ Test drift causes coverage gaps',
    solution: 'Living Requirements Graph with drift detection',
  },
];

export function Problems() {
  return (
    <section className="py-24 bg-neutral-dark">
      <div className="max-w-6xl mx-auto px-6">
        <div className="text-center mb-16">
          <h2 className="text-4xl font-bold text-text-primary mb-4">
            The Testing Problem
          </h2>
          <p className="text-xl text-text-secondary max-w-2xl mx-auto">
            Current tools weren't built for the AI era. We're solving the gaps they left behind.
          </p>
        </div>

        <div className="space-y-4">
          {problems.map(({ problem, solution }, index) => (
            <div
              key={index}
              className="group grid md:grid-cols-2 gap-4 p-6 bg-neutral-bg rounded-xl border border-border hover:border-info/50 transition-all"
            >
              {/* Problem */}
              <div className="flex items-start gap-4">
                <div className="shrink-0 w-10 h-10 rounded-full bg-error/20 flex items-center justify-center">
                  <X size={20} className="text-error" />
                </div>
                <div>
                  <p className="text-xs text-error font-medium uppercase tracking-wide mb-1">The Problem</p>
                  <p className="text-text-secondary">{problem}</p>
                </div>
              </div>

              {/* Arrow */}
              <div className="hidden md:flex absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2">
                <ArrowRight size={24} className="text-text-muted group-hover:text-info transition-colors" />
              </div>

              {/* Solution */}
              <div className="flex items-start gap-4">
                <div className="shrink-0 w-10 h-10 rounded-full bg-success/20 flex items-center justify-center">
                  <Check size={20} className="text-success" />
                </div>
                <div>
                  <p className="text-xs text-success font-medium uppercase tracking-wide mb-1">NstarX Solution</p>
                  <p className="text-text-primary font-medium">{solution}</p>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

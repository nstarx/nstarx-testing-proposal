import { Check, X, Minus } from 'lucide-react';

const features = [
  { feature: 'Natural Language Test Design', nstarx: true, selenium: false, playwright: false, cypress: false },
  { feature: 'Visual/Screenshot Test Creation', nstarx: true, selenium: false, playwright: false, cypress: false },
  { feature: 'Explainable Self-Healing', nstarx: true, selenium: false, playwright: false, cypress: false },
  { feature: 'AI Root Cause Analysis', nstarx: true, selenium: false, playwright: false, cypress: false },
  { feature: 'Human-in-Loop Governance', nstarx: true, selenium: false, playwright: false, cypress: false },
  { feature: 'Living Requirements Graph', nstarx: true, selenium: false, playwright: false, cypress: false },
  { feature: 'Exploratory Testing AI Co-Pilot', nstarx: true, selenium: false, playwright: false, cypress: false },
  { feature: 'Proactive Maintenance Alerts', nstarx: true, selenium: false, playwright: false, cypress: false },
  { feature: 'Cross-Platform Unified View', nstarx: true, selenium: false, playwright: true, cypress: false },
  { feature: 'Rich Trace Recording', nstarx: true, selenium: false, playwright: true, cypress: true },
  { feature: 'Accessibility Testing', nstarx: true, selenium: 'partial', playwright: 'partial', cypress: 'partial' },
  { feature: 'Risk-Based Test Selection', nstarx: true, selenium: false, playwright: false, cypress: false },
];

const Cell = ({ value }: { value: boolean | string }) => {
  if (value === true) {
    return (
      <div className="flex justify-center">
        <div className="w-6 h-6 rounded-full bg-success/20 flex items-center justify-center">
          <Check size={14} className="text-success" />
        </div>
      </div>
    );
  }
  if (value === false) {
    return (
      <div className="flex justify-center">
        <div className="w-6 h-6 rounded-full bg-error/20 flex items-center justify-center">
          <X size={14} className="text-error" />
        </div>
      </div>
    );
  }
  return (
    <div className="flex justify-center">
      <div className="w-6 h-6 rounded-full bg-warning/20 flex items-center justify-center">
        <Minus size={14} className="text-warning" />
      </div>
    </div>
  );
};

export function Comparison() {
  return (
    <section className="py-24 bg-neutral-bg">
      <div className="max-w-5xl mx-auto px-6">
        <div className="text-center mb-12">
          <h2 className="text-4xl font-bold text-text-primary mb-4">
            How We Compare
          </h2>
          <p className="text-xl text-text-secondary max-w-2xl mx-auto">
            NstarX isn't just another test framework. It's a new category of AI-native testing.
          </p>
        </div>

        <div className="overflow-x-auto">
          <table className="w-full">
            <thead>
              <tr className="border-b border-border">
                <th className="text-left py-4 px-4 text-text-secondary font-medium">Feature</th>
                <th className="text-center py-4 px-4">
                  <div className="flex flex-col items-center gap-1">
                    <span className="text-info font-bold">NstarX</span>
                    <span className="text-xs text-text-muted">AI-Native</span>
                  </div>
                </th>
                <th className="text-center py-4 px-4">
                  <div className="flex flex-col items-center gap-1">
                    <span className="text-text-secondary font-medium">Selenium</span>
                    <span className="text-xs text-text-muted">Traditional</span>
                  </div>
                </th>
                <th className="text-center py-4 px-4">
                  <div className="flex flex-col items-center gap-1">
                    <span className="text-text-secondary font-medium">Playwright</span>
                    <span className="text-xs text-text-muted">Modern</span>
                  </div>
                </th>
                <th className="text-center py-4 px-4">
                  <div className="flex flex-col items-center gap-1">
                    <span className="text-text-secondary font-medium">Cypress</span>
                    <span className="text-xs text-text-muted">Developer</span>
                  </div>
                </th>
              </tr>
            </thead>
            <tbody>
              {features.map(({ feature, nstarx, selenium, playwright, cypress }, index) => (
                <tr
                  key={feature}
                  className={`border-b border-border ${index % 2 === 0 ? 'bg-neutral-dark/50' : ''}`}
                >
                  <td className="py-3 px-4 text-text-primary text-sm">{feature}</td>
                  <td className="py-3 px-4 bg-info/5">
                    <Cell value={nstarx} />
                  </td>
                  <td className="py-3 px-4">
                    <Cell value={selenium} />
                  </td>
                  <td className="py-3 px-4">
                    <Cell value={playwright} />
                  </td>
                  <td className="py-3 px-4">
                    <Cell value={cypress} />
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        <div className="flex justify-center gap-8 mt-8 text-sm">
          <div className="flex items-center gap-2">
            <div className="w-4 h-4 rounded-full bg-success/20 flex items-center justify-center">
              <Check size={10} className="text-success" />
            </div>
            <span className="text-text-muted">Full Support</span>
          </div>
          <div className="flex items-center gap-2">
            <div className="w-4 h-4 rounded-full bg-warning/20 flex items-center justify-center">
              <Minus size={10} className="text-warning" />
            </div>
            <span className="text-text-muted">Partial/Plugin</span>
          </div>
          <div className="flex items-center gap-2">
            <div className="w-4 h-4 rounded-full bg-error/20 flex items-center justify-center">
              <X size={10} className="text-error" />
            </div>
            <span className="text-text-muted">Not Available</span>
          </div>
        </div>
      </div>
    </section>
  );
}

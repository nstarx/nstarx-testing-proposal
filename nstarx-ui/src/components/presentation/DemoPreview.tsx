import { useState } from 'react';
import {
  Crosshair,
  Play,
  Search,
  Shield,
  Monitor,
  ArrowRight,
} from 'lucide-react';

const panels = [
  {
    id: 'intent-canvas',
    icon: Crosshair,
    label: 'Intent Canvas',
    preview: `
┌─────────────────────────────────────────────────────────────────┐
│ Intent Canvas                                    [NL] [Visual]  │
├─────────────────────────────────────────────────────────────────┤
│                                                                 │
│  🎯 Test Intent: "Returning customer completes checkout"        │
│     ↳ Linked to: JIRA-4521, PRD Section 3.2                     │
│                                                                 │
│  ┌──────────┐      ┌──────────┐      ┌──────────┐              │
│  │ 📧 Login  │──────│ 🛒 Cart   │──────│ 💳 Pay    │              │
│  │          │      │          │      │          │              │
│  │ "Sign in │      │ "Add     │      │ "Complete│              │
│  │  as user"│      │  product"│      │  payment"│              │
│  └──────────┘      └──────────┘      └──────────┘              │
│                                                                 │
│  💡 AI: Consider edge case: expired saved card                  │
│                                                                 │
└─────────────────────────────────────────────────────────────────┘`,
  },
  {
    id: 'execution',
    icon: Play,
    label: 'Execution Console',
    preview: `
┌─────────────────────────────────────────────────────────────────┐
│ Execution Console                          [Run] [Schedule]     │
├─────────────────────────────────────────────────────────────────┤
│                    EXECUTION MATRIX                             │
│───────────┬─────────┬─────────┬─────────┬─────────┬────────────│
│           │ Chrome  │ Firefox │ Safari  │ iOS     │ Android    │
│───────────┼─────────┼─────────┼─────────┼─────────┼────────────│
│ Step 1    │   ✅    │   ✅    │   ✅    │   ✅    │   ✅       │
│ Navigate  │  1.2s   │  1.4s   │  1.8s   │  2.1s   │  1.9s      │
│───────────┼─────────┼─────────┼─────────┼─────────┼────────────│
│ Step 2    │   ✅    │   ✅    │   🟡    │   ✅    │   ✅       │
│ Fill Form │  0.8s   │  0.9s   │  3.2s   │  1.5s   │  1.3s      │
│───────────┼─────────┼─────────┼─────────┼─────────┼────────────│
│ Step 3    │   🔴    │   ✅    │   ✅    │   ✅    │   ✅       │
│ Submit    │  FAIL   │  2.1s   │  2.4s   │  2.8s   │  2.6s      │
│                                                                 │
│ ⚠️ Cross-Platform Anomaly: Safari 3x slower on Step 2          │
└─────────────────────────────────────────────────────────────────┘`,
  },
  {
    id: 'forensics',
    icon: Search,
    label: 'AI Forensics',
    preview: `
┌─────────────────────────────────────────────────────────────────┐
│ Forensics Panel                     Test: "Checkout" │ Failed  │
├─────────────────────────────────────────────────────────────────┤
│                                                                 │
│ Traditional: ✗ Element not found: #checkout-button              │
│                                                                 │
│ ┌───────────────────────────────────────────────────────────┐  │
│ │ 🎯 ROOT CAUSE: Cart was empty when checkout attempted     │  │
│ │                                                           │  │
│ │ Evidence Chain:                                           │  │
│ │ 1. Network: POST /api/cart/add returned items.length = 0  │  │
│ │ 2. DOM: Cart badge shows "0 items"                        │  │
│ │ 3. Console: "Product SKU-12345 unavailable" warning       │  │
│ │ 4. Screenshot: Button disabled (opacity: 0.5)             │  │
│ │                                                           │  │
│ │ Conclusion: Test data product went out of stock           │  │
│ │ Confidence: 94%                                           │  │
│ └───────────────────────────────────────────────────────────┘  │
│                                                                 │
│ ⚡ Quick Fix: Seed database with guaranteed-available product   │
└─────────────────────────────────────────────────────────────────┘`,
  },
  {
    id: 'governance',
    icon: Shield,
    label: 'Governance',
    preview: `
┌─────────────────────────────────────────────────────────────────┐
│ Governance Dashboard                         Trust Score: 94%   │
├─────────────────────────────────────────────────────────────────┤
│                                                                 │
│ AI ACTIONS PENDING REVIEW                         23 pending    │
│ ┌───────────────────────────────────────────────────────────┐  │
│ │ #47 │ Self-healed locator         │ 🟢 Low  │ [Approve]   │  │
│ │ #48 │ Generated edge case test    │ 🟡 Med  │ [Approve]   │  │
│ │ #49 │ Proposed test deletion      │ 🔴 High │ [Review]    │  │
│ └───────────────────────────────────────────────────────────┘  │
│                                                                 │
│ AUTONOMOUS ACTIONS                             156 this week    │
│ ┌───────────────────────────────────────────────────────────┐  │
│ │ ✅ 89 locator updates applied automatically               │  │
│ │ ✅ 0 regressions detected                                 │  │
│ │ ⏱️ Estimated time saved: 12.5 hours                       │  │
│ └───────────────────────────────────────────────────────────┘  │
│                                                                 │
└─────────────────────────────────────────────────────────────────┘`,
  },
];

interface DemoPreviewProps {
  onLaunchDemo: () => void;
}

export function DemoPreview({ onLaunchDemo }: DemoPreviewProps) {
  const [activePanel, setActivePanel] = useState(panels[0].id);
  const currentPanel = panels.find((p) => p.id === activePanel) || panels[0];

  return (
    <section className="py-24 bg-neutral-dark">
      <div className="max-w-6xl mx-auto px-6">
        <div className="text-center mb-12">
          <h2 className="text-4xl font-bold text-text-primary mb-4">
            See It In Action
          </h2>
          <p className="text-xl text-text-secondary max-w-2xl mx-auto">
            Preview our innovative interface panels. Each one solves a real problem
            that existing tools ignore.
          </p>
        </div>

        {/* Panel selector */}
        <div className="flex flex-wrap justify-center gap-2 mb-8">
          {panels.map(({ id, icon: Icon, label }) => (
            <button
              key={id}
              onClick={() => setActivePanel(id)}
              className={`flex items-center gap-2 px-4 py-2 rounded-lg font-medium transition-all ${
                activePanel === id
                  ? 'bg-info text-white'
                  : 'bg-neutral-bg text-text-secondary hover:text-text-primary border border-border'
              }`}
            >
              <Icon size={18} />
              {label}
            </button>
          ))}
        </div>

        {/* Preview window */}
        <div className="relative">
          <div className="bg-neutral-bg rounded-xl border border-border overflow-hidden shadow-2xl">
            {/* Window chrome */}
            <div className="flex items-center gap-2 px-4 py-3 bg-neutral-light border-b border-border">
              <div className="flex gap-1.5">
                <div className="w-3 h-3 rounded-full bg-error" />
                <div className="w-3 h-3 rounded-full bg-warning" />
                <div className="w-3 h-3 rounded-full bg-success" />
              </div>
              <div className="flex-1 flex justify-center">
                <div className="flex items-center gap-2 px-4 py-1 bg-neutral-dark rounded text-sm text-text-muted">
                  <Monitor size={14} />
                  NstarX Platform — {currentPanel.label}
                </div>
              </div>
            </div>

            {/* Preview content */}
            <div className="p-6 bg-neutral-dark min-h-[400px]">
              <pre className="text-sm text-text-secondary font-mono whitespace-pre overflow-x-auto">
                {currentPanel.preview}
              </pre>
            </div>
          </div>

          {/* Glow effect */}
          <div className="absolute -inset-1 bg-gradient-to-r from-info/20 via-success/20 to-info/20 rounded-xl blur-xl -z-10" />
        </div>

        {/* CTA */}
        <div className="text-center mt-12">
          <button
            onClick={onLaunchDemo}
            className="group inline-flex items-center gap-3 px-8 py-4 bg-info hover:bg-blue-600 text-white font-semibold rounded-xl transition-all shadow-lg shadow-info/25"
          >
            Try the Full Interactive Demo
            <ArrowRight size={20} className="group-hover:translate-x-1 transition-transform" />
          </button>
        </div>
      </div>
    </section>
  );
}

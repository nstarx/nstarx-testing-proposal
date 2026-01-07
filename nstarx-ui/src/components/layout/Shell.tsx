import { useState } from 'react';
import { Sidebar } from './Sidebar';
import { Header } from './Header';
import type { PanelType } from '../../types';

// Panel imports
import { IntentCanvas } from '../panels/IntentCanvas';
import { ExecutionConsole } from '../panels/ExecutionConsole';
import { ForensicsPanel } from '../panels/ForensicsPanel';
import { GovernanceDashboard } from '../panels/GovernanceDashboard';
import { RequirementsGraph } from '../panels/RequirementsGraph';
import { ExplorerCoPilot } from '../panels/ExplorerCoPilot';
import { MaintenanceCenter } from '../panels/MaintenanceCenter';
import { AccessibilityPanel } from '../panels/AccessibilityPanel';

const panelConfig: Record<PanelType, { title: string; subtitle?: string }> = {
  'intent-canvas': { title: 'Intent Canvas', subtitle: 'Design tests with natural language' },
  'execution-console': { title: 'Execution Console', subtitle: 'Cross-platform test execution' },
  'forensics': { title: 'AI Forensics Panel', subtitle: 'Evidence-based failure analysis' },
  'governance': { title: 'Governance Dashboard', subtitle: 'Human-in-loop AI oversight' },
  'requirements': { title: 'Living Requirements Graph', subtitle: 'Spec ⇄ Test traceability' },
  'explorer': { title: 'Exploratory Co-Pilot', subtitle: 'AI-assisted manual testing' },
  'maintenance': { title: 'Maintenance Command Center', subtitle: 'Proactive health monitoring' },
  'accessibility': { title: 'Accessibility Intelligence', subtitle: 'WCAG compliance analysis' },
};

const panels: Record<PanelType, React.FC> = {
  'intent-canvas': IntentCanvas,
  'execution-console': ExecutionConsole,
  'forensics': ForensicsPanel,
  'governance': GovernanceDashboard,
  'requirements': RequirementsGraph,
  'explorer': ExplorerCoPilot,
  'maintenance': MaintenanceCenter,
  'accessibility': AccessibilityPanel,
};

export function Shell() {
  const [activePanel, setActivePanel] = useState<PanelType>('intent-canvas');

  const { title, subtitle } = panelConfig[activePanel];
  const PanelComponent = panels[activePanel];

  return (
    <div className="flex h-screen bg-neutral-dark">
      <Sidebar activePanel={activePanel} onPanelChange={setActivePanel} />
      <div className="flex-1 flex flex-col overflow-hidden">
        <Header title={title} subtitle={subtitle} />
        <main className="flex-1 overflow-auto p-6">
          <PanelComponent />
        </main>
      </div>
    </div>
  );
}

import {
  Crosshair,
  Play,
  Search,
  Shield,
  GitBranch,
  Compass,
  Wrench,
  Accessibility,
  Settings,
  HelpCircle,
} from 'lucide-react';
import type { PanelType } from '../../types';

interface SidebarProps {
  activePanel: PanelType;
  onPanelChange: (panel: PanelType) => void;
}

const navItems: { id: PanelType; icon: typeof Crosshair; label: string }[] = [
  { id: 'intent-canvas', icon: Crosshair, label: 'Intent Canvas' },
  { id: 'execution-console', icon: Play, label: 'Execution Console' },
  { id: 'forensics', icon: Search, label: 'AI Forensics' },
  { id: 'governance', icon: Shield, label: 'Governance' },
  { id: 'requirements', icon: GitBranch, label: 'Requirements' },
  { id: 'explorer', icon: Compass, label: 'Explorer Co-Pilot' },
  { id: 'maintenance', icon: Wrench, label: 'Maintenance' },
  { id: 'accessibility', icon: Accessibility, label: 'Accessibility' },
];

export function Sidebar({ activePanel, onPanelChange }: SidebarProps) {
  return (
    <aside className="w-64 bg-neutral-bg border-r border-border flex flex-col">
      {/* Logo */}
      <div className="p-4 border-b border-border">
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 bg-info rounded-lg flex items-center justify-center">
            <span className="text-white font-bold text-lg">N</span>
          </div>
          <div>
            <h1 className="text-lg font-bold text-text-primary">NstarX</h1>
            <p className="text-xs text-text-secondary">AI-Native Testing</p>
          </div>
        </div>
      </div>

      {/* Navigation */}
      <nav className="flex-1 p-3 space-y-1 overflow-y-auto">
        {navItems.map(({ id, icon: Icon, label }) => (
          <button
            key={id}
            onClick={() => onPanelChange(id)}
            className={`
              w-full flex items-center gap-3 px-4 py-3 rounded-lg transition-colors
              ${
                activePanel === id
                  ? 'text-text-primary bg-neutral-light border-l-2 border-info'
                  : 'text-text-secondary hover:text-text-primary hover:bg-neutral-light'
              }
            `}
          >
            <Icon size={20} />
            <span className="text-sm font-medium">{label}</span>
          </button>
        ))}
      </nav>

      {/* Bottom actions */}
      <div className="p-3 border-t border-border space-y-1">
        <button className="w-full flex items-center gap-3 px-4 py-3 rounded-lg text-text-secondary hover:text-text-primary hover:bg-neutral-light transition-colors">
          <Settings size={20} />
          <span className="text-sm font-medium">Settings</span>
        </button>
        <button className="w-full flex items-center gap-3 px-4 py-3 rounded-lg text-text-secondary hover:text-text-primary hover:bg-neutral-light transition-colors">
          <HelpCircle size={20} />
          <span className="text-sm font-medium">Help</span>
        </button>
      </div>
    </aside>
  );
}

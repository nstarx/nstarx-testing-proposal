import { Bell, Search, User, Zap } from 'lucide-react';

interface HeaderProps {
  title: string;
  subtitle?: string;
}

export function Header({ title, subtitle }: HeaderProps) {
  return (
    <header className="h-16 bg-neutral-bg border-b border-border flex items-center justify-between px-6">
      <div className="flex items-center gap-4">
        <div>
          <h1 className="text-xl font-semibold text-text-primary">{title}</h1>
          {subtitle && <p className="text-sm text-text-secondary">{subtitle}</p>}
        </div>
      </div>

      <div className="flex items-center gap-4">
        {/* AI Status Indicator */}
        <div className="flex items-center gap-2 px-3 py-1.5 bg-success/10 rounded-full border border-success/30">
          <Zap size={14} className="text-success" />
          <span className="text-sm text-success font-medium">AI Active</span>
        </div>

        {/* Search */}
        <div className="relative">
          <Search size={16} className="absolute left-3 top-1/2 -translate-y-1/2 text-text-muted" />
          <input
            type="text"
            placeholder="Search tests, failures..."
            className="w-64 pl-9 pr-4 py-2 bg-neutral-light rounded-lg text-sm text-text-primary placeholder:text-text-muted border border-border focus:border-info focus:outline-none"
          />
        </div>

        {/* Notifications */}
        <button className="relative p-2 text-text-secondary hover:text-text-primary hover:bg-neutral-light rounded-lg transition-colors">
          <Bell size={20} />
          <span className="absolute top-1 right-1 w-2 h-2 bg-error rounded-full" />
        </button>

        {/* User */}
        <button className="flex items-center gap-2 p-2 text-text-secondary hover:text-text-primary hover:bg-neutral-light rounded-lg transition-colors">
          <div className="w-8 h-8 bg-info rounded-full flex items-center justify-center">
            <User size={16} className="text-white" />
          </div>
        </button>
      </div>
    </header>
  );
}

import { ArrowRight, Play, Sparkles, Zap, Shield, Brain } from 'lucide-react';

interface HeroProps {
  onLaunchDemo: () => void;
}

export function Hero({ onLaunchDemo }: HeroProps) {
  return (
    <section className="relative min-h-screen flex items-center justify-center overflow-hidden">
      {/* Animated background */}
      <div className="absolute inset-0 bg-gradient-to-br from-neutral-dark via-neutral-bg to-neutral-dark">
        <div className="absolute inset-0 opacity-30">
          <div className="absolute top-1/4 left-1/4 w-96 h-96 bg-info/20 rounded-full blur-3xl animate-pulse" />
          <div className="absolute bottom-1/4 right-1/4 w-96 h-96 bg-success/20 rounded-full blur-3xl animate-pulse delay-1000" />
          <div className="absolute top-1/2 left-1/2 w-64 h-64 bg-warning/20 rounded-full blur-3xl animate-pulse delay-500" />
        </div>
        {/* Grid pattern */}
        <div
          className="absolute inset-0 opacity-5"
          style={{
            backgroundImage: `linear-gradient(rgba(255,255,255,0.1) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,0.1) 1px, transparent 1px)`,
            backgroundSize: '50px 50px'
          }}
        />
      </div>

      <div className="relative z-10 max-w-6xl mx-auto px-6 text-center">
        {/* Badge */}
        <div className="inline-flex items-center gap-2 px-4 py-2 bg-info/10 border border-info/30 rounded-full mb-8">
          <Sparkles size={16} className="text-info" />
          <span className="text-sm text-info font-medium">AI-Native Testing Platform</span>
        </div>

        {/* Main headline */}
        <h1 className="text-5xl md:text-7xl font-bold text-text-primary mb-6 leading-tight">
          Test Smarter,
          <br />
          <span className="bg-gradient-to-r from-info via-success to-info bg-clip-text text-transparent">
            Not Harder
          </span>
        </h1>

        {/* Subheadline */}
        <p className="text-xl md:text-2xl text-text-secondary max-w-3xl mx-auto mb-12 leading-relaxed">
          NstarX transforms web testing with AI that understands intent,
          heals broken tests automatically, and explains failures in plain English.
        </p>

        {/* CTA Buttons */}
        <div className="flex flex-col sm:flex-row items-center justify-center gap-4 mb-16">
          <button
            onClick={onLaunchDemo}
            className="group flex items-center gap-3 px-8 py-4 bg-info hover:bg-blue-600 text-white font-semibold rounded-xl transition-all shadow-lg shadow-info/25 hover:shadow-xl hover:shadow-info/30"
          >
            <Play size={20} />
            Launch Interactive Demo
            <ArrowRight size={20} className="group-hover:translate-x-1 transition-transform" />
          </button>
          <a
            href="#features"
            className="flex items-center gap-2 px-8 py-4 bg-neutral-light hover:bg-neutral-bg text-text-primary font-semibold rounded-xl border border-border transition-all"
          >
            Explore Features
          </a>
        </div>

        {/* Stats */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-6 max-w-4xl mx-auto">
          {[
            { icon: Zap, value: '85%', label: 'Less Maintenance', color: 'text-success' },
            { icon: Brain, value: '99%', label: 'Self-Healing Rate', color: 'text-info' },
            { icon: Shield, value: '10x', label: 'Faster Debugging', color: 'text-warning' },
            { icon: Sparkles, value: '0', label: 'Code Required', color: 'text-error' },
          ].map(({ icon: Icon, value, label, color }) => (
            <div key={label} className="p-4 bg-neutral-bg/50 backdrop-blur rounded-xl border border-border">
              <Icon size={24} className={`${color} mx-auto mb-2`} />
              <p className={`text-3xl font-bold ${color}`}>{value}</p>
              <p className="text-sm text-text-muted">{label}</p>
            </div>
          ))}
        </div>
      </div>

      {/* Scroll indicator */}
      <div className="absolute bottom-8 left-1/2 -translate-x-1/2 animate-bounce">
        <div className="w-6 h-10 border-2 border-text-muted rounded-full flex items-start justify-center p-2">
          <div className="w-1.5 h-3 bg-text-muted rounded-full animate-pulse" />
        </div>
      </div>
    </section>
  );
}

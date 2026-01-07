import { Hero } from './Hero';
import { Problems } from './Problems';
import { Features } from './Features';
import { DemoPreview } from './DemoPreview';
import { Comparison } from './Comparison';
import { Footer } from './Footer';

interface PresentationPageProps {
  onLaunchDemo: () => void;
}

export function PresentationPage({ onLaunchDemo }: PresentationPageProps) {
  return (
    <div className="min-h-screen bg-neutral-dark">
      {/* Navigation */}
      <nav className="fixed top-0 left-0 right-0 z-50 bg-neutral-dark/80 backdrop-blur-lg border-b border-border">
        <div className="max-w-6xl mx-auto px-6 h-16 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="w-8 h-8 bg-info rounded-lg flex items-center justify-center">
              <span className="text-white font-bold">N</span>
            </div>
            <span className="font-bold text-text-primary">NstarX</span>
          </div>
          <div className="hidden md:flex items-center gap-8">
            <a href="#features" className="text-sm text-text-secondary hover:text-text-primary transition-colors">
              Features
            </a>
            <a href="#demo" className="text-sm text-text-secondary hover:text-text-primary transition-colors">
              Demo
            </a>
            <a href="#compare" className="text-sm text-text-secondary hover:text-text-primary transition-colors">
              Compare
            </a>
          </div>
          <button
            onClick={onLaunchDemo}
            className="px-4 py-2 bg-info hover:bg-blue-600 text-white text-sm font-medium rounded-lg transition-colors"
          >
            Launch Demo
          </button>
        </div>
      </nav>

      {/* Main Content */}
      <Hero onLaunchDemo={onLaunchDemo} />
      <Problems />
      <div id="features">
        <Features />
      </div>
      <div id="demo">
        <DemoPreview onLaunchDemo={onLaunchDemo} />
      </div>
      <div id="compare">
        <Comparison />
      </div>
      <Footer onLaunchDemo={onLaunchDemo} />
    </div>
  );
}

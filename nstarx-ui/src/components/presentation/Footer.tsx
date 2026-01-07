import { Github, Twitter, Linkedin, Mail } from 'lucide-react';

interface FooterProps {
  onLaunchDemo: () => void;
}

export function Footer({ onLaunchDemo }: FooterProps) {
  return (
    <footer className="bg-neutral-dark border-t border-border">
      {/* CTA Section */}
      <div className="py-16 border-b border-border">
        <div className="max-w-4xl mx-auto px-6 text-center">
          <h2 className="text-3xl font-bold text-text-primary mb-4">
            Ready to Transform Your Testing?
          </h2>
          <p className="text-xl text-text-secondary mb-8">
            Stop fighting your tests. Start trusting them.
          </p>
          <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
            <button
              onClick={onLaunchDemo}
              className="px-8 py-4 bg-info hover:bg-blue-600 text-white font-semibold rounded-xl transition-all shadow-lg shadow-info/25"
            >
              Launch Interactive Demo
            </button>
            <a
              href="mailto:hello@nstarx.io"
              className="px-8 py-4 bg-neutral-light hover:bg-neutral-bg text-text-primary font-semibold rounded-xl border border-border transition-all"
            >
              Contact Sales
            </a>
          </div>
        </div>
      </div>

      {/* Links Section */}
      <div className="py-12">
        <div className="max-w-6xl mx-auto px-6">
          <div className="grid md:grid-cols-4 gap-8">
            {/* Brand */}
            <div>
              <div className="flex items-center gap-3 mb-4">
                <div className="w-10 h-10 bg-info rounded-lg flex items-center justify-center">
                  <span className="text-white font-bold text-lg">N</span>
                </div>
                <div>
                  <h3 className="font-bold text-text-primary">NstarX</h3>
                  <p className="text-xs text-text-muted">AI-Native Testing</p>
                </div>
              </div>
              <p className="text-sm text-text-secondary mb-4">
                The testing platform built for teams who want to ship faster with confidence.
              </p>
              <div className="flex gap-3">
                <a href="#" className="p-2 text-text-muted hover:text-text-primary hover:bg-neutral-light rounded-lg transition-colors">
                  <Github size={20} />
                </a>
                <a href="#" className="p-2 text-text-muted hover:text-text-primary hover:bg-neutral-light rounded-lg transition-colors">
                  <Twitter size={20} />
                </a>
                <a href="#" className="p-2 text-text-muted hover:text-text-primary hover:bg-neutral-light rounded-lg transition-colors">
                  <Linkedin size={20} />
                </a>
                <a href="#" className="p-2 text-text-muted hover:text-text-primary hover:bg-neutral-light rounded-lg transition-colors">
                  <Mail size={20} />
                </a>
              </div>
            </div>

            {/* Product */}
            <div>
              <h4 className="font-semibold text-text-primary mb-4">Product</h4>
              <ul className="space-y-2">
                <li><a href="#features" className="text-sm text-text-secondary hover:text-text-primary transition-colors">Features</a></li>
                <li><a href="#" className="text-sm text-text-secondary hover:text-text-primary transition-colors">Pricing</a></li>
                <li><a href="#" className="text-sm text-text-secondary hover:text-text-primary transition-colors">Integrations</a></li>
                <li><a href="#" className="text-sm text-text-secondary hover:text-text-primary transition-colors">Changelog</a></li>
                <li><a href="#" className="text-sm text-text-secondary hover:text-text-primary transition-colors">Roadmap</a></li>
              </ul>
            </div>

            {/* Resources */}
            <div>
              <h4 className="font-semibold text-text-primary mb-4">Resources</h4>
              <ul className="space-y-2">
                <li><a href="#" className="text-sm text-text-secondary hover:text-text-primary transition-colors">Documentation</a></li>
                <li><a href="#" className="text-sm text-text-secondary hover:text-text-primary transition-colors">API Reference</a></li>
                <li><a href="#" className="text-sm text-text-secondary hover:text-text-primary transition-colors">Guides</a></li>
                <li><a href="#" className="text-sm text-text-secondary hover:text-text-primary transition-colors">Blog</a></li>
                <li><a href="#" className="text-sm text-text-secondary hover:text-text-primary transition-colors">Community</a></li>
              </ul>
            </div>

            {/* Company */}
            <div>
              <h4 className="font-semibold text-text-primary mb-4">Company</h4>
              <ul className="space-y-2">
                <li><a href="#" className="text-sm text-text-secondary hover:text-text-primary transition-colors">About</a></li>
                <li><a href="#" className="text-sm text-text-secondary hover:text-text-primary transition-colors">Careers</a></li>
                <li><a href="#" className="text-sm text-text-secondary hover:text-text-primary transition-colors">Privacy</a></li>
                <li><a href="#" className="text-sm text-text-secondary hover:text-text-primary transition-colors">Terms</a></li>
                <li><a href="#" className="text-sm text-text-secondary hover:text-text-primary transition-colors">Security</a></li>
              </ul>
            </div>
          </div>
        </div>
      </div>

      {/* Copyright */}
      <div className="py-6 border-t border-border">
        <div className="max-w-6xl mx-auto px-6 flex flex-col md:flex-row items-center justify-between gap-4">
          <p className="text-sm text-text-muted">
            © 2026 NstarX. All rights reserved.
          </p>
          <p className="text-sm text-text-muted">
            Built with AI, for AI-native testing.
          </p>
        </div>
      </div>
    </footer>
  );
}

import React from 'react';
import { Compass, ShieldCheck, HeartHandshake } from 'lucide-react';

interface FooterProps {
  onNavigate: (view: 'landing' | 'passport', targetSection?: string) => void;
}

export const Footer: React.FC<FooterProps> = ({ onNavigate }) => {
  return (
    <footer className="bg-surface border-t border-line text-sm text-muted no-print mt-20">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 py-12">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8 mb-10">
          {/* Col 1: Wordmark & Statement */}
          <div className="md:col-span-2 space-y-3">
            <div className="flex items-center gap-2">
              <div className="w-7 h-7 rounded-md bg-brand-tint border border-brand/20 flex items-center justify-center text-brand">
                <Compass className="w-3.5 h-3.5" />
              </div>
              <span className="font-serif font-semibold text-base text-ink">
                Career Continuity Passport
              </span>
            </div>
            <p className="text-muted leading-relaxed max-w-md text-xs sm:text-sm">
              Helping military spouses connect their professional journey, articulate relocation context with dignity, and preserve hard-earned career momentum wherever family duty stations lead.
            </p>
          </div>

          {/* Col 2: Navigation */}
          <div>
            <h4 className="text-xs font-semibold uppercase tracking-wider text-ink mb-3 font-mono">
              Explore
            </h4>
            <ul className="space-y-2 text-xs sm:text-sm">
              <li>
                <button
                  onClick={() => onNavigate('landing', 'why-it-matters')}
                  className="hover:text-ink transition-colors cursor-pointer"
                >
                  Why context matters
                </button>
              </li>
              <li>
                <button
                  onClick={() => onNavigate('landing', 'how-it-works')}
                  className="hover:text-ink transition-colors cursor-pointer"
                >
                  How it works
                </button>
              </li>
              <li>
                <button
                  onClick={() => onNavigate('landing', 'sample-passport')}
                  className="hover:text-ink transition-colors cursor-pointer"
                >
                  Sample timeline
                </button>
              </li>
              <li>
                <button
                  onClick={() => onNavigate('passport')}
                  className="text-brand font-medium hover:underline cursor-pointer"
                >
                  Launch Demo Editor
                </button>
              </li>
            </ul>
          </div>

          {/* Col 3: Principles */}
          <div>
            <h4 className="text-xs font-semibold uppercase tracking-wider text-ink mb-3 font-mono">
              Privacy & Dignity
            </h4>
            <div className="space-y-2 text-xs text-muted">
              <div className="flex items-start gap-2">
                <ShieldCheck className="w-4 h-4 text-brand shrink-0 mt-0.5" />
                <span>Zero backend tracking — runs entirely in your private browser session.</span>
              </div>
              <div className="flex items-start gap-2">
                <HeartHandshake className="w-4 h-4 text-olive shrink-0 mt-0.5" />
                <span>No operational, unit, or deployment details requested or stored.</span>
              </div>
            </div>
          </div>
        </div>

        {/* Prototype Disclaimer Bar */}
        <div className="pt-6 border-t border-line flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-faint">
          <p>
            Prototype Demonstration &middot; Simulated Sample Data &middot; Built for military spouse career empowerment.
          </p>
          <p className="text-center sm:text-right">
            Not affiliated with or verified by the Indian Armed Forces, Ministry of Defence, or any government authority.
          </p>
        </div>
      </div>
    </footer>
  );
};

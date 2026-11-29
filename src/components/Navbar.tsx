import React, { useState } from 'react';
import { Compass, Menu, X, ArrowRight, FileText } from 'lucide-react';

interface NavbarProps {
  currentView: 'landing' | 'passport';
  onNavigate: (view: 'landing' | 'passport', targetSection?: string) => void;
}

export const Navbar: React.FC<NavbarProps> = ({ currentView, onNavigate }) => {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const handleLinkClick = (targetSection: string) => {
    setMobileMenuOpen(false);
    if (currentView !== 'landing') {
      onNavigate('landing', targetSection);
    } else {
      const element = document.getElementById(targetSection);
      if (element) {
        element.scrollIntoView({ behavior: 'smooth' });
      }
    }
  };

  return (
    <header className="sticky top-0 z-40 bg-surface/95 backdrop-blur-md border-b border-line no-print transition-all">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 h-16 flex items-center justify-between">
        {/* Brand Wordmark */}
        <button
          onClick={() => onNavigate('landing')}
          className="flex items-center gap-2.5 text-left group cursor-pointer"
        >
          <div className="w-8 h-8 rounded-lg bg-brand-tint border border-brand/20 flex items-center justify-center text-brand group-hover:bg-brand group-hover:text-white transition-colors">
            <Compass className="w-4 h-4" />
          </div>
          <div>
            <span className="font-serif font-semibold text-base sm:text-lg tracking-tight text-ink block leading-tight">
              Career Continuity Passport
            </span>
            <span className="text-[10px] tracking-wider uppercase text-muted font-sans font-medium block">
              For Military Spouses
            </span>
          </div>
        </button>

        {/* Desktop Navigation */}
        <nav className="hidden md:flex items-center gap-8 text-sm font-medium text-muted">
          <button
            onClick={() => handleLinkClick('why-it-matters')}
            className="hover:text-ink transition-colors cursor-pointer"
          >
            Why it matters
          </button>
          <button
            onClick={() => handleLinkClick('how-it-works')}
            className="hover:text-ink transition-colors cursor-pointer"
          >
            How it works
          </button>
          <button
            onClick={() => handleLinkClick('sample-passport')}
            className="hover:text-ink transition-colors cursor-pointer"
          >
            Sample passport
          </button>
        </nav>

        {/* Desktop CTA */}
        <div className="hidden md:flex items-center gap-3">
          {currentView === 'passport' ? (
            <button
              onClick={() => onNavigate('landing')}
              className="inline-flex items-center gap-1.5 px-3.5 py-2 text-sm font-medium text-muted hover:text-ink transition-colors cursor-pointer"
            >
              Back to Overview
            </button>
          ) : (
            <button
              onClick={() => onNavigate('passport')}
              className="inline-flex items-center gap-2 px-4 py-2 rounded-lg bg-brand text-white text-sm font-medium hover:bg-brand-dark transition-all shadow-xs hover:shadow-sm cursor-pointer"
            >
              <FileText className="w-4 h-4" />
              <span>Create your passport</span>
              <ArrowRight className="w-3.5 h-3.5 ml-0.5" />
            </button>
          )}
        </div>

        {/* Mobile Hamburger Toggle */}
        <button
          onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
          aria-label="Toggle navigation menu"
          className="md:hidden p-2 rounded-md text-muted hover:text-ink hover:bg-subtle transition-colors cursor-pointer"
        >
          {mobileMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
        </button>
      </div>

      {/* Mobile Drawer */}
      {mobileMenuOpen && (
        <div className="md:hidden border-b border-line bg-surface px-4 py-4 space-y-3 shadow-lg">
          <button
            onClick={() => handleLinkClick('why-it-matters')}
            className="block w-full text-left py-2 text-sm font-medium text-muted hover:text-ink"
          >
            Why it matters
          </button>
          <button
            onClick={() => handleLinkClick('how-it-works')}
            className="block w-full text-left py-2 text-sm font-medium text-muted hover:text-ink"
          >
            How it works
          </button>
          <button
            onClick={() => handleLinkClick('sample-passport')}
            className="block w-full text-left py-2 text-sm font-medium text-muted hover:text-ink"
          >
            Sample passport
          </button>
          <div className="pt-2 border-t border-line">
            <button
              onClick={() => {
                setMobileMenuOpen(false);
                onNavigate('passport');
              }}
              className="w-full flex items-center justify-center gap-2 py-2.5 rounded-lg bg-brand text-white text-sm font-medium"
            >
              <FileText className="w-4 h-4" />
              <span>{currentView === 'passport' ? 'Open Passport Editor' : 'Create your passport'}</span>
            </button>
          </div>
        </div>
      )}
    </header>
  );
};

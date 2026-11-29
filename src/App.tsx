import { useState, useEffect } from 'react';
import { Navbar } from './components/Navbar';
import { Footer } from './components/Footer';
import { LandingPage } from './pages/LandingPage';
import { PassportPage } from './pages/PassportPage';

export function App() {
  const [currentView, setCurrentView] = useState<'landing' | 'passport'>(() =>
    typeof window !== 'undefined' && window.location.hash === '#/passport' ? 'passport' : 'landing'
  );

  // Handle browser back/forward navigation
  useEffect(() => {
    const handleHashOrPop = () => {
      if (window.location.hash === '#/passport') {
        setCurrentView('passport');
      } else {
        setCurrentView('landing');
      }
    };

    window.addEventListener('popstate', handleHashOrPop);
    window.addEventListener('hashchange', handleHashOrPop);
    return () => {
      window.removeEventListener('popstate', handleHashOrPop);
      window.removeEventListener('hashchange', handleHashOrPop);
    };
  }, []);

  const handleNavigate = (view: 'landing' | 'passport', targetSection?: string) => {
    setCurrentView(view);
    if (view === 'passport') {
      window.location.hash = '#/passport';
      window.scrollTo({ top: 0, behavior: 'smooth' });
    } else {
      window.location.hash = '';
      if (targetSection) {
        setTimeout(() => {
          const el = document.getElementById(targetSection);
          if (el) {
            el.scrollIntoView({ behavior: 'smooth' });
          }
        }, 100);
      } else {
        window.scrollTo({ top: 0, behavior: 'smooth' });
      }
    }
  };

  return (
    <div className="min-h-screen flex flex-col bg-canvas text-ink selection:bg-brand-tint selection:text-brand">
      {/* Top Navigation */}
      <Navbar currentView={currentView} onNavigate={handleNavigate} />

      {/* Main Content Area */}
      <main className="flex-1 max-w-6xl w-full mx-auto px-4 sm:px-6">
        {currentView === 'landing' ? (
          <LandingPage onNavigate={handleNavigate} />
        ) : (
          <PassportPage onNavigateHome={() => handleNavigate('landing')} />
        )}
      </main>

      {/* Footer */}
      <Footer onNavigate={handleNavigate} />
    </div>
  );
}

export default App;

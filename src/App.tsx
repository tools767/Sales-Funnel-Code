import React, { useState, useEffect } from 'react';
import { AuthProvider } from './context/AuthContext';
import { Navbar } from './components/Navbar';
import { LandingPage } from './components/LandingPage';
import { ThankYouPage } from './components/ThankYouPage';
import { AdminDashboard } from './components/AdminDashboard';
import { getFunnelConfig, FunnelConfig, DEFAULT_FUNNEL_CONFIG } from './services/settingsService';
import { testConnection } from './lib/firebase';
import { Loader2 } from 'lucide-react';

export default function App() {
  const [currentPage, setCurrentPage] = useState<'landing' | 'thankyou' | 'admin'>('landing');
  const [funnelConfig, setFunnelConfig] = useState<FunnelConfig>(DEFAULT_FUNNEL_CONFIG);
  const [isLoadingConfig, setIsLoadingConfig] = useState(true);

  // Sync with URL hash on load and popstate
  useEffect(() => {
    // 1. Mandatory Firestore connection test on boot
    testConnection().catch((err) => console.warn('Firestore initial boot check:', err));

    // 2. Load dynamic funnel settings from Firestore
    getFunnelConfig()
      .then((cfg) => {
        setFunnelConfig(cfg);
      })
      .finally(() => {
        setIsLoadingConfig(false);
      });

    // 3. Handle hash routing
    const handleHashChange = () => {
      const hash = window.location.hash.toLowerCase().replace('#', '');
      if (hash === 'thank-you' || hash === 'thankyou') {
        setCurrentPage('thankyou');
      } else if (hash === 'admin' || hash === 'dashboard') {
        setCurrentPage('admin');
      } else {
        setCurrentPage('landing');
      }
    };

    handleHashChange();
    window.addEventListener('hashchange', handleHashChange);
    return () => window.removeEventListener('hashchange', handleHashChange);
  }, []);

  const navigateTo = (page: 'landing' | 'thankyou' | 'admin') => {
    setCurrentPage(page);
    window.scrollTo({ top: 0, behavior: 'smooth' });
    if (page === 'thankyou') {
      window.location.hash = 'thank-you';
    } else if (page === 'admin') {
      window.location.hash = 'admin';
    } else {
      window.location.hash = '';
    }
  };

  const handleConfigUpdated = (newConfig: FunnelConfig) => {
    setFunnelConfig(newConfig);
  };

  return (
    <AuthProvider>
      <div className="min-h-screen bg-slate-50 flex flex-col font-sans">
        
        {/* Navigation Bar */}
        <Navbar 
          currentPage={currentPage} 
          onNavigate={navigateTo} 
        />

        {/* Main Content Area */}
        <main className="flex-1">
          {isLoadingConfig ? (
            <div className="min-h-[60vh] flex flex-col items-center justify-center gap-3">
              <Loader2 className="w-8 h-8 animate-spin text-blue-600" />
              <p className="text-xs text-slate-500 font-medium">Loading Hendoh Sourcing Funnel...</p>
            </div>
          ) : (
            <>
              {currentPage === 'landing' && (
                <LandingPage
                  funnelConfig={funnelConfig}
                  onSuccessRedirect={() => navigateTo('thankyou')}
                />
              )}

              {currentPage === 'thankyou' && (
                <ThankYouPage
                  funnelConfig={funnelConfig}
                  onNavigateHome={() => navigateTo('landing')}
                />
              )}

              {currentPage === 'admin' && (
                <AdminDashboard
                  funnelConfig={funnelConfig}
                  onConfigUpdated={handleConfigUpdated}
                  onPreviewLanding={() => navigateTo('landing')}
                  onPreviewThankYou={() => navigateTo('thankyou')}
                />
              )}
            </>
          )}
        </main>

      </div>
    </AuthProvider>
  );
}

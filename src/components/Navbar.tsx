import React, { useState, useEffect, useRef } from 'react';
import { Shield, FileText, CheckCircle, Lock, LogOut, Sparkles } from 'lucide-react';
import { useAuth } from '../context/AuthContext';

interface NavbarProps {
  currentPage: 'landing' | 'thankyou' | 'admin';
  onNavigate: (page: 'landing' | 'thankyou' | 'admin') => void;
}

const OWNER_DEVICE_KEY = 'hendoh_owner_device_active';

export const Navbar: React.FC<NavbarProps> = ({ currentPage, onNavigate }) => {
  const { currentUser, isAdmin, logout } = useAuth();

  // Check if this browser is recognized as the owner's device
  const [isOwnerDevice, setIsOwnerDevice] = useState<boolean>(() => {
    try {
      return localStorage.getItem(OWNER_DEVICE_KEY) === 'true';
    } catch {
      return false;
    }
  });

  // Logo secret click counter for owner access
  const clickCountRef = useRef(0);
  const clickTimerRef = useRef<any>(null);

  // Automatically mark this browser as owner device if logged in as admin or on the admin page
  useEffect(() => {
    if (isAdmin || currentPage === 'admin' || window.location.hash.toLowerCase().includes('admin')) {
      try {
        localStorage.setItem(OWNER_DEVICE_KEY, 'true');
        setIsOwnerDevice(true);
      } catch {}
    }
  }, [isAdmin, currentPage]);

  // Secret keyboard shortcut: Press Ctrl+Shift+A (or Cmd+Shift+A) to immediately open Admin Portal
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if ((e.ctrlKey || e.metaKey) && e.shiftKey && (e.key === 'A' || e.key === 'a')) {
        e.preventDefault();
        try {
          localStorage.setItem(OWNER_DEVICE_KEY, 'true');
          setIsOwnerDevice(true);
        } catch {}
        onNavigate('admin');
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [onNavigate]);

  // Secret Logo Click Handler:
  // Normal click = Navigate to landing page
  // Triple-click = Owner secret shortcut to instantly open Admin Portal
  const handleLogoClick = () => {
    clickCountRef.current += 1;
    clearTimeout(clickTimerRef.current);
    clickTimerRef.current = setTimeout(() => {
      clickCountRef.current = 0;
    }, 600);

    if (clickCountRef.current >= 3) {
      clickCountRef.current = 0;
      try {
        localStorage.setItem(OWNER_DEVICE_KEY, 'true');
        setIsOwnerDevice(true);
      } catch {}
      onNavigate('admin');
      return;
    }

    onNavigate('landing');
  };

  // The admin controls are ONLY shown to YOU (the owner):
  // 1. When authenticated as admin, OR
  // 2. On your saved owner device, OR
  // 3. When currently on the admin page
  const showOwnerControls = isAdmin || currentPage === 'admin' || isOwnerDevice;

  return (
    <header className="sticky top-0 z-50 bg-[#0B1A30] text-white border-b border-slate-800 shadow-md">
      
      {/* Admin Notice Bar: visible strictly to you */}
      {isAdmin && (
        <div className="bg-amber-500/15 border-b border-amber-500/30 text-amber-300 py-1 px-4 text-[11px] font-medium flex items-center justify-between">
          <div className="flex items-center gap-1.5">
            <Lock className="w-3 h-3 text-amber-400" />
            <span>Admin Active — Controls below are <strong>visible only to you (Hendoh)</strong>. Public ad visitors see zero admin buttons.</span>
          </div>
          <span className="hidden sm:inline text-amber-200/80 font-mono text-[10px]">{currentUser?.email}</span>
        </div>
      )}

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16">
          
          {/* Brand Logo: Hendoh (Triple-click is your secret shortcut to Admin) */}
          <div 
            onClick={handleLogoClick}
            title={showOwnerControls ? "Hendoh (Owner mode active • Triple-click opens Admin)" : "Hendoh Global Sourcing"}
            className="flex items-center gap-3 cursor-pointer group select-none"
          >
            <div className="w-10 h-10 rounded-lg bg-gradient-to-br from-blue-600 to-indigo-800 flex items-center justify-center font-bold text-lg text-white shadow-inner group-hover:scale-105 transition-transform">
              <span>H</span>
            </div>
            <div>
              <div className="flex items-center gap-2">
                <span className="font-bold text-xl tracking-tight text-white group-hover:text-blue-200 transition-colors">
                  Hendoh
                </span>
                <span className="text-[10px] font-semibold tracking-wider uppercase px-2 py-0.5 rounded bg-blue-900/60 text-blue-300 border border-blue-700/50">
                  Global Sourcing
                </span>
              </div>
              <p className="text-xs text-slate-400 hidden sm:block">
                China Factory Direct Importation Network
              </p>
            </div>
          </div>

          {/* RIGHT SIDE:
              If Owner Mode: Show your owner buttons
              If Public Visitor: Completely clean (NO ADMIN BUTTONS)
          */}
          {showOwnerControls ? (
            <nav className="flex items-center gap-1.5 sm:gap-2">
              
              {/* If signed in as Admin, show full page switcher */}
              {isAdmin ? (
                <>
                  <span className="hidden lg:inline text-[10px] uppercase font-bold tracking-wider text-amber-400/90 mr-1 bg-amber-400/10 px-2 py-1 rounded border border-amber-400/20">
                    Owner Controls
                  </span>

                  <button
                    type="button"
                    onClick={() => onNavigate('landing')}
                    className={`px-3 py-1.5 text-xs sm:text-sm font-medium rounded-md transition-all flex items-center gap-1.5 cursor-pointer ${
                      currentPage === 'landing'
                        ? 'bg-blue-600 text-white shadow'
                        : 'text-slate-300 hover:text-white hover:bg-slate-800/60'
                    }`}
                  >
                    <FileText className="w-4 h-4" />
                    <span className="hidden md:inline">Page 1:</span> Lead Capture
                  </button>

                  <button
                    type="button"
                    onClick={() => onNavigate('thankyou')}
                    className={`px-3 py-1.5 text-xs sm:text-sm font-medium rounded-md transition-all flex items-center gap-1.5 cursor-pointer ${
                      currentPage === 'thankyou'
                        ? 'bg-blue-600 text-white shadow'
                        : 'text-slate-300 hover:text-white hover:bg-slate-800/60'
                    }`}
                  >
                    <CheckCircle className="w-4 h-4 text-emerald-400" />
                    <span className="hidden md:inline">Page 2:</span> Thank You
                  </button>

                  <button
                    type="button"
                    onClick={() => onNavigate('admin')}
                    className={`px-3 py-1.5 text-xs sm:text-sm font-medium rounded-md transition-all flex items-center gap-1.5 cursor-pointer ${
                      currentPage === 'admin'
                        ? 'bg-amber-600 text-white shadow'
                        : 'text-amber-300/90 hover:text-amber-200 hover:bg-slate-800/60'
                    }`}
                  >
                    <Lock className="w-3.5 h-3.5" />
                    <span>Admin</span>
                    <span className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse ml-0.5"></span>
                  </button>

                  <button
                    type="button"
                    onClick={() => logout()}
                    title="Sign out of admin"
                    className="ml-1 p-1.5 text-slate-400 hover:text-rose-400 hover:bg-slate-800 rounded transition-colors cursor-pointer"
                  >
                    <LogOut className="w-4 h-4" />
                  </button>
                </>
              ) : (
                /* When owner is on their recognized device but logged out: show private Admin Login button */
                <button
                  type="button"
                  onClick={() => onNavigate('admin')}
                  className="px-3 py-1.5 rounded-lg text-xs font-bold text-amber-300 bg-amber-500/15 hover:bg-amber-500/25 border border-amber-500/35 transition-all flex items-center gap-1.5 cursor-pointer shadow-sm active:scale-95"
                  title="Admin Portal (Visible only on your recognized device)"
                >
                  <Lock className="w-3.5 h-3.5 text-amber-400" />
                  <span>Admin Login</span>
                </button>
              )}

            </nav>
          ) : (
            /* Public Ad Visitor Header: 100% clean, NO admin buttons visible */
            <div className="flex items-center gap-4 text-xs text-slate-300">
              <div className="hidden sm:flex items-center gap-1.5 text-slate-300">
                <Shield className="w-4 h-4 text-emerald-400" />
                <span>Verified Direct Sourcing Network</span>
              </div>
            </div>
          )}

        </div>
      </div>
    </header>
  );
};

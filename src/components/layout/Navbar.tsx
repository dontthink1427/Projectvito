import React, { useState } from 'react';
import { ShieldAlert, ArrowRight, Menu, X, Sparkles } from 'lucide-react';
import { APP_CONFIG } from '../../config/branding';

interface NavbarProps {
  onStartAnalysis: () => void;
  activeView: 'landing' | 'form' | 'analyzing' | 'report';
  onNavigateHome: () => void;
}

export const Navbar: React.FC<NavbarProps> = ({
  onStartAnalysis,
  activeView,
  onNavigateHome,
}) => {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  return (
    <header className="fixed top-0 left-0 right-0 z-50 border-b border-white/[0.08] bg-[#05070c]/80 backdrop-blur-md transition-all">
      <div className="max-w-7xl mx-auto px-6 sm:px-12 lg:px-24 h-20 flex items-center justify-between">
        
        {/* Brand Logo */}
        <button
          onClick={onNavigateHome}
          className="group flex items-center space-x-3 text-left focus:outline-none"
        >
          <div className="flex items-center justify-center w-8 h-8 rounded-lg bg-white/5 border border-white/20 group-hover:border-cyan-400 transition-colors">
            <ShieldAlert className="w-4 h-4 text-cyan-400 group-hover:scale-110 transition-transform" />
          </div>
          <div className="flex items-baseline space-x-2">
            <span className="text-lg font-black tracking-tight text-white group-hover:text-cyan-400 transition-colors">
              {APP_CONFIG.name}
            </span>
            <span className="text-[10px] font-mono text-slate-500 hidden sm:inline">
              // PRE-COMMITMENT GATE
            </span>
          </div>
        </button>

        {/* Action Button */}
        <div className="flex items-center space-x-6">
          <div className="hidden md:flex items-center space-x-2 text-[11px] font-mono text-slate-400">
            <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 animate-pulse" />
            <span>HEURISTIC CORE ACTIVE</span>
          </div>

          <button
            onClick={onStartAnalysis}
            className="px-5 py-2.5 rounded-full text-xs font-bold tracking-wide text-black bg-white hover:bg-cyan-300 hover:shadow-glow-cyan transition-all transform active:scale-95 flex items-center space-x-2"
          >
            <Sparkles className="w-3.5 h-3.5 text-black" />
            <span>Analyze a Project</span>
          </button>
        </div>

      </div>
    </header>
  );
};

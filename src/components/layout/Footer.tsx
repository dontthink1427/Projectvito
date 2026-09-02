import React from 'react';
import { ShieldAlert, ArrowUpRight } from 'lucide-react';
import { APP_CONFIG } from '../../config/branding';

interface FooterProps {
  onStartAnalysis: () => void;
}

export const Footer: React.FC<FooterProps> = ({ onStartAnalysis }) => {
  return (
    <footer className="relative border-t border-white/[0.08] bg-[#05070c] text-slate-400 py-16 px-6 sm:px-12 lg:px-24">
      <div className="max-w-7xl mx-auto space-y-12">
        
        <div className="grid grid-cols-1 md:grid-cols-12 gap-8 items-start justify-between">
          <div className="md:col-span-6 space-y-3">
            <div className="flex items-center space-x-2 text-white font-black tracking-tight text-lg">
              <ShieldAlert className="w-4 h-4 text-cyan-400" />
              <span>{APP_CONFIG.name}</span>
            </div>
            <p className="text-sm font-light text-slate-400 max-w-md leading-relaxed">
              {APP_CONFIG.promise}
            </p>
          </div>

          <div className="md:col-span-3 space-y-2 text-xs font-mono">
            <span className="text-slate-500 uppercase block">AUDIENCES</span>
            <div className="space-y-1 text-slate-400 font-light">
              <div>Agencies & Dev Studios</div>
              <div>Founders & Product Teams</div>
              <div>Enterprise Innovation Labs</div>
            </div>
          </div>

          <div className="md:col-span-3 space-y-2 text-xs font-mono">
            <span className="text-slate-500 uppercase block">ACTIONS</span>
            <button
              onClick={onStartAnalysis}
              className="flex items-center space-x-1.5 text-white hover:text-cyan-400 transition-colors"
            >
              <span>Analyze a Project</span>
              <ArrowUpRight className="w-3.5 h-3.5" />
            </button>
          </div>
        </div>

        <div className="pt-8 border-t border-white/[0.06] flex flex-col sm:flex-row items-center justify-between text-[11px] font-mono text-slate-600 gap-4">
          <div>
            © {new Date().getFullYear()} {APP_CONFIG.name}. {APP_CONFIG.disclaimer}
          </div>
          <div>
            DETERMINISTIC HEURISTIC ENGINE // ZERO AUTH // ZERO DB
          </div>
        </div>

      </div>
    </footer>
  );
};

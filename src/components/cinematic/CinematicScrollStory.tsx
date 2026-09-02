import React from 'react';
import { Sparkles, ArrowRight, ArrowDown, ChevronRight, ShieldAlert } from 'lucide-react';
import { APP_CONFIG } from '../../config/branding';

interface CinematicScrollStoryProps {
  scrollProgress: number;
  onAnalyzeClick: () => void;
  onLoadPresetClick: () => void;
}

export const CinematicScrollStory: React.FC<CinematicScrollStoryProps> = ({
  scrollProgress,
  onAnalyzeClick,
  onLoadPresetClick,
}) => {
  return (
    <div className="relative w-full text-slate-100 selection:bg-cyan-500/30">
      
      {/* ------------------------------------------------------------- */}
      {/* CHAPTER 1: HERO */}
      {/* ------------------------------------------------------------- */}
      <section className="relative min-h-screen flex flex-col justify-between pt-28 pb-16 px-6 sm:px-12 lg:px-24 z-10">
        
        {/* Top Minimal Coordinate & Phase Beacon */}
        <div className="flex items-center justify-between font-mono text-[11px] tracking-widest text-slate-400">
          <div className="flex items-center space-x-3">
            <span className="inline-block w-2 h-2 rounded-full bg-cyan-400 animate-ping" />
            <span className="text-white">OBJECT_01 // THE COMPLEX PROJECT</span>
          </div>
          <div className="hidden sm:block text-slate-500">
            STATE: UNVERIFIED BUILD SPECIFICATION
          </div>
        </div>

        {/* Central Large Cinematic Typography */}
        <div className="my-auto max-w-5xl space-y-6">
          <div className="inline-block text-xs font-mono tracking-widest uppercase text-cyan-400 border-b border-cyan-400/40 pb-1">
            Pre-Capital Decision Protocol
          </div>

          <h1 className="text-5xl sm:text-7xl lg:text-8xl xl:text-9xl font-black tracking-tighter text-white leading-[0.95]">
            Before you spend.{' '}
            <span className="block text-gradient-cyan">
              Know what could break.
            </span>
          </h1>

          <p className="text-xl sm:text-2xl text-slate-300 font-light max-w-2xl leading-relaxed pt-2">
            Challenge the decision before you commit the budget.
          </p>

          <div className="pt-6 flex flex-col sm:flex-row items-start sm:items-center gap-6">
            <button
              onClick={onAnalyzeClick}
              className="px-9 py-4 rounded-full font-bold text-sm tracking-wide text-black bg-white hover:bg-cyan-300 hover:shadow-glow-cyan transition-all transform active:scale-95 flex items-center space-x-3 group"
            >
              <Sparkles className="w-4 h-4 text-black" />
              <span>Analyze a Project</span>
              <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
            </button>

            <button
              onClick={onLoadPresetClick}
              className="text-xs font-mono tracking-wider text-slate-400 hover:text-white border-b border-white/20 hover:border-white transition-colors pb-0.5"
            >
              Explore Sample ₹5L Case Study &rarr;
            </button>
          </div>
        </div>

        {/* Scroll cue */}
        <div className="flex items-center justify-between text-[11px] font-mono text-slate-500 pt-8 border-t border-white/[0.08]">
          <div className="flex items-center space-x-2">
            <ArrowDown className="w-3.5 h-3.5 text-cyan-400 animate-bounce" />
            <span>SCROLL TO PROGRESS TRAJECTORY</span>
          </div>
          <span>01 / 05 GENESIS</span>
        </div>

      </section>


      {/* ------------------------------------------------------------- */}
      {/* CHAPTER 2: THE PROBLEM (UNSTABLE TURBULENCE) */}
      {/* ------------------------------------------------------------- */}
      <section className="relative min-h-screen flex flex-col justify-between py-24 px-6 sm:px-12 lg:px-24 z-10">
        
        <div className="flex items-center justify-between font-mono text-[11px] tracking-widest text-slate-400">
          <div className="flex items-center space-x-3">
            <span className="w-2 h-2 rounded-full bg-rose-500 animate-pulse" />
            <span className="text-rose-400">PHASE 02 // STRUCTURAL INSTABILITY</span>
          </div>
          <span className="text-rose-500/80 font-mono">TENSION VECTOR: CRITICAL</span>
        </div>

        {/* Editorial statement */}
        <div className="my-auto grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          
          <div className="lg:col-span-6 space-y-6">
            <h2 className="text-4xl sm:text-6xl lg:text-7xl font-black tracking-tighter text-white leading-tight">
              Most projects fail{' '}
              <span className="text-rose-400">
                before the first line of code.
              </span>
            </h2>
            <p className="text-base sm:text-lg text-slate-400 font-light max-w-xl leading-relaxed">
              When untested assumptions collide with development budgets, the structure fractures. The object in the center reflects the hidden stress points of premature engineering.
            </p>
          </div>

          {/* 4 Floating Spatial Risks */}
          <div className="lg:col-span-6 space-y-4">
            {[
              { id: '01', title: 'WRONG PROBLEM', desc: 'Solving something customers tolerate daily for free.' },
              { id: '02', title: 'WRONG ASSUMPTION', desc: 'One unverified habit hypothesis invalidating the entire product.' },
              { id: '03', title: 'SCOPE CREEP', desc: 'Bloating features before finding a single paying user.' },
              { id: '04', title: 'BUDGET MISMATCH', desc: 'Attempting complex platforms on fragile seed capital.' },
            ].map((risk) => (
              <div
                key={risk.id}
                className="group relative pl-6 border-l-2 border-rose-500/40 hover:border-rose-400 transition-colors py-1"
              >
                <div className="flex items-baseline space-x-3">
                  <span className="text-xs font-mono text-rose-500">{risk.id}</span>
                  <h3 className="text-xl sm:text-2xl font-black text-white tracking-tight group-hover:text-rose-300 transition-colors">
                    {risk.title}
                  </h3>
                </div>
                <p className="text-xs sm:text-sm text-slate-400 font-light mt-1">
                  {risk.desc}
                </p>
              </div>
            ))}
          </div>

        </div>

        <div className="flex items-center justify-between text-[11px] font-mono text-slate-500 pt-8 border-t border-white/[0.08]">
          <span>THE UNTESTED PREMISE COLLAPSE</span>
          <span>02 / 05 INSTABILITY</span>
        </div>

      </section>


      {/* ------------------------------------------------------------- */}
      {/* CHAPTER 3: ANALYSIS (EXPLODED LAYER STRATA) */}
      {/* ------------------------------------------------------------- */}
      <section className="relative min-h-screen flex flex-col justify-between py-24 px-6 sm:px-12 lg:px-24 z-10">
        
        <div className="flex items-center justify-between font-mono text-[11px] tracking-widest text-slate-400">
          <div className="flex items-center space-x-3">
            <span className="w-2 h-2 rounded-full bg-cyan-400" />
            <span className="text-cyan-400">PHASE 03 // DISSECTION & STRATA ANALYSIS</span>
          </div>
          <span className="text-slate-500 font-mono">ANATOMICAL SCAN</span>
        </div>

        {/* Exploded Layers Content */}
        <div className="my-auto space-y-12">
          
          <div className="max-w-3xl space-y-4">
            <div className="text-xs font-mono tracking-widest text-cyan-400 uppercase">
              The Veto Deconstruction
            </div>
            <h2 className="text-4xl sm:text-6xl font-black tracking-tighter text-white leading-tight">
              Deconstruct the project into its fatal dependencies.
            </h2>
          </div>

          {/* Connected Spatial Elements */}
          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-6 pt-4">
            {[
              { label: 'DEMAND', note: 'Is friction real?' },
              { label: 'CUSTOMER', note: 'Specific buyer persona' },
              { label: 'SCOPE', note: 'Essential 20% workflow' },
              { label: 'BUDGET', note: 'Capital vs runway' },
              { label: 'ALTERNATIVES', note: 'Existing SaaS overlap' },
              { label: 'TECH RISK', note: 'Integrations & APIs' },
            ].map((elem, i) => (
              <div
                key={i}
                className="border-t border-cyan-400/30 pt-3 space-y-1 hover:border-cyan-300 transition-colors"
              >
                <div className="text-[10px] font-mono text-cyan-400">LEVEL 0{i + 1}</div>
                <div className="text-lg font-black tracking-tight text-white">{elem.label}</div>
                <div className="text-xs text-slate-400 font-light">{elem.note}</div>
              </div>
            ))}
          </div>

        </div>

        <div className="flex items-center justify-between text-[11px] font-mono text-slate-500 pt-8 border-t border-white/[0.08]">
          <span>SEPARATING ASSUMPTIONS FROM CODE</span>
          <span>03 / 05 DISSECTION</span>
        </div>

      </section>


      {/* ------------------------------------------------------------- */}
      {/* CHAPTER 4: TEST (RADICAL SIMPLIFICATION & CONTRAST) */}
      {/* ------------------------------------------------------------- */}
      <section className="relative min-h-screen flex flex-col justify-between py-24 px-6 sm:px-12 lg:px-24 z-10">
        
        <div className="flex items-center justify-between font-mono text-[11px] tracking-widest text-slate-400">
          <div className="flex items-center space-x-3">
            <span className="w-2 h-2 rounded-full bg-amber-400" />
            <span className="text-amber-400">PHASE 04 // CAPITAL PRESERVATION ASYMMETRY</span>
          </div>
          <span className="text-slate-500 font-mono">100X COST COMPRESSION</span>
        </div>

        {/* Stark Contrast Comparison */}
        <div className="my-auto space-y-12">
          
          <div className="max-w-2xl space-y-3">
            <h2 className="text-4xl sm:text-6xl font-black tracking-tighter text-white">
              The Cheapest Test.
            </h2>
            <p className="text-base sm:text-lg text-slate-400 font-light">
              Why spend months of agency retainers when a 72-hour smoke screen test delivers definitive proof?
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-12 lg:gap-20 items-baseline pt-4">
            
            {/* The Build Commitment */}
            <div className="space-y-4 border-t border-rose-500/40 pt-6">
              <span className="text-xs font-mono text-rose-400 tracking-widest block">
                TRADITIONAL AGENCY COMMITMENT
              </span>
              <div className="text-6xl sm:text-7xl lg:text-8xl font-black text-rose-400 tracking-tighter">
                ₹5,00,000
              </div>
              <div className="text-sm text-slate-400 font-light max-w-sm">
                Full custom build. 4 months of engineering. 100% of capital exposed to unverified customer demand.
              </div>
            </div>

            {/* The Lean Veto Test */}
            <div className="space-y-4 border-t border-cyan-400 pt-6">
              <span className="text-xs font-mono text-cyan-400 tracking-widest block">
                PROJECTVETO CHEAPEST TEST
              </span>
              <div className="text-6xl sm:text-7xl lg:text-8xl font-black text-white tracking-tighter">
                ₹5,000
              </div>
              <div className="text-sm text-slate-300 font-light max-w-sm">
                Concierge prototype, off-the-shelf benchmark, or smoke test. 72 hours. Proves demand before writing code.
              </div>
            </div>

          </div>

        </div>

        <div className="flex items-center justify-between text-[11px] font-mono text-slate-500 pt-8 border-t border-white/[0.08]">
          <span>CHEAP EXPERIMENTS PREVENT CATASTROPHIC LOSS</span>
          <span>04 / 05 ASYMMETRY</span>
        </div>

      </section>


      {/* ------------------------------------------------------------- */}
      {/* CHAPTER 5: DECISION (STABILIZED MONOLITH & THE 4 VERDICTS) */}
      {/* ------------------------------------------------------------- */}
      <section className="relative min-h-screen flex flex-col justify-between py-24 px-6 sm:px-12 lg:px-24 z-10">
        
        <div className="flex items-center justify-between font-mono text-[11px] tracking-widest text-slate-400">
          <div className="flex items-center space-x-3">
            <span className="w-2 h-2 rounded-full bg-emerald-400" />
            <span className="text-emerald-400">PHASE 05 // THE STABILIZED DECISION</span>
          </div>
          <span className="text-slate-500 font-mono">DEFINITIVE ACTION GATE</span>
        </div>

        {/* The 4 Verdict Horizons */}
        <div className="my-auto space-y-12">
          
          <div className="max-w-3xl space-y-3">
            <h2 className="text-4xl sm:text-6xl font-black tracking-tighter text-white">
              The Four Verdict Horizons.
            </h2>
            <p className="text-base sm:text-lg text-slate-400 font-light">
              Every project evaluation resolves into one of four crystal-clear mandates.
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 pt-4">
            {[
              {
                verdict: 'BUILD',
                color: 'text-emerald-400',
                border: 'border-emerald-500/40',
                directive: 'Full Custom Build Justified',
                desc: 'Unserved proprietary workflow, proven willingness-to-pay, and high ROI defense.',
              },
              {
                verdict: 'TEST FIRST',
                color: 'text-amber-400',
                border: 'border-amber-500/40',
                directive: 'Halt Full Dev — Run Test',
                desc: 'High uncertainty. Run a 72-hour concierge test before writing any code.',
              },
              {
                verdict: 'BUY EXISTING',
                color: 'text-cyan-400',
                border: 'border-cyan-500/40',
                directive: 'Use Existing SaaS Solutions',
                desc: 'Off-the-shelf software covers 85%+ of workflows for 10x less money.',
              },
              {
                verdict: 'DO NOT SPEND',
                color: 'text-rose-400',
                border: 'border-rose-500/40',
                directive: 'Do Not Spend Capital Yet',
                desc: 'Weak consumer pain urgency or fatal budget mismatch. 95% loss probability.',
              },
            ].map((v, i) => (
              <div
                key={i}
                className={`border-t-2 ${v.border} pt-4 space-y-2 hover:translate-y-[-2px] transition-transform`}
              >
                <span className="text-[10px] font-mono text-slate-500 block">0{i + 1} // VERDICT</span>
                <div className={`text-2xl font-black tracking-tight ${v.color}`}>
                  {v.verdict}
                </div>
                <div className="text-sm font-semibold text-white">
                  {v.directive}
                </div>
                <p className="text-xs text-slate-400 font-light leading-relaxed">
                  {v.desc}
                </p>
              </div>
            ))}
          </div>

        </div>

        <div className="flex items-center justify-between text-[11px] font-mono text-slate-500 pt-8 border-t border-white/[0.08]">
          <span>THE MONOLITH STABILIZES</span>
          <span>05 / 05 RESOLUTION</span>
        </div>

      </section>


      {/* ------------------------------------------------------------- */}
      {/* CHAPTER 6 / FINAL CTA: EDITORIAL LAUNCHPAD */}
      {/* ------------------------------------------------------------- */}
      <section className="relative min-h-[80vh] flex flex-col justify-between py-24 px-6 sm:px-12 lg:px-24 z-10 border-t border-white/[0.08]">
        
        <div className="text-xs font-mono tracking-widest text-slate-500 uppercase">
          PROTOCOL INITIATION
        </div>

        <div className="my-auto max-w-4xl space-y-8">
          <h2 className="text-5xl sm:text-7xl lg:text-8xl font-black tracking-tighter text-white leading-[0.95]">
            Don't validate the dream.{' '}
            <span className="block text-gradient-accent">
              Challenge the decision.
            </span>
          </h2>

          <p className="text-lg sm:text-xl text-slate-300 font-light max-w-xl">
            Ten minutes interrogating your assumptions will save you six months of dev churn and lakhs in wasted capital.
          </p>

          <div>
            <button
              onClick={onAnalyzeClick}
              className="px-10 py-5 rounded-full font-bold text-base text-black bg-white hover:bg-cyan-300 hover:shadow-glow-cyan transition-all transform active:scale-95 flex items-center space-x-3 group"
            >
              <Sparkles className="w-5 h-5 text-black" />
              <span>Analyze a Project</span>
              <ArrowRight className="w-5 h-5 group-hover:translate-x-1.5 transition-transform" />
            </button>
          </div>
        </div>

        <div className="flex items-center justify-between text-[11px] font-mono text-slate-500 pt-8 border-t border-white/[0.08]">
          <span>{APP_CONFIG.name} PRE-PROJECT ENGINE</span>
          <span>READY FOR INPUT</span>
        </div>

      </section>

    </div>
  );
};

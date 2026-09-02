import React, { useEffect, useState } from 'react';
import type { ProjectInput } from '../../types/analysis';
import { DecisionCore3D } from '../3d/DecisionCore3D';
import { Cpu, CheckCircle2, ShieldAlert, Sparkles, Terminal, FastForward } from 'lucide-react';
import { APP_CONFIG } from '../../config/branding';

interface AnalysisAnimationProps {
  input: ProjectInput;
  onComplete: () => void;
}

interface AnalysisStage {
  label: string;
  subtext: string;
  telemetry: string;
}

export const AnalysisAnimation: React.FC<AnalysisAnimationProps> = ({
  input,
  onComplete,
}) => {
  const [currentStageIdx, setCurrentStageIdx] = useState(0);
  const [progress, setProgress] = useState(12);

  const stages: AnalysisStage[] = [
    {
      label: 'ANALYZING PROJECT',
      subtext: `Parsing specifications for "${input.title}" across budget tier ${input.budget}...`,
      telemetry: 'INIT_TOKEN_PARSER::STAGE_01',
    },
    {
      label: 'Mapping assumptions',
      subtext: `Unpacking implicit dependencies for target audience: ${input.targetAudience}...`,
      telemetry: 'DEPENDENCY_GRAPH::EXTRACTING_HIDDEN_BELIEFS',
    },
    {
      label: 'Finding decision risks',
      subtext: 'Scanning for commodity SaaS traps, adoption friction, and capital mismatch...',
      telemetry: 'THREAT_VECTOR::CALCULATING_FAILURE_MODES',
    },
    {
      label: 'Checking alternatives',
      subtext: `Cross-referencing stated workarounds ("${input.alternatives.slice(0, 35)}...") with commercial tools...`,
      telemetry: 'INCUMBENT_AUDIT::EVALUATING_NO_CODE_SOLUTIONS',
    },
    {
      label: 'Ranking uncertainty',
      subtext: 'Quantifying capital at risk and calculating minimum required validation signals...',
      telemetry: 'BAYESIAN_UNCERTAINTY::INDEXING_PROBABILITY',
    },
    {
      label: 'Building recommendation',
      subtext: 'Synthesizing cheapest test plan, build vs buy comparison, and executive verdict...',
      telemetry: 'FINAL_SYNTHESIS::DECISION_READY',
    },
  ];

  useEffect(() => {
    // Progress increment timer
    const progressInterval = setInterval(() => {
      setProgress((prev) => {
        if (prev >= 100) {
          clearInterval(progressInterval);
          return 100;
        }
        return prev + 1;
      });
    }, 38);

    // Stage progression timer (6 stages across ~4 seconds)
    const stageInterval = setInterval(() => {
      setCurrentStageIdx((prev) => {
        if (prev < stages.length - 1) {
          return prev + 1;
        } else {
          clearInterval(stageInterval);
          setTimeout(onComplete, 600);
          return prev;
        }
      });
    }, 680);

    return () => {
      clearInterval(progressInterval);
      clearInterval(stageInterval);
    };
  }, [stages.length, onComplete]);

  return (
    <div className="min-h-screen py-20 px-4 sm:px-6 lg:px-8 bg-obsidian-950 bg-cyber-grid flex items-center justify-center relative overflow-hidden">
      
      {/* Ambient background glow spheres */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[700px] h-[700px] bg-cyber-indigo/10 rounded-full blur-[160px] pointer-events-none" />
      <div className="absolute top-1/3 right-1/4 w-[400px] h-[400px] bg-cyber-cyan/10 rounded-full blur-[130px] pointer-events-none" />

      <div className="max-w-3xl w-full relative z-10 space-y-8">
        
        {/* Top Telemetry Header */}
        <div className="flex items-center justify-between text-xs font-mono text-slate-500 pb-2 border-b border-white/10">
          <div className="flex items-center space-x-2 text-cyan-400">
            <ShieldAlert className="w-4 h-4" />
            <span>{APP_CONFIG.name.toUpperCase()} ENGINE // DEEP SCAN</span>
          </div>
          <button
            onClick={onComplete}
            className="flex items-center space-x-1 text-slate-400 hover:text-white transition-colors cursor-pointer"
          >
            <span>Skip Scan</span>
            <FastForward className="w-3.5 h-3.5" />
          </button>
        </div>

        {/* Central Visual Glass Panel */}
        <div className="glass-panel p-8 sm:p-12 rounded-3xl border border-white/10 bg-obsidian-900/80 shadow-glass text-center relative overflow-hidden">
          
          {/* Subtle 3D background visual */}
          <div className="w-48 h-48 mx-auto -my-4 relative flex items-center justify-center">
            <DecisionCore3D interactive={false} stage="uncertainty" />
          </div>

          {/* Current Stage Label */}
          <div className="space-y-2 mt-4">
            <div className="inline-flex items-center space-x-2 px-3 py-1 rounded-full border border-cyber-cyan/30 bg-cyber-cyan/10 text-xs font-mono text-cyan-300">
              <span className="w-2 h-2 rounded-full bg-cyan-400 animate-ping" />
              <span>STAGE 0{currentStageIdx + 1} OF 06</span>
            </div>

            <h2 className="text-2xl sm:text-4xl font-black text-white tracking-tight uppercase">
              {stages[currentStageIdx].label}
            </h2>

            <p className="text-sm text-slate-300 max-w-lg mx-auto font-medium min-h-[44px]">
              {stages[currentStageIdx].subtext}
            </p>
          </div>

          {/* Progress Bar & Telemetry Status */}
          <div className="mt-8 max-w-md mx-auto space-y-3">
            <div className="flex items-center justify-between text-xs font-mono">
              <span className="text-slate-400">HEURISTIC INTERROGATION</span>
              <span className="text-cyan-400 font-bold">{progress}%</span>
            </div>

            <div className="h-2.5 w-full bg-slate-900 rounded-full overflow-hidden p-0.5 border border-white/10">
              <div
                className="h-full bg-gradient-to-r from-cyber-indigo via-cyber-cyan to-white rounded-full transition-all duration-150"
                style={{ width: `${progress}%` }}
              />
            </div>

            <div className="flex items-center justify-center space-x-2 text-[11px] font-mono text-slate-500 pt-1">
              <Terminal className="w-3 h-3 text-cyan-400" />
              <span>{stages[currentStageIdx].telemetry}</span>
            </div>
          </div>

          {/* Connected Checklist Progression */}
          <div className="mt-10 pt-8 border-t border-white/[0.07] grid grid-cols-2 sm:grid-cols-3 gap-3 text-left">
            {stages.map((stg, i) => {
              const isPast = i < currentStageIdx;
              const isCurrent = i === currentStageIdx;

              return (
                <div
                  key={i}
                  className={`p-2.5 rounded-xl border text-xs font-mono transition-all ${
                    isPast
                      ? 'border-emerald-500/30 bg-emerald-500/5 text-emerald-300'
                      : isCurrent
                      ? 'border-cyber-cyan/50 bg-cyber-cyan/10 text-cyan-300 font-bold'
                      : 'border-white/[0.05] bg-white/[0.01] text-slate-600'
                  }`}
                >
                  <div className="flex items-center space-x-2">
                    {isPast ? (
                      <CheckCircle2 className="w-3.5 h-3.5 text-emerald-400 flex-shrink-0" />
                    ) : isCurrent ? (
                      <span className="w-2 h-2 rounded-full bg-cyan-400 animate-ping flex-shrink-0" />
                    ) : (
                      <span className="w-2 h-2 rounded-full bg-slate-700 flex-shrink-0" />
                    )}
                    <span className="truncate">{stg.label}</span>
                  </div>
                </div>
              );
            })}
          </div>

        </div>

      </div>
    </div>
  );
};

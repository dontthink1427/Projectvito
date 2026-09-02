import React, { useState, useEffect } from 'react';
import type { ProjectInput, DecisionReportData } from './types/analysis';
import { PRESET_DEMOS } from './data/presets';
import { analyzeProject } from './services/decisionEngine';

import { Navbar } from './components/layout/Navbar';
import { Footer } from './components/layout/Footer';

import { ProjectDecisionObject3D } from './components/cinematic/ProjectDecisionObject3D';
import { CinematicScrollStory } from './components/cinematic/CinematicScrollStory';

import { ProjectForm } from './components/flow/ProjectForm';
import { AnalysisAnimation } from './components/flow/AnalysisAnimation';
import { DecisionReport } from './components/flow/DecisionReport';

type ViewMode = 'landing' | 'form' | 'analyzing' | 'report';

export function App() {
  const [view, setView] = useState<ViewMode>('landing');
  const [currentInput, setCurrentInput] = useState<ProjectInput | undefined>(undefined);
  const [currentReport, setCurrentReport] = useState<DecisionReportData | undefined>(undefined);
  const [scrollProgress, setScrollProgress] = useState(0);

  // Track global scroll position on landing view
  useEffect(() => {
    if (view !== 'landing') return;

    const handleScroll = () => {
      const totalHeight = document.documentElement.scrollHeight - window.innerHeight;
      if (totalHeight > 0) {
        const progress = Math.min(Math.max(window.scrollY / totalHeight, 0), 1);
        setScrollProgress(progress);
      }
    };

    window.addEventListener('scroll', handleScroll, { passive: true });
    handleScroll();

    return () => {
      window.removeEventListener('scroll', handleScroll);
    };
  }, [view]);

  // Determine active phase based on scroll progress
  // 0: Project (0.00-0.20), 1: Problem (0.20-0.42), 2: Analysis (0.42-0.65), 3: Test (0.65-0.85), 4: Decision (0.85-1.00)
  const activePhase =
    scrollProgress < 0.20
      ? 0
      : scrollProgress < 0.42
      ? 1
      : scrollProgress < 0.65
      ? 2
      : scrollProgress < 0.85
      ? 3
      : 4;

  const handleStartAnalysis = (presetData?: ProjectInput) => {
    if (presetData) {
      setCurrentInput(presetData);
    }
    setView('form');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleFormSubmit = (data: ProjectInput) => {
    setCurrentInput(data);
    const result = analyzeProject(data);
    setCurrentReport(result);
    setView('analyzing');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleAnalysisComplete = () => {
    setView('report');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleStartNewAnalysis = () => {
    setCurrentInput(undefined);
    setCurrentReport(undefined);
    setView('form');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleNavigateHome = () => {
    setView('landing');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleLoadSamplePreset = () => {
    // Preset 1 is the ₹5,00,000 Appointment platform case study
    handleStartAnalysis(PRESET_DEMOS[0].data);
  };

  return (
    <div className="min-h-screen bg-[#05070c] text-slate-100 flex flex-col font-sans selection:bg-cyan-500/30 selection:text-white">
      {/* Top Fixed Minimal Navbar */}
      <Navbar
        onStartAnalysis={() => handleStartAnalysis()}
        activeView={view}
        onNavigateHome={handleNavigateHome}
      />

      {/* Main Content View Container */}
      <main className="flex-grow">
        {view === 'landing' && (
          <div className="relative">
            {/* The Central Transforming 3D Project Decision Object (Fixed in Background) */}
            <ProjectDecisionObject3D
              scrollProgress={scrollProgress}
              activePhase={activePhase}
            />

            {/* The Scroll-Driven Cinematic Story Narrative */}
            <CinematicScrollStory
              scrollProgress={scrollProgress}
              onAnalyzeClick={() => handleStartAnalysis()}
              onLoadPresetClick={handleLoadSamplePreset}
            />
          </div>
        )}

        {view === 'form' && (
          <ProjectForm
            initialData={currentInput}
            onSubmit={handleFormSubmit}
            onCancel={handleNavigateHome}
          />
        )}

        {view === 'analyzing' && currentInput && (
          <AnalysisAnimation
            input={currentInput}
            onComplete={handleAnalysisComplete}
          />
        )}

        {view === 'report' && currentReport && (
          <DecisionReport
            report={currentReport}
            onStartNewAnalysis={handleStartNewAnalysis}
          />
        )}
      </main>

      {/* Editorial Footer */}
      <Footer onStartAnalysis={() => handleStartAnalysis()} />
    </div>
  );
}

export default App;

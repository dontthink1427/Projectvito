import React, { useState } from 'react';
import type { DecisionReportData } from '../../types/analysis';
import { APP_CONFIG } from '../../config/branding';
import {
  Printer,
  Copy,
  Check,
  RotateCcw,
  Sparkles,
  ArrowRight,
  ShieldAlert,
  AlertTriangle,
  TestTube,
  Layers,
  FileText,
  Clock,
  CheckCircle2,
  XCircle,
  HelpCircle,
  ShieldCheck,
  Briefcase,
  Target,
  Compass,
} from 'lucide-react';
import { formatBudgetDisplay } from '../../utils/formatters';

interface DecisionReportProps {
  report: DecisionReportData;
  onStartNewAnalysis: () => void;
}

export const DecisionReport: React.FC<DecisionReportProps> = ({
  report,
  onStartNewAnalysis,
}) => {
  const [copied, setCopied] = useState(false);
  const verdictConfig = APP_CONFIG.verdicts[report.verdict];

  const handleCopySummary = () => {
    const textToCopy = `================================================================
[${APP_CONFIG.name.toUpperCase()} COMMERCIAL DECISION DOSSIER]
Project: ${report.input.title}
Archetype: ${report.archetype} | Date: ${report.createdAt} | ID: ${report.id}
================================================================

1. RECOMMENDED DECISION: ${verdictConfig.label} (${verdictConfig.title})
Confidence: ${report.confidenceScore}% (Confidence in recommendation based strictly on supplied information)
Scope Guidance: ${report.scopeBudgetRisk.scopeGuidance}

2. EXPLAINABLE VERDICT PILLARS
Top 3 Drivers:
${report.topDrivers.map((d, i) => `  ${i + 1}. ${d}`).join('\n')}

Biggest Unknown:
${report.biggestUnknown}

What Would Change the Verdict:
${report.whatWouldChangeVerdict}

Next Cheapest Proof:
${report.nextCheapestProof}

3. FINANCIAL EXPOSURE (SCENARIO ESTIMATE)
- Committed / Planned Budget: ${report.capitalAtRisk.committedOrPlannedBudget}
- Potential Additional Exposure: ${report.capitalAtRisk.potentialAdditionalExposure}
- Modeled Downside Exposure: ${report.capitalAtRisk.modeledDownsideExposure}
Note: ${report.capitalAtRisk.scenarioExplanation}
Opportunity Cost: ${report.capitalAtRisk.opportunityCost}

4. SCOPE / BUDGET REALISM
Status: ${report.scopeBudgetRisk.title} (Rating: ${report.scopeBudgetRisk.riskRating})
Guidance: ${report.scopeBudgetRisk.scopeGuidance}
${report.scopeBudgetRisk.summary}
Advisory: ${report.scopeBudgetRisk.advisoryNote}

5. EXECUTIVE ANALYSIS SUMMARY
${report.summary}

6. TOP FATAL RISK
${report.topRisk.title}
${report.topRisk.description}

7. PRE-INVESTMENT VALIDATION PLAN (${report.archetype} Tailored)
Title: ${report.validationPlan.title}
Objective: ${report.validationPlan.objective}
Target Audience: ${report.validationPlan.target}
Method: ${report.validationPlan.method}
Estimated Cost: ${report.validationPlan.cost} | Duration: ${report.validationPlan.time}
Commercial Commitment Needed: ${report.validationPlan.commercialCommitment}
Success Threshold (Proceed): ${report.validationPlan.successThreshold}
Stop Threshold (Halt/Reconsider): ${report.validationPlan.stopThreshold}

8. STRATEGIC BUILD VS BUY RATIONALE
${report.buildVsBuyRationale}

9. RECOMMENDED BUDGET RELEASE PLAN
- Release Now: ${report.budgetReleasePlan.releaseNow}
- Validation Budget: ${report.budgetReleasePlan.validationBudget}
- Remaining Staged Budget: ${report.budgetReleasePlan.remainingBudget}
Next Release Gate: ${report.budgetReleasePlan.nextReleaseCondition}
Rationale: ${report.budgetReleasePlan.rationale}
Milestones:
${report.budgetReleasePlan.stagingMilestones.map((m, i) => `  ${i + 1}. ${m}`).join('\n')}

10. AGENCY-READY PROJECT BRIEF
Summary: ${report.agencyBrief.projectSummary}
Business Objective: ${report.agencyBrief.businessObjective}
Must-Have Features: ${report.agencyBrief.mustHaveFeatures.join(', ')}
Nice-To-Have Features: ${report.agencyBrief.niceToHaveFeatures.join(', ')}
User Roles: ${report.agencyBrief.userRoles.join(', ')}
Missing Requirements to Scrutinize:
${report.agencyBrief.missingRequirements.map((r, i) => `  - ${r}`).join('\n')}
Recommended MVP Scope: ${report.agencyBrief.recommendedMVP}

11. IMMEDIATE ACTIONS THIS WEEK
${report.nextSteps.map((s, i) => `${i + 1}. ${s}`).join('\n')}

================================================================
Generated via ${APP_CONFIG.name} — ${APP_CONFIG.disclaimer}
================================================================`;

    navigator.clipboard.writeText(textToCopy);
    setCopied(true);
    setTimeout(() => setCopied(false), 2500);
  };

  return (
    <div className="min-h-screen py-16 px-6 sm:px-12 lg:px-24 bg-[#05070c] text-slate-100 relative print:bg-white print:text-black print:p-0">
      
      {/* Background ambient lighting */}
      <div className="fixed inset-0 bg-cyber-grid opacity-15 pointer-events-none print:hidden" />
      <div className="fixed top-1/4 right-1/4 w-[600px] h-[600px] bg-cyber-cyan/5 rounded-full blur-[160px] pointer-events-none print:hidden" />

      <div className="max-w-5xl mx-auto relative z-10 space-y-24">
        
        {/* Top Minimal Action Header */}
        <div className="flex flex-wrap items-center justify-between gap-4 pb-6 border-b border-white/[0.08] print:hidden">
          <div className="flex items-center space-x-3 text-xs font-mono text-slate-400">
            <span className="w-2 h-2 rounded-full bg-cyan-400" />
            <span className="text-white">PROJECTVETO // DECISION DOSSIER {report.id}</span>
            <span className="text-slate-500">[{report.archetype}]</span>
          </div>

          <div className="flex items-center space-x-4">
            <button
              onClick={handleCopySummary}
              className="inline-flex items-center space-x-2 text-xs font-mono text-slate-400 hover:text-white transition-colors"
            >
              {copied ? <Check className="w-3.5 h-3.5 text-emerald-400" /> : <Copy className="w-3.5 h-3.5 text-cyan-400" />}
              <span>{copied ? 'Copied Dossier' : 'Copy Brief'}</span>
            </button>

            <button
              onClick={() => window.print()}
              className="inline-flex items-center space-x-2 text-xs font-mono text-slate-400 hover:text-white transition-colors"
            >
              <Printer className="w-3.5 h-3.5 text-slate-400" />
              <span>Print / PDF Dossier</span>
            </button>

            <button
              onClick={onStartNewAnalysis}
              className="px-4 py-2 rounded-full text-xs font-mono font-bold text-black bg-white hover:bg-cyan-300 transition-colors"
            >
              Analyze Another Project
            </button>
          </div>
        </div>

        {/* 1. EDITORIAL HEADER & GIANT VERDICT */}
        <div className="space-y-8">
          <div className="flex items-center space-x-2 text-xs font-mono tracking-widest text-cyan-400 uppercase">
            <span>Commercial Decision Monograph</span>
            <span>&bull;</span>
            <span className="text-slate-400">Archetype: {report.archetype.replace('_', ' ')}</span>
          </div>

          <h1 className="text-4xl sm:text-6xl lg:text-7xl font-black tracking-tight text-white leading-[1.05] print:text-black">
            {report.input.title}
          </h1>

          <div className="flex flex-wrap items-center gap-4 text-xs font-mono text-slate-400 print:text-gray-600">
            <span>TYPE: {report.input.projectType.toUpperCase()}</span>
            <span>/</span>
            <span>TARGET: {report.input.targetAudience}</span>
            <span>/</span>
            <span>BUDGET TIER: {report.input.budget}</span>
            <span>/</span>
            <span>DATE: {report.createdAt}</span>
          </div>

          {/* Architectural Verdict Banner */}
          <div className="pt-6 pb-8 border-y border-white/[0.12] print:border-black space-y-2">
            <div className="text-xs font-mono tracking-widest text-slate-400 uppercase">
              RECOMMENDED DECISION
            </div>
            <div className={`text-5xl sm:text-7xl lg:text-8xl font-black tracking-tighter ${verdictConfig.textColor} print:text-black`}>
              {verdictConfig.label}
            </div>
            <div className="text-lg sm:text-xl font-light text-slate-200 print:text-gray-800">
              {verdictConfig.title} — {verdictConfig.shortDescription}
            </div>
          </div>
        </div>

        {/* 2. THE THREE HUGE KEY NUMBERS */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-12 border-b border-white/[0.08] pb-16 print:border-black">
          
          {/* STAT 1: COMMITTED / PLANNED BUDGET */}
          <div className="space-y-2">
            <span className="text-xs font-mono text-slate-500 uppercase tracking-wider block">
              COMMITTED / PLANNED BUDGET
            </span>
            <div className="text-5xl sm:text-6xl lg:text-7xl font-black tracking-tighter text-white print:text-black">
              {formatBudgetDisplay(report.capitalAtRisk.committedOrPlannedBudget)}
            </div>
            <p className="text-xs text-slate-400 font-light pt-1">
              Target development allocation specified by user.
            </p>
          </div>

          {/* STAT 2: DECISION CONFIDENCE */}
          <div className="space-y-2">
            <span className="text-xs font-mono text-slate-500 uppercase tracking-wider block">
              DECISION CONFIDENCE
            </span>
            <div className="text-5xl sm:text-6xl lg:text-7xl font-black tracking-tighter text-cyan-400 print:text-black">
              {report.confidenceScore}%
            </div>
            <p className="text-xs text-slate-400 font-light pt-1">
              Confidence in this recommendation based strictly on supplied project data.
            </p>
          </div>

          {/* STAT 3: SCOPE RISK */}
          <div className="space-y-2">
            <span className="text-xs font-mono text-slate-500 uppercase tracking-wider block">
              SCOPE REALISM
            </span>
            <div className={`text-5xl sm:text-6xl lg:text-7xl font-black tracking-tighter ${
              report.scopeBudgetRisk.riskRating === 'CRITICAL' || report.scopeBudgetRisk.riskRating === 'HIGH'
                ? 'text-rose-400'
                : report.scopeBudgetRisk.riskRating === 'MEDIUM'
                ? 'text-amber-400'
                : 'text-emerald-400'
            } print:text-black`}>
              {report.scopeBudgetRisk.riskRating}
            </div>
            <p className="text-xs text-slate-400 font-light pt-1">
              {report.scopeBudgetRisk.scopeGuidance}
            </p>
          </div>

        </div>

        {/* 3. EXPLAINABLE VERDICT PILLARS */}
        <div className="space-y-8 border-b border-white/[0.08] pb-16 print:border-black">
          <div>
            <span className="text-xs font-mono tracking-widest text-cyan-400 uppercase">
              Explainability Protocol
            </span>
            <h2 className="text-3xl sm:text-4xl font-black text-white mt-1 print:text-black">
              Why This Decision Was Reached
            </h2>
          </div>

          {/* Top 3 Drivers */}
          <div className="space-y-3">
            <span className="text-xs font-mono text-slate-500 uppercase block">
              TOP 3 DECISION DRIVERS:
            </span>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
              {report.topDrivers.map((driver, i) => (
                <div key={i} className="p-4 rounded-xl bg-white/[0.02] border border-white/[0.08] space-y-1.5">
                  <span className="text-xs font-mono text-cyan-400 font-bold">0{i + 1}</span>
                  <p className="text-sm text-slate-200 font-light leading-relaxed">
                    {driver}
                  </p>
                </div>
              ))}
            </div>
          </div>

          {/* Biggest Unknown & What Would Change Verdict */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 pt-2">
            <div className="p-5 rounded-xl bg-rose-500/5 border border-rose-500/20 space-y-2">
              <div className="flex items-center space-x-2 text-xs font-mono font-bold text-rose-400 uppercase">
                <HelpCircle className="w-4 h-4" />
                <span>BIGGEST UNKNOWN</span>
              </div>
              <p className="text-sm text-slate-200 font-light leading-relaxed">
                {report.biggestUnknown}
              </p>
            </div>

            <div className="p-5 rounded-xl bg-emerald-500/5 border border-emerald-500/20 space-y-2">
              <div className="flex items-center space-x-2 text-xs font-mono font-bold text-emerald-400 uppercase">
                <Compass className="w-4 h-4" />
                <span>WHAT WOULD CHANGE THE VERDICT</span>
              </div>
              <p className="text-sm text-slate-200 font-light leading-relaxed">
                {report.whatWouldChangeVerdict}
              </p>
            </div>
          </div>

          <div className="p-4 rounded-xl bg-white/[0.02] border border-white/[0.08] flex items-center justify-between text-xs font-mono">
            <span className="text-slate-400">NEXT CHEAPEST PROOF:</span>
            <span className="text-cyan-400 font-bold">{report.nextCheapestProof}</span>
          </div>
        </div>

        {/* 4. CAPITAL AT RISK (SCENARIO EXPOSURE MODELING) */}
        <div className="space-y-8 border-b border-white/[0.08] pb-16 print:border-black">
          <div>
            <span className="text-xs font-mono tracking-widest text-amber-400 uppercase">
              Financial Exposure Scenario
            </span>
            <h2 className="text-3xl sm:text-4xl font-black text-white mt-1 print:text-black">
              Capital Exposure Modeling
            </h2>
            <p className="text-xs text-slate-400 font-light mt-1">
              Separating committed project budget from potential scenario downside exposure.
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-3 gap-6">
            <div className="border-t border-white/20 pt-4 space-y-1">
              <span className="text-[11px] font-mono text-slate-500 uppercase">COMMITTED / PLANNED BUDGET</span>
              <div className="text-2xl font-black text-white print:text-black">
                {formatBudgetDisplay(report.capitalAtRisk.committedOrPlannedBudget)}
              </div>
              <p className="text-xs text-slate-400 font-light">Target development capital</p>
            </div>

            <div className="border-t border-amber-500/40 pt-4 space-y-1">
              <span className="text-[11px] font-mono text-amber-400 uppercase">POTENTIAL ADDITIONAL EXPOSURE</span>
              <div className="text-2xl font-black text-amber-400 print:text-black">
                {formatBudgetDisplay(report.capitalAtRisk.potentialAdditionalExposure)}
              </div>
              <p className="text-xs text-slate-400 font-light">Scope adjustments & revision scenario</p>
            </div>

            <div className="border-t border-cyan-400 pt-4 space-y-1">
              <span className="text-[11px] font-mono text-cyan-400 uppercase">MODELED DOWNSIDE EXPOSURE</span>
              <div className="text-2xl font-black text-white print:text-black">
                {formatBudgetDisplay(report.capitalAtRisk.modeledDownsideExposure)}
              </div>
              <p className="text-xs text-slate-400 font-light">Total potential capital at risk</p>
            </div>
          </div>

          <div className="p-4 rounded-xl bg-white/[0.02] border border-white/[0.08] text-xs text-slate-400 font-mono leading-relaxed print:border-gray-300 print:text-black">
            <span className="text-slate-300 font-semibold">Opportunity Cost: </span>
            {report.capitalAtRisk.opportunityCost}
            <div className="mt-2 text-[10px] text-slate-500">
              Note: {report.capitalAtRisk.scenarioExplanation}
            </div>
          </div>
        </div>

        {/* 5. SCOPE / BUDGET RISK EVALUATOR */}
        <div className={`space-y-4 border-l-2 ${
          report.scopeBudgetRisk.riskRating === 'CRITICAL' || report.scopeBudgetRisk.riskRating === 'HIGH'
            ? 'border-rose-500'
            : report.scopeBudgetRisk.riskRating === 'MEDIUM'
            ? 'border-amber-400'
            : 'border-emerald-400'
        } pl-8 py-2`}>
          <div className="flex items-center space-x-2 text-xs font-mono font-bold uppercase tracking-widest">
            <Briefcase className={`w-4 h-4 ${
              report.scopeBudgetRisk.riskRating === 'CRITICAL' || report.scopeBudgetRisk.riskRating === 'HIGH'
                ? 'text-rose-400'
                : 'text-emerald-400'
            }`} />
            <span className={
              report.scopeBudgetRisk.riskRating === 'CRITICAL' || report.scopeBudgetRisk.riskRating === 'HIGH'
                ? 'text-rose-400'
                : 'text-emerald-400'
            }>
              {report.scopeBudgetRisk.title} — {report.scopeBudgetRisk.scopeGuidance}
            </span>
          </div>

          <p className="text-base sm:text-lg text-slate-200 font-light leading-relaxed print:text-gray-800">
            {report.scopeBudgetRisk.summary}
          </p>

          {report.scopeBudgetRisk.mismatchRequirements.length > 0 && (
            <div className="pt-2 space-y-1">
              <span className="text-xs font-mono text-rose-400 font-semibold block">
                COMPONENTS CREATING BUDGET FRICTION:
              </span>
              <div className="flex flex-wrap gap-2 pt-1">
                {report.scopeBudgetRisk.mismatchRequirements.map((req, i) => (
                  <span key={i} className="px-2.5 py-1 rounded-md text-xs font-mono bg-rose-500/10 text-rose-300 border border-rose-500/20">
                    {req}
                  </span>
                ))}
              </div>
            </div>
          )}

          <p className="text-xs text-slate-400 font-mono pt-1 italic">
            Advisory: {report.scopeBudgetRisk.advisoryNote}
          </p>
        </div>

        {/* 6. EXECUTIVE ANALYSIS SUMMARY */}
        <div className="space-y-6 max-w-4xl border-t border-white/[0.08] pt-12 print:border-black">
          <div className="text-xs font-mono tracking-widest text-cyan-400 uppercase">
            Section 01 // Executive Analysis
          </div>
          <p className="text-xl sm:text-2xl font-light text-slate-200 leading-relaxed print:text-gray-900">
            {report.summary}
          </p>
        </div>

        {/* 7. TOP FATAL RISK */}
        <div className="space-y-4 max-w-4xl border-l-2 border-rose-500/80 pl-8 py-2">
          <div className="flex items-center space-x-2 text-xs font-mono font-bold text-rose-400 uppercase tracking-widest">
            <AlertTriangle className="w-4 h-4" />
            <span>TOP FATAL RISK DETECTED</span>
          </div>
          <h3 className="text-2xl sm:text-3xl font-black text-white print:text-black">
            {report.topRisk.title}
          </h3>
          <p className="text-base text-slate-300 font-light leading-relaxed print:text-gray-700">
            {report.topRisk.description}
          </p>
        </div>

        {/* 8. REAL ASSUMPTION ENGINE: EVIDENCE VS INFERENCE TRIAD */}
        <div className="space-y-8 border-t border-white/[0.08] pt-12 print:border-black">
          <div className="border-b border-white/[0.08] pb-4">
            <span className="text-xs font-mono tracking-widest text-slate-500 uppercase">
              Section 02 // Assumption Audit & Evidence Triad
            </span>
            <h2 className="text-3xl sm:text-4xl font-black text-white mt-1 print:text-black">
              Critical Assumptions: Evidence vs. Inference
            </h2>
            <p className="text-xs text-slate-400 font-light mt-1">
              Every critical conclusion explicitly distinguishes user-supplied facts from engine deductions and unverified unknowns.
            </p>
          </div>

          <div className="space-y-10 divide-y divide-white/[0.06] print:divide-gray-300">
            {report.assumptions.map((asm) => (
              <div key={asm.id} className="pt-8 space-y-4">
                <div className="flex flex-wrap items-center justify-between gap-2 font-mono text-xs">
                  <span className="px-2 py-0.5 rounded bg-white/10 text-cyan-400 border border-white/10 font-bold">
                    CATEGORY: {asm.category}
                  </span>
                  <span className={`font-bold ${asm.riskLevel === 'HIGH' ? 'text-rose-400' : 'text-amber-400'}`}>
                    RISK LEVEL: {asm.riskLevel}
                  </span>
                </div>

                <div className="text-xl sm:text-2xl font-bold text-white print:text-black">
                  “{asm.statement}”
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-6 text-xs sm:text-sm font-light text-slate-300">
                  <div className="space-y-1">
                    <span className="text-slate-500 font-mono text-xs block">WHY IT MATTERS:</span>
                    <p>{asm.whyItMatters}</p>
                  </div>
                  <div className="space-y-1">
                    <span className="text-rose-400 font-mono text-xs block">CONSEQUENCE IF WRONG:</span>
                    <p className="text-rose-200 print:text-red-700">{asm.failureConsequence}</p>
                  </div>
                </div>

                {/* The Evidence Triad */}
                <div className="grid grid-cols-1 md:grid-cols-3 gap-4 p-4 rounded-xl bg-white/[0.02] border border-white/[0.06] text-xs font-mono">
                  
                  {/* Pillar 1: User-Provided Evidence */}
                  <div className="space-y-1.5 border-r border-white/10 pr-2">
                    <span className="text-slate-400 uppercase font-bold flex items-center space-x-1">
                      <span className="w-1.5 h-1.5 rounded-full bg-slate-400" />
                      <span>USER-PROVIDED EVIDENCE</span>
                    </span>
                    <p className={asm.userProvidedEvidence.includes('None') ? 'text-slate-500 italic' : 'text-slate-300'}>
                      {asm.userProvidedEvidence}
                    </p>
                  </div>

                  {/* Pillar 2: System Inference */}
                  <div className="space-y-1.5 border-r border-white/10 px-2">
                    <span className="text-amber-400 uppercase font-bold flex items-center space-x-1">
                      <span className="w-1.5 h-1.5 rounded-full bg-amber-400" />
                      <span>SYSTEM INFERENCE</span>
                    </span>
                    <p className="text-slate-300">
                      {asm.systemInference}
                    </p>
                  </div>

                  {/* Pillar 3: Unknown / Needs Validation */}
                  <div className="space-y-1.5 pl-2">
                    <span className="text-cyan-400 uppercase font-bold flex items-center space-x-1">
                      <span className="w-1.5 h-1.5 rounded-full bg-cyan-400" />
                      <span>UNKNOWN / NEEDS VALIDATION</span>
                    </span>
                    <p className="text-slate-200">
                      {asm.unknownNeedsValidation}
                    </p>
                  </div>

                </div>
              </div>
            ))}
          </div>
        </div>

        {/* 9. PRE-INVESTMENT VALIDATION PLAN (PROJECT-TYPE AWARE) */}
        <div className="space-y-8 border-t border-cyan-400/40 pt-12 print:border-black">
          <div>
            <div className="flex items-center space-x-2 text-xs font-mono tracking-widest text-cyan-400 uppercase">
              <span>Section 03 // Pre-Investment Validation Plan</span>
              <span>&bull;</span>
              <span className="text-slate-400">Tailored for {report.archetype.replace('_', ' ')}</span>
            </div>
            <h2 className="text-3xl sm:text-5xl font-black text-white mt-1 print:text-black">
              {report.validationPlan.title}
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8 border-y border-white/[0.08] py-8 print:border-gray-300">
            <div className="space-y-2">
              <span className="text-xs font-mono text-slate-500 uppercase block">OBJECTIVE (WHAT TO PROVE)</span>
              <p className="text-base text-slate-200 font-light leading-relaxed">
                {report.validationPlan.objective}
              </p>
            </div>
            <div className="space-y-2">
              <span className="text-xs font-mono text-slate-500 uppercase block">TARGET TEST AUDIENCE</span>
              <p className="text-base text-slate-200 font-light leading-relaxed">
                {report.validationPlan.target}
              </p>
            </div>
          </div>

          <div className="space-y-2">
            <span className="text-xs font-mono text-slate-500 uppercase block">CONCRETE METHOD (PRACTICAL ACTION)</span>
            <p className="text-base text-slate-200 font-light leading-relaxed bg-white/[0.02] p-4 rounded-xl border border-white/[0.06]">
              {report.validationPlan.method}
            </p>
          </div>

          <div className="p-4 rounded-xl bg-cyan-950/20 border border-cyan-400/30 text-xs font-mono space-y-1">
            <span className="text-cyan-400 font-bold uppercase block">
              COMMERCIAL WILLINGNESS-TO-PAY CRITERIA FOR THIS ARCHETYPE:
            </span>
            <p className="text-cyan-200 text-sm">
              {report.validationPlan.commercialCommitment}
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-8 border-y border-white/[0.08] py-6 font-mono text-xs">
            <div>
              <span className="text-slate-500 block">ESTIMATED EXPERIMENT BUDGET:</span>
              <span className="text-xl font-bold text-emerald-400 mt-1 block">{report.validationPlan.cost}</span>
            </div>
            <div>
              <span className="text-slate-500 block">ESTIMATED DURATION:</span>
              <span className="text-xl font-bold text-white mt-1 block">{report.validationPlan.time}</span>
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8 pt-2">
            <div className="space-y-1.5 border-l-2 border-emerald-400 pl-4">
              <span className="text-xs font-mono font-bold text-emerald-400 uppercase">
                SUCCESS THRESHOLD (JUSTIFIES PROCEEDING TO DEV)
              </span>
              <p className="text-sm text-slate-300 font-light leading-relaxed">
                {report.validationPlan.successThreshold}
              </p>
            </div>

            <div className="space-y-1.5 border-l-2 border-rose-500 pl-4">
              <span className="text-xs font-mono font-bold text-rose-400 uppercase">
                STOP THRESHOLD (HALT CAPITAL, PIVOT, OR RECONSIDER)
              </span>
              <p className="text-sm text-slate-300 font-light leading-relaxed">
                {report.validationPlan.stopThreshold}
              </p>
            </div>
          </div>
        </div>

        {/* 10. STRATEGIC BUILD VS BUY VS MANUAL */}
        <div className="space-y-8 border-t border-white/[0.08] pt-12 print:border-black">
          <div>
            <span className="text-xs font-mono tracking-widest text-slate-500 uppercase">
              Section 04 // Strategic Tradeoffs
            </span>
            <h2 className="text-2xl sm:text-3xl font-black text-white mt-1 print:text-black">
              Custom Build vs. Existing Software vs. Manual Workflow
            </h2>
          </div>

          {/* Dynamic Project-Specific Rationale */}
          <div className="p-5 rounded-2xl bg-cyan-950/20 border border-cyan-400/30 text-sm text-cyan-200 font-light leading-relaxed">
            <span className="font-mono font-bold text-cyan-300 block mb-1 uppercase text-xs">
              Specific Recommendation Rationale for this Project:
            </span>
            {report.buildVsBuyRationale}
          </div>

          <div className="overflow-x-auto">
            <table className="w-full text-left text-xs sm:text-sm border-collapse">
              <thead>
                <tr className="border-b border-white/20 text-slate-400 font-mono">
                  <th className="py-4 pr-6">Dimension</th>
                  <th className="py-4 px-6 text-white font-bold">Custom Build</th>
                  <th className="py-4 px-6 text-cyan-400 font-bold">Existing Software</th>
                  <th className="py-4 pl-6 text-slate-300">Manual / No-Code</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-white/[0.06] font-light">
                {report.matrix.map((row, i) => (
                  <tr key={i}>
                    <td className="py-4 pr-6 font-mono font-medium text-white">{row.dimension}</td>
                    <td className="py-4 px-6 text-slate-300">{row.customBuild}</td>
                    <td className="py-4 px-6 text-slate-300">{row.existingSoftware}</td>
                    <td className="py-4 pl-6 text-slate-400">{row.manualWorkflow}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>

        {/* 11. AGENCY-READY PROJECT BRIEF */}
        <div className="space-y-8 border-t border-white/[0.08] pt-12 print:border-black">
          <div>
            <span className="text-xs font-mono tracking-widest text-cyan-400 uppercase">
              Section 05 // Agency-Ready Project Brief
            </span>
            <h2 className="text-3xl sm:text-4xl font-black text-white mt-1 print:text-black">
              Technical Discovery Specification
            </h2>
            <p className="text-sm text-slate-400 font-light mt-1">
              Structured brief ready for use by dev agencies and product studios for discovery calls and proposals.
            </p>
          </div>

          <div className="space-y-6 text-sm font-light leading-relaxed">
            
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6 border-b border-white/[0.06] pb-6">
              <div>
                <span className="text-xs font-mono text-slate-500 uppercase block mb-1">PROJECT SUMMARY</span>
                <p className="text-slate-200">{report.agencyBrief.projectSummary}</p>
              </div>
              <div>
                <span className="text-xs font-mono text-slate-500 uppercase block mb-1">BUSINESS OBJECTIVE</span>
                <p className="text-slate-200">{report.agencyBrief.businessObjective}</p>
              </div>
            </div>

            {/* Must Haves vs Nice to Haves */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6 border-b border-white/[0.06] pb-6">
              <div className="space-y-2">
                <span className="text-xs font-mono text-emerald-400 uppercase font-bold block">
                  MUST-HAVE FEATURES (PHASE 1 MVP)
                </span>
                <ul className="space-y-1 text-slate-300">
                  {report.agencyBrief.mustHaveFeatures.map((feat, i) => (
                    <li key={i} className="flex items-start space-x-2">
                      <span className="text-emerald-400 font-mono">&bull;</span>
                      <span>{feat}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="space-y-2">
                <span className="text-xs font-mono text-slate-400 uppercase font-bold block">
                  NICE-TO-HAVE (DEFER TO PHASE 2)
                </span>
                <ul className="space-y-1 text-slate-400">
                  {report.agencyBrief.niceToHaveFeatures.map((feat, i) => (
                    <li key={i} className="flex items-start space-x-2">
                      <span className="text-slate-500 font-mono">&bull;</span>
                      <span>{feat}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>

            {/* Roles, Technical Considerations & Missing Requirements */}
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6 border-b border-white/[0.06] pb-6">
              <div>
                <span className="text-xs font-mono text-slate-500 uppercase block mb-2">USER ROLES</span>
                <div className="space-y-1 text-xs font-mono text-slate-300">
                  {report.agencyBrief.userRoles.map((role, i) => (
                    <div key={i}>&gt; {role}</div>
                  ))}
                </div>
              </div>

              <div>
                <span className="text-xs font-mono text-slate-500 uppercase block mb-2">TECH CONSIDERATIONS</span>
                <div className="space-y-1 text-xs text-slate-300">
                  {report.agencyBrief.technicalConsiderations.map((tc, i) => (
                    <div key={i}>&bull; {tc}</div>
                  ))}
                </div>
              </div>

              <div>
                <span className="text-xs font-mono text-amber-400 uppercase block mb-2">MISSING REQUIREMENTS</span>
                <div className="space-y-1 text-xs text-amber-200">
                  {report.agencyBrief.missingRequirements.map((mr, i) => (
                    <div key={i}>! {mr}</div>
                  ))}
                </div>
              </div>
            </div>

            {/* Recommended MVP Scope */}
            <div className="p-4 rounded-xl bg-white/[0.02] border border-white/[0.08]">
              <span className="text-xs font-mono text-cyan-400 uppercase font-bold block mb-1">
                RECOMMENDED LOCKED MVP SCOPE FOR PROPOSAL:
              </span>
              <p className="text-sm text-slate-200">{report.agencyBrief.recommendedMVP}</p>
            </div>

          </div>
        </div>

        {/* 12. RECOMMENDED BUDGET RELEASE PLAN */}
        <div className="space-y-8 border-t border-white/[0.08] pt-12 print:border-black">
          <div>
            <span className="text-xs font-mono tracking-widest text-emerald-400 uppercase">
              Section 06 // Staged Capital Release Plan
            </span>
            <h2 className="text-3xl sm:text-4xl font-black text-white mt-1 print:text-black">
              Recommended Budget Release
            </h2>
            <p className="text-sm text-slate-400 font-light mt-1">
              Staged spending recommendation gated strictly on passing the stated validation milestone.
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-3 gap-6">
            <div className="p-5 rounded-2xl bg-white/[0.02] border border-white/[0.08] space-y-1">
              <span className="text-xs font-mono text-slate-400 block">RELEASE NOW</span>
              <div className="text-2xl font-black text-white print:text-black">
                {report.budgetReleasePlan.releaseNow}
              </div>
              <p className="text-xs text-slate-500">Initial capital deployment</p>
            </div>

            <div className="p-5 rounded-2xl bg-white/[0.02] border border-white/[0.08] space-y-1">
              <span className="text-xs font-mono text-cyan-400 block">VALIDATION BUDGET</span>
              <div className="text-2xl font-black text-cyan-400 print:text-black">
                {report.budgetReleasePlan.validationBudget}
              </div>
              <p className="text-xs text-slate-500">Dedicated experiment allocation</p>
            </div>

            <div className="p-5 rounded-2xl bg-white/[0.02] border border-white/[0.08] space-y-1">
              <span className="text-xs font-mono text-emerald-400 block">REMAINING STAGED CAPITAL</span>
              <div className="text-2xl font-black text-emerald-400 print:text-black">
                {formatBudgetDisplay(report.budgetReleasePlan.remainingBudget)}
              </div>
              <p className="text-xs text-slate-500">Preserved until gate clears</p>
            </div>
          </div>

          <div className="p-4 rounded-xl bg-white/[0.02] border border-white/[0.08] text-xs font-mono space-y-1">
            <span className="text-cyan-400 font-bold uppercase block">NEXT CAPITAL RELEASE CONDITION:</span>
            <p className="text-slate-200">{report.budgetReleasePlan.nextReleaseCondition}</p>
          </div>

          <div className="space-y-2">
            <span className="text-xs font-mono text-slate-500 uppercase block">STAGING GATES & MILESTONES:</span>
            <div className="space-y-2 font-mono text-xs">
              {report.budgetReleasePlan.stagingMilestones.map((stg, i) => (
                <div key={i} className="p-3 rounded-lg bg-white/[0.02] border border-white/[0.06] text-slate-300">
                  {stg}
                </div>
              ))}
            </div>
            <p className="text-xs text-slate-400 font-light pt-2 italic">
              Note: {report.budgetReleasePlan.rationale}
            </p>
          </div>
        </div>

        {/* 13. WHAT THIS DECISION PROCESS PROTECTS */}
        <div className="space-y-8 border-t border-white/[0.08] pt-12 print:border-black">
          <div>
            <span className="text-xs font-mono tracking-widest text-slate-500 uppercase">
              Section 07 // Governance & Protection
            </span>
            <h2 className="text-2xl sm:text-3xl font-black text-white mt-1 print:text-black">
              What This Decision Process Protects
            </h2>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 text-xs font-mono">
            {[
              'Avoid premature custom software engineering',
              'Reduce unmonitored scope expansion',
              'Identify budget-complexity mismatches',
              'Rigorously compare custom build vs. commercial SaaS',
              'Clarify essential requirements for developer RFP',
              'Find the cheapest empirical test for core uncertainty',
              'Generate an agency-ready technical discovery brief',
            ].map((prot, i) => (
              <div key={i} className="p-3.5 rounded-xl bg-white/[0.02] border border-white/[0.06] text-slate-300 flex items-start space-x-2">
                <CheckCircle2 className="w-4 h-4 text-cyan-400 flex-shrink-0 mt-0.5" />
                <span>{prot}</span>
              </div>
            ))}
          </div>
        </div>

        {/* 14. IMMEDIATE ACTION MANDATE */}
        <div className="space-y-8 border-t-2 border-white pt-12 pb-12 print:border-black">
          <div className="space-y-2">
            <span className="text-xs font-mono tracking-widest text-cyan-400 uppercase">
              Section 08 // Immediate Directives
            </span>
            <h2 className="text-3xl sm:text-4xl font-black text-white print:text-black">
              Action Mandate for This Week
            </h2>
          </div>

          <div className="space-y-6">
            {report.nextSteps.map((step, i) => (
              <div key={i} className="flex items-start space-x-4">
                <span className="text-sm font-mono text-cyan-400 pt-0.5">0{i + 1}</span>
                <p className="text-base sm:text-lg font-light text-slate-200 leading-relaxed print:text-black">
                  {step}
                </p>
              </div>
            ))}
          </div>

          {/* Bottom Actions */}
          <div className="pt-12 flex flex-col sm:flex-row items-center gap-4 print:hidden">
            <button
              onClick={onStartNewAnalysis}
              className="w-full sm:w-auto px-8 py-4 rounded-full font-bold text-sm text-black bg-white hover:bg-cyan-300 transition-colors flex items-center justify-center space-x-2"
            >
              <span>Analyze Another Project</span>
              <ArrowRight className="w-4 h-4" />
            </button>

            <button
              onClick={() => window.print()}
              className="w-full sm:w-auto px-6 py-4 rounded-full font-mono text-xs text-slate-400 hover:text-white border border-white/20 transition-colors"
            >
              Print / Save PDF Dossier
            </button>
          </div>
        </div>

      </div>
    </div>
  );
};

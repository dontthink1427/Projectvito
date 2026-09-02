import React, { useState } from 'react';
import type { ProjectInput, ProjectType, BudgetTier } from '../../types/analysis';
import { PRESET_DEMOS, type PresetDemo } from '../../data/presets';
import { Sparkles, ArrowRight, ArrowLeft, Lightbulb, AlertCircle } from 'lucide-react';
import { APP_CONFIG } from '../../config/branding';

interface ProjectFormProps {
  initialData?: ProjectInput;
  onSubmit: (data: ProjectInput) => void;
  onCancel: () => void;
}

const PROJECT_TYPES: ProjectType[] = [
  'Website',
  'Mobile App',
  'SaaS',
  'Internal Tool',
  'Custom Software',
  'New Feature',
  'Other',
];

const BUDGET_TIERS: BudgetTier[] = [
  'Under ₹50,000',
  '₹50,000–₹2 lakh',
  '₹2–₹5 lakh',
  '₹5–₹10 lakh',
  '₹10 lakh+',
];

export const ProjectForm: React.FC<ProjectFormProps> = ({
  initialData,
  onSubmit,
  onCancel,
}) => {
  const [formData, setFormData] = useState<ProjectInput>(
    initialData || {
      title: '',
      projectType: 'SaaS',
      budget: '₹2–₹5 lakh',
      targetAudience: '',
      problem: '',
      alternatives: '',
      customJustification: '',
      features: '',
      monetizationOrSavings: '',
      failureConditions: '',
    }
  );

  const [validationError, setValidationError] = useState<string | null>(null);

  const handleApplyPreset = (preset: PresetDemo) => {
    setFormData({ ...preset.data });
    setValidationError(null);
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!formData.title.trim()) {
      setValidationError('Please specify what you are planning to build (project title or concept).');
      return;
    }
    if (!formData.targetAudience.trim()) {
      setValidationError('Please specify who the target customer/user is.');
      return;
    }
    if (!formData.problem.trim() || formData.problem.trim().length < 15) {
      setValidationError('Please describe the problem you are solving in at least a short sentence.');
      return;
    }
    if (!formData.alternatives.trim()) {
      setValidationError('Please describe what people or businesses currently do instead.');
      return;
    }
    if (!formData.customJustification.trim()) {
      setValidationError('Please explain why you believe a custom solution is necessary.');
      return;
    }
    if (!formData.features.trim()) {
      setValidationError('Please list the most important features planned for this build.');
      return;
    }
    if (!formData.monetizationOrSavings.trim()) {
      setValidationError('Please describe how this project will make or save money.');
      return;
    }
    if (!formData.failureConditions.trim()) {
      setValidationError('Please describe what would make this project a failure.');
      return;
    }

    setValidationError(null);
    onSubmit(formData);
  };

  return (
    <div className="min-h-screen py-24 px-6 sm:px-12 lg:px-24 bg-[#05070c] relative">
      <div className="max-w-4xl mx-auto space-y-12">
        
        {/* Navigation bar */}
        <div className="flex items-center justify-between font-mono text-xs text-slate-400 pb-4 border-b border-white/[0.08]">
          <button
            type="button"
            onClick={onCancel}
            className="flex items-center space-x-2 text-slate-400 hover:text-white transition-colors"
          >
            <ArrowLeft className="w-4 h-4" />
            <span>RETURN TO OVERVIEW</span>
          </button>
          <span className="text-cyan-400">STAGE 01 // COMMERCIAL INTAKE</span>
        </div>

        {/* Header */}
        <div className="space-y-4">
          <span className="text-xs font-mono tracking-widest text-cyan-400 uppercase">
            Pre-Project Interrogation Protocol
          </span>
          <h1 className="text-4xl sm:text-5xl lg:text-6xl font-black tracking-tight text-white leading-tight">
            Interrogate Your Project Plan
          </h1>
          <p className="text-base sm:text-lg text-slate-300 font-light max-w-2xl leading-relaxed">
            Answer the 10 commercial evaluation questions below. The {APP_CONFIG.name} engine will stress-test your assumptions, calculate exposed capital, and evaluate scope realism before you hire developers.
          </p>
        </div>

        {/* 1-Click Preset Bar */}
        <div className="p-6 rounded-2xl bg-white/[0.02] border border-white/[0.1] space-y-4">
          <div className="flex items-center space-x-2 text-xs font-mono text-slate-300">
            <Lightbulb className="w-4 h-4 text-cyan-400" />
            <span className="font-semibold uppercase tracking-wider">Quick Load Commercial Case Studies (1-Click Test)</span>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3">
            {PRESET_DEMOS.map((preset) => (
              <button
                key={preset.id}
                type="button"
                onClick={() => handleApplyPreset(preset)}
                className="p-3.5 text-left rounded-xl bg-obsidian-900/80 border border-white/10 hover:border-cyan-400/60 transition-all group"
              >
                <div className="flex items-center justify-between mb-1">
                  <span className="text-[10px] font-mono font-bold px-1.5 py-0.5 rounded bg-white/10 text-slate-300">
                    {preset.badge}
                  </span>
                  <span className="text-[10px] font-mono text-cyan-400 group-hover:underline">
                    Load
                  </span>
                </div>
                <div className="text-xs font-bold text-white group-hover:text-cyan-400 transition-colors line-clamp-1">
                  {preset.label}
                </div>
                <div className="text-[11px] text-slate-400 font-light mt-1 line-clamp-2 leading-relaxed">
                  {preset.summary}
                </div>
              </button>
            ))}
          </div>
        </div>

        {/* 10-Question Form */}
        <form onSubmit={handleSubmit} className="space-y-10 border-t border-white/[0.08] pt-8">
          
          {/* Question 1: Planning to build */}
          <div className="space-y-2">
            <label className="block text-sm font-bold text-white tracking-wide">
              1. What are you planning to build? <span className="text-rose-400">*</span>
            </label>
            <p className="text-xs text-slate-400 font-light">
              Working name, app concept, or executive product summary.
            </p>
            <textarea
              rows={2}
              value={formData.title}
              onChange={(e) => setFormData({ ...formData, title: e.target.value })}
              placeholder="e.g. Custom appointment management & consultation portal for multi-specialty aesthetic clinics..."
              className="w-full px-4 py-3 rounded-xl bg-white/[0.03] border border-white/10 text-white placeholder-slate-600 focus:outline-none focus:border-cyan-400 transition-colors text-sm"
              required
            />
          </div>

          {/* Question 2: Project Type & Question 3: Budget */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            
            {/* Question 2 */}
            <div className="space-y-2">
              <label className="block text-sm font-bold text-white tracking-wide">
                2. What type of project is this? <span className="text-rose-400">*</span>
              </label>
              <div className="grid grid-cols-2 gap-2">
                {PROJECT_TYPES.map((t) => (
                  <button
                    key={t}
                    type="button"
                    onClick={() => setFormData({ ...formData, projectType: t })}
                    className={`py-2.5 px-3 rounded-xl text-xs font-medium border text-center transition-all ${
                      formData.projectType === t
                        ? 'border-cyan-400 bg-cyan-400/10 text-cyan-300 font-bold'
                        : 'border-white/10 bg-white/[0.02] text-slate-400 hover:text-white'
                    }`}
                  >
                    {t}
                  </button>
                ))}
              </div>
            </div>

            {/* Question 3 */}
            <div className="space-y-2">
              <label className="block text-sm font-bold text-white tracking-wide">
                3. Estimated budget? <span className="text-rose-400">*</span>
              </label>
              <div className="space-y-2">
                {BUDGET_TIERS.map((b) => (
                  <button
                    key={b}
                    type="button"
                    onClick={() => setFormData({ ...formData, budget: b })}
                    className={`w-full py-2.5 px-4 rounded-xl text-xs font-medium border text-left flex items-center justify-between transition-all ${
                      formData.budget === b
                        ? 'border-indigo-400 bg-indigo-500/10 text-indigo-200 font-bold'
                        : 'border-white/10 bg-white/[0.02] text-slate-400 hover:text-white'
                    }`}
                  >
                    <span>{b}</span>
                    {formData.budget === b && <span className="w-2 h-2 rounded-full bg-indigo-400" />}
                  </button>
                ))}
              </div>
            </div>

          </div>

          {/* Question 4: Target User */}
          <div className="space-y-2">
            <label className="block text-sm font-bold text-white tracking-wide">
              4. Who is the target customer/user? <span className="text-rose-400">*</span>
            </label>
            <p className="text-xs text-slate-400 font-light">
              Be specific about job roles, organizational profile, or user segments. (Avoid writing "everyone").
            </p>
            <input
              type="text"
              value={formData.targetAudience}
              onChange={(e) => setFormData({ ...formData, targetAudience: e.target.value })}
              placeholder="e.g. Independent aesthetic clinic owners with 3 to 10 consultation rooms and front-desk staff..."
              className="w-full px-4 py-3 rounded-xl bg-white/[0.03] border border-white/10 text-white placeholder-slate-600 focus:outline-none focus:border-cyan-400 transition-colors text-sm"
              required
            />
          </div>

          {/* Question 5: Problem */}
          <div className="space-y-2">
            <label className="block text-sm font-bold text-white tracking-wide">
              5. What problem does it solve? <span className="text-rose-400">*</span>
            </label>
            <p className="text-xs text-slate-400 font-light">
              What specific friction, delay, or financial loss do users experience today?
            </p>
            <textarea
              rows={3}
              value={formData.problem}
              onChange={(e) => setFormData({ ...formData, problem: e.target.value })}
              placeholder="e.g. Front-desk staff lose 4 hours daily manually rescheduling appointments via WhatsApp and telephone, leading to double-bookings..."
              className="w-full px-4 py-3 rounded-xl bg-white/[0.03] border border-white/10 text-white placeholder-slate-600 focus:outline-none focus:border-cyan-400 transition-colors text-sm"
              required
            />
          </div>

          {/* Question 6: Current alternatives */}
          <div className="space-y-2">
            <label className="block text-sm font-bold text-white tracking-wide">
              6. What do people currently do instead? <span className="text-rose-400">*</span>
            </label>
            <p className="text-xs text-slate-400 font-light">
              Current workarounds, manual routines, spreadsheets, or existing commercial apps used right now.
            </p>
            <textarea
              rows={2}
              value={formData.alternatives}
              onChange={(e) => setFormData({ ...formData, alternatives: e.target.value })}
              placeholder="e.g. Google Calendar, paper registers, WhatsApp chat threads, or generic free calendar tools..."
              className="w-full px-4 py-3 rounded-xl bg-white/[0.03] border border-white/10 text-white placeholder-slate-600 focus:outline-none focus:border-cyan-400 transition-colors text-sm"
              required
            />
          </div>

          {/* Question 7: Custom necessity */}
          <div className="space-y-2">
            <label className="block text-sm font-bold text-white tracking-wide">
              7. Why is a custom solution necessary? <span className="text-rose-400">*</span>
            </label>
            <p className="text-xs text-slate-400 font-light">
              Why can't this be solved by buying off-the-shelf software or using no-code automations?
            </p>
            <textarea
              rows={3}
              value={formData.customJustification}
              onChange={(e) => setFormData({ ...formData, customJustification: e.target.value })}
              placeholder="e.g. Existing tools take high commissions, don't allow white-label clinic branding, and lack direct integration with our local SMS & UPI payment gateway..."
              className="w-full px-4 py-3 rounded-xl bg-white/[0.03] border border-white/10 text-white placeholder-slate-600 focus:outline-none focus:border-cyan-400 transition-colors text-sm"
              required
            />
          </div>

          {/* Question 8: Features */}
          <div className="space-y-2">
            <label className="block text-sm font-bold text-white tracking-wide">
              8. What are the most important features? <span className="text-rose-400">*</span>
            </label>
            <p className="text-xs text-slate-400 font-light">
              List the primary features planned for Version 1 (comma-separated or lines).
            </p>
            <textarea
              rows={3}
              value={formData.features}
              onChange={(e) => setFormData({ ...formData, features: e.target.value })}
              placeholder="e.g. Patient self-booking portal, staff rota calendar, automated SMS/WhatsApp alerts, UPI payment gateway, doctor consultation notes, patient history ledger..."
              className="w-full px-4 py-3 rounded-xl bg-white/[0.03] border border-white/10 text-white placeholder-slate-600 focus:outline-none focus:border-cyan-400 transition-colors text-sm"
              required
            />
          </div>

          {/* Question 9: Monetization or Savings */}
          <div className="space-y-2">
            <label className="block text-sm font-bold text-white tracking-wide">
              9. How will the project make or save money? <span className="text-rose-400">*</span>
            </label>
            <p className="text-xs text-slate-400 font-light">
              Describe the financial model: direct subscriptions, transaction cuts, internal labor hours saved, or penalty avoidance.
            </p>
            <textarea
              rows={2}
              value={formData.monetizationOrSavings}
              onChange={(e) => setFormData({ ...formData, monetizationOrSavings: e.target.value })}
              placeholder="e.g. Saves front-desk staff 20 hours/week and reduces no-show patient cancellations from 22% down to 8%..."
              className="w-full px-4 py-3 rounded-xl bg-white/[0.03] border border-white/10 text-white placeholder-slate-600 focus:outline-none focus:border-cyan-400 transition-colors text-sm"
              required
            />
          </div>

          {/* Question 10: What would make this project a failure? */}
          <div className="space-y-2">
            <label className="block text-sm font-bold text-white tracking-wide">
              10. What would make this project a failure? <span className="text-rose-400">*</span>
            </label>
            <p className="text-xs text-slate-400 font-light">
              What outcome or behavioral reaction would signify that the investment was wasted?
            </p>
            <textarea
              rows={2}
              value={formData.failureConditions}
              onChange={(e) => setFormData({ ...formData, failureConditions: e.target.value })}
              placeholder="e.g. Patients ignore the web portal and continue calling the clinic front-desk directly on telephone..."
              className="w-full px-4 py-3 rounded-xl bg-white/[0.03] border border-white/10 text-white placeholder-slate-600 focus:outline-none focus:border-cyan-400 transition-colors text-sm"
              required
            />
          </div>

          {/* Validation Alert */}
          {validationError && (
            <div className="p-4 rounded-xl bg-rose-500/10 border border-rose-500/30 flex items-center space-x-3 text-sm text-rose-300">
              <AlertCircle className="w-5 h-5 text-rose-400 flex-shrink-0" />
              <span>{validationError}</span>
            </div>
          )}

          {/* Action Row */}
          <div className="pt-6 flex flex-col sm:flex-row items-center justify-between gap-4 border-t border-white/[0.08]">
            <button
              type="button"
              onClick={onCancel}
              className="w-full sm:w-auto px-6 py-3 rounded-full text-xs font-mono text-slate-400 hover:text-white transition-colors"
            >
              Cancel & Return
            </button>

            <button
              type="submit"
              className="w-full sm:w-auto px-9 py-4 rounded-full font-bold text-sm text-black bg-white hover:bg-cyan-300 hover:shadow-glow-cyan transition-all transform active:scale-95 flex items-center justify-center space-x-2"
            >
              <Sparkles className="w-4 h-4 text-black" />
              <span>Run Veto Commercial Analysis</span>
              <ArrowRight className="w-4 h-4" />
            </button>
          </div>

        </form>

      </div>
    </div>
  );
};

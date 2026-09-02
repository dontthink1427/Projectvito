/**
 * Centralized Branding Configuration for ProjectVeto.
 * To rebrand the product, update APP_NAME and related metadata below.
 */

export const APP_CONFIG = {
  name: 'ProjectVeto',
  shortName: 'Veto',
  version: '2.4.0',
  tagline: 'Before you spend. Know what could break.',
  subheadline: 'ProjectVeto helps you identify the risky assumptions behind a digital project before you spend money building it.',
  promise: 'Before you spend money building it, find out what could make it fail.',
  finalCta: "Don't validate the dream. Challenge the decision.",
  disclaimer: 'Decision Analysis — based on project information provided. Not financial or formal legal advice.',
  
  audiences: [
    'Web development agencies',
    'Software development agencies',
    'Product studios',
    'Small businesses planning custom software',
    'Founders about to hire developers',
  ],

  verdicts: {
    BUILD: {
      id: 'BUILD',
      label: 'BUILD',
      title: 'Full Custom Build Justified',
      shortDescription: 'The core problem is verified, existing off-the-shelf tools have critical gaps, and custom engineering delivers defensible ROI.',
      accentColor: '#10b981', // emerald
      glowClass: 'shadow-glow-emerald',
      bgBadge: 'bg-emerald-500/10 text-emerald-400 border-emerald-500/30',
      badgeBorder: 'border-emerald-500/40',
      textColor: 'text-emerald-400',
    },
    TEST_FIRST: {
      id: 'TEST_FIRST',
      label: 'TEST FIRST',
      title: 'Halt Full Dev — Run Cheap Test',
      shortDescription: 'Too many unverified high-risk assumptions. Spending money on code now risks wasting capital on the wrong feature set.',
      accentColor: '#f59e0b', // amber
      glowClass: 'shadow-glow-amber',
      bgBadge: 'bg-amber-500/10 text-amber-400 border-amber-500/30',
      badgeBorder: 'border-amber-500/40',
      textColor: 'text-amber-400',
    },
    BUY_EXISTING: {
      id: 'BUY_EXISTING',
      label: 'BUY / USE EXISTING',
      title: 'Use Existing Software Solutions',
      shortDescription: 'Mature off-the-shelf software or SaaS tools already handle >80% of required workflows for a fraction of the custom dev cost.',
      accentColor: '#00f5ff', // cyan
      glowClass: 'shadow-glow-cyan',
      bgBadge: 'bg-cyan-500/10 text-cyan-400 border-cyan-500/30',
      badgeBorder: 'border-cyan-500/40',
      textColor: 'text-cyan-400',
    },
    DO_NOT_SPEND_YET: {
      id: 'DO_NOT_SPEND_YET',
      label: 'DO NOT SPEND YET',
      title: 'Do Not Spend Capital Yet',
      shortDescription: 'Unclear problem definition, weak customer pain urgency, or severe budget-scope mismatch. High probability of complete capital loss.',
      accentColor: '#f43f5e', // rose
      glowClass: 'shadow-glow-rose',
      bgBadge: 'bg-rose-500/10 text-rose-400 border-rose-500/30',
      badgeBorder: 'border-rose-500/40',
      textColor: 'text-rose-400',
    },
  },
} as const;

export type VerdictType = keyof typeof APP_CONFIG.verdicts;

import type {
  ProjectInput,
  BudgetTier,
  DecisionReportData,
  VerdictKey,
  ProjectArchetype,
  CriticalAssumption,
  CapitalAtRisk,
  ScopeBudgetRisk,
  PreInvestmentValidationPlan,
  BuildVsBuyComparison,
  AgencyReadyBrief,
  BudgetReleasePlan,
} from '../types/analysis';

interface TokenSearchCorpus {
  text: string;
  tokens: Set<string>;
  has: (term: string) => boolean;
  hasAll: (...terms: string[]) => boolean;
  hasAny: (...terms: string[]) => boolean;
  countMatching: (terms: string[]) => number;
}

function buildTokenSearchCorpus(input: ProjectInput): TokenSearchCorpus {
  const text = `${input.title} ${input.problem} ${input.alternatives} ${input.customJustification} ${input.features} ${input.monetizationOrSavings} ${input.failureConditions}`.toLowerCase();
  const words = text.split(/[^a-z0-9\-]+/);
  const tokens = new Set<string>(words.filter((w) => w.length > 0));

  const has = (term: string): boolean => {
    const t = term.toLowerCase();
    if (t.includes(' ')) {
      return text.includes(t);
    }
    return tokens.has(t) || text.includes(t);
  };

  const hasAll = (...terms: string[]): boolean => terms.every(has);
  const hasAny = (...terms: string[]): boolean => terms.some(has);
  const countMatching = (terms: string[]): number => terms.filter(has).length;

  return { text, tokens, has, hasAll, hasAny, countMatching };
}

/**
 * ProjectVeto Core Decision Engine.
 * Implements a strict decision hierarchy:
 * 1. DO NOT SPEND YET (Critical blockers, severe budget-scope contradictions, or complete lack of validated problem basis)
 * 2. BUY / USE EXISTING (Standard commodity workflows where custom development introduces redundant maintenance)
 * 3. TEST FIRST (Potentially viable, but demand, habit migration, or pricing assumptions remain unverified)
 * 4. BUILD (Strong evidence that problem, user, scope, budget, and non-standard technical constraint are validated)
 */
export function analyzeProject(input: ProjectInput): DecisionReportData {
  const corpus = buildTokenSearchCorpus(input);
  const { budget, projectType } = input;

  // 1. Archetype Classification (General structural domain)
  const archetype = classifyArchetype(input, corpus);

  // 2. Parse feature list
  const featureList = input.features
    .split(/[,;\n]+/)
    .map((f) => f.trim())
    .filter((f) => f.length > 2);

  // 3. Technical Complexity Vector Scoring (10 general subsystems)
  const detectedSubsystems = evaluateTechnicalSubsystems(corpus);
  const complexityCount = detectedSubsystems.length;

  // 4. Evaluate Scope-Budget Realism & Mismatch
  const scopeBudgetRisk = evaluateScopeBudgetRisk(input, featureList, detectedSubsystems);

  // 5. Evaluate Commodity SaaS Overlap (Generic workflow patterns)
  const isCommodityWorkflow = checkCommodityOverlap(corpus);

  // 6. Evaluate Non-Standard / Proprietary Technical Constraints
  const hasProprietaryTechnicalConstraint = checkProprietaryTechnicalConstraint(corpus, input.customJustification);

  // 7. Evaluate Problem Urgency & Specificity
  const isSeverelyVagueOrSpeculative = checkVaguenessOrSpeculation(input, corpus);

  // 8. Information Completeness Index (for Evidence-Calibrated Confidence)
  const completenessIndex = evaluateInformationCompleteness(input);

  // =================================================================
  // STRICT DECISION HIERARCHY RESOLUTION
  // =================================================================
  let verdict: VerdictKey;
  let verdictReasonCategory: 'CRITICAL_MISMATCH' | 'VAGUE_SPECULATIVE' | 'COMMODITY_SAAS' | 'UNTESTED_ASSUMPTIONS' | 'VALIDATED_BUILD';

  // PRIORITY 1: DO NOT SPEND YET
  // Triggered by critical budget-scope contradiction or severe lack of commercial problem basis
  if (scopeBudgetRisk.hasMismatch && scopeBudgetRisk.riskRating === 'CRITICAL') {
    verdict = 'DO_NOT_SPEND_YET';
    verdictReasonCategory = 'CRITICAL_MISMATCH';
  } else if (isSeverelyVagueOrSpeculative) {
    verdict = 'DO_NOT_SPEND_YET';
    verdictReasonCategory = 'VAGUE_SPECULATIVE';
  }
  // PRIORITY 2: BUY / USE EXISTING
  // Standard commodity workflows where custom development is redundant and ungrounded
  else if (isCommodityWorkflow && !hasProprietaryTechnicalConstraint) {
    verdict = 'BUY_EXISTING';
    verdictReasonCategory = 'COMMODITY_SAAS';
  }
  // PRIORITY 4: BUILD (Checked before Test First only when strong evidence is present)
  // Reserved strictly for projects with validated problem, clear audience, adequate budget, and proven technical necessity
  else if (
    hasProprietaryTechnicalConstraint &&
    scopeBudgetRisk.riskRating !== 'HIGH' &&
    input.customJustification.trim().length > 40 &&
    input.problem.trim().length > 30 &&
    completenessIndex >= 70
  ) {
    verdict = 'BUILD';
    verdictReasonCategory = 'VALIDATED_BUILD';
  }
  // PRIORITY 3: TEST FIRST
  // Potentially viable project with manageable scope, but critical demand, habit adoption, or commercial willingness-to-pay are unproven
  else {
    verdict = 'TEST_FIRST';
    verdictReasonCategory = 'UNTESTED_ASSUMPTIONS';
  }

  // =================================================================
  // CONFIDENCE SCORE CALCULATION
  // Reflects confidence in the RECOMMENDATION based on evidence,
  // NOT confidence that the project will succeed.
  // =================================================================
  let confidenceScore = 80;
  if (verdict === 'DO_NOT_SPEND_YET') {
    if (verdictReasonCategory === 'CRITICAL_MISMATCH') {
      // Obvious blocker with clear evidence = high confidence in "do not spend"
      confidenceScore = Math.min(94, 85 + Math.round(complexityCount * 1.5));
    } else {
      // Vague project with many unknowns = moderate confidence
      confidenceScore = Math.max(56, 52 + Math.round(completenessIndex * 0.2));
    }
  } else if (verdict === 'BUY_EXISTING') {
    // Clear commodity workflow with established software alternatives = high confidence
    confidenceScore = Math.min(93, 84 + Math.round(completenessIndex * 0.1));
  } else if (verdict === 'BUILD') {
    // Verified technical constraint + clear scope + budget coherence = strong confidence
    confidenceScore = Math.min(90, 80 + Math.round(completenessIndex * 0.12));
  } else {
    // TEST_FIRST: Confidence scales with information completeness
    confidenceScore = Math.min(86, Math.max(68, 62 + Math.round(completenessIndex * 0.24)));
  }

  // Risk Index (Operational & Capital downside index)
  const riskIndex =
    verdict === 'BUILD' ? 32 :
    verdict === 'BUY_EXISTING' ? 56 :
    verdict === 'TEST_FIRST' ? 76 : 94;

  // Subsystem Generators
  const capitalAtRisk = calculateCapitalAtRisk(input);
  const validationPlan = buildValidationPlan(input, verdict, archetype, verdictReasonCategory, scopeBudgetRisk);
  const assumptions = extractAssumptions(input, verdict, archetype, scopeBudgetRisk);
  const matrix = buildMatrix(input, verdict, archetype);
  const buildVsBuyRationale = generateBuildVsBuyRationale(input, verdict, archetype, isCommodityWorkflow, hasProprietaryTechnicalConstraint);
  const agencyBrief = generateAgencyBrief(input, featureList, detectedSubsystems, archetype);
  const budgetReleasePlan = generateBudgetReleasePlan(input, verdict, capitalAtRisk, validationPlan);
  const topRisk = generateTopRisk(verdict, input, archetype, verdictReasonCategory);
  const summary = generateSummary(verdict, input, archetype, verdictReasonCategory, scopeBudgetRisk);
  const nextSteps = generateNextSteps(verdict, input, archetype, validationPlan, verdictReasonCategory);

  // Explainability Pillars
  const { topDrivers, biggestUnknown, whatWouldChangeVerdict, nextCheapestProof } =
    generateExplainablePillars(verdict, input, archetype, validationPlan, verdictReasonCategory, scopeBudgetRisk);

  return {
    id: `PV-${Math.random().toString(36).substring(2, 8).toUpperCase()}`,
    createdAt: new Date().toLocaleDateString('en-US', {
      month: 'short',
      day: 'numeric',
      year: 'numeric',
    }),
    input,
    archetype,
    verdict,
    confidenceScore,
    riskIndex,
    summary,
    topRisk,
    topDrivers,
    biggestUnknown,
    whatWouldChangeVerdict,
    nextCheapestProof,
    capitalAtRisk,
    scopeBudgetRisk,
    assumptions,
    validationPlan,
    matrix,
    buildVsBuyRationale,
    agencyBrief,
    budgetReleasePlan,
    nextSteps,
  };
}

/**
 * Classify project into generic commercial archetype
 */
function classifyArchetype(input: ProjectInput, corpus: TokenSearchCorpus): ProjectArchetype {
  if (
    corpus.hasAny('client', 'agency', 'proposal') ||
    input.projectType === 'Website'
  ) {
    return 'AGENCY_CLIENT';
  }

  if (
    corpus.hasAny('hardware', 'serial', 'controller', 'air-gapped', 'compliance audit', 'iso', 'as9100')
  ) {
    return 'ENTERPRISE_SYSTEM';
  }

  if (
    (corpus.has('driver') && corpus.has('merchant')) ||
    (corpus.has('buyer') && corpus.has('seller')) ||
    corpus.hasAny('marketplace', 'two-sided', 'dispatch network')
  ) {
    return 'MARKETPLACE';
  }

  if (
    input.projectType === 'Internal Tool' ||
    corpus.hasAny('staff', 'internal operations', 'employee', 'warehouse')
  ) {
    return 'B2B_INTERNAL';
  }

  if (
    input.projectType === 'SaaS' ||
    corpus.hasAny('subscription', '/month', 'b2b software')
  ) {
    return 'CONSUMER_SAAS';
  }

  return 'CONSUMER_STARTUP';
}

/**
 * Evaluates technical complexity across 10 general subsystems
 */
function evaluateTechnicalSubsystems(corpus: TokenSearchCorpus): string[] {
  const subsystems: string[] = [];

  if (corpus.hasAny('real-time', 'websocket', 'live', 'sync')) {
    subsystems.push('Real-time synchronization');
  }
  if (corpus.hasAny('gps', 'location', 'mapping', 'routing', 'dispatch')) {
    subsystems.push('Location & routing engine');
  }
  if (corpus.hasAny('payment', 'wallet', 'escrow', 'payout', 'billing', 'upi')) {
    subsystems.push('Financial & wallet infrastructure');
  }
  if (corpus.hasAny('chat', 'video', 'audio', 'calling', 'feed')) {
    subsystems.push('Rich communication & media');
  }
  if (corpus.hasAny('ai', 'machine learning', 'sentiment', 'nlp', 'algorithm')) {
    subsystems.push('Intelligent / AI processing');
  }
  if (corpus.hasAny('multi-tenant', 'driver app', 'merchant portal', 'admin panel', 'roles')) {
    subsystems.push('Multi-role architecture');
  }
  if (corpus.hasAny('hardware', 'serial', 'controller', 'rs-232', 'air-gapped', 'iot')) {
    subsystems.push('Hardware / protocol interfacing');
  }
  if (corpus.has('marketplace') || (corpus.has('buyer') && corpus.has('seller')) || (corpus.has('merchant') && corpus.has('driver'))) {
    subsystems.push('Two-sided marketplace network');
  }
  if (corpus.hasAny('audit trail', 'tamper', 'iso', 'compliance', 'regulatory')) {
    subsystems.push('Compliance & audit vault');
  }
  if (corpus.hasAny('analytics', 'reporting', 'export', 'dashboard')) {
    subsystems.push('Reporting & administrative infrastructure');
  }

  return subsystems;
}

/**
 * Evaluates whether scope is realistic relative to budget
 */
function evaluateScopeBudgetRisk(
  input: ProjectInput,
  featureList: string[],
  detectedSubsystems: string[]
): ScopeBudgetRisk {
  const complexityCount = detectedSubsystems.length;
  const featureCount = featureList.length;

  // Micro budget: Under ₹50,000
  if (input.budget === 'Under ₹50,000') {
    if (complexityCount >= 2 || featureCount >= 4 || input.projectType === 'Mobile App') {
      return {
        hasMismatch: true,
        riskRating: 'CRITICAL',
        title: 'CRITICAL BUDGET–SCOPE MISMATCH',
        summary: `Your stated requirements specify ${featureCount} feature modules with ${complexityCount} complex technical systems (${detectedSubsystems.slice(0, 3).join(', ')}), but your budget is Under ₹50,000. In commercial software engineering, native applications or multi-role systems cannot be engineered and stabilized on this budget.`,
        scopeGuidance: 'HIGH — scope requires reduction before development.',
        mismatchRequirements: detectedSubsystems.length > 0 ? detectedSubsystems : featureList.slice(0, 4),
        advisoryNote: 'Severe underfunding detected. Custom development cannot proceed under these parameters. Strip requirements to a non-code pilot or single basic workflow.',
      };
    }
  }

  // Low budget: ₹50,000–₹2 lakh
  if (input.budget === '₹50,000–₹2 lakh') {
    if (complexityCount >= 3 || featureCount >= 6) {
      return {
        hasMismatch: true,
        riskRating: 'CRITICAL',
        title: 'CRITICAL BUDGET–SCOPE MISMATCH',
        summary: `The feature inventory includes ${complexityCount} advanced subsystems (${detectedSubsystems.slice(0, 3).join(', ')}). Commercial agencies require significantly higher capital to build and test this depth of functionality. Attempting custom builds at this price point leads to stalled, buggy, or abandoned code.`,
        scopeGuidance: 'HIGH — scope requires reduction before development.',
        mismatchRequirements: detectedSubsystems,
        advisoryNote: 'Budget appears potentially insufficient for stated feature density. Requires professional quotation; expect agencies to quote 3x to 5x this allocation.',
      };
    }
    if (complexityCount >= 2) {
      return {
        hasMismatch: true,
        riskRating: 'HIGH',
        title: 'POTENTIAL BUDGET–SCOPE FRICTION',
        summary: `Your requirements include multiple technical subsystems (${detectedSubsystems.slice(0, 2).join(', ')}). While a rudimentary prototype might fit the upper end of ₹2 lakh, post-launch bug fixes and server setup will exceed this allocation.`,
        scopeGuidance: 'HIGH — scope requires reduction before development.',
        mismatchRequirements: detectedSubsystems,
        advisoryNote: 'Scope must be reduced to an absolute single-workflow MVP before transferring developer retainers.',
      };
    }
  }

  // Moderate budget: ₹2–₹5 lakh
  if (input.budget === '₹2–₹5 lakh') {
    if (complexityCount >= 5) {
      return {
        hasMismatch: true,
        riskRating: 'HIGH',
        title: 'BUDGET–SCOPE MISMATCH',
        summary: `The project attempts to combine ${complexityCount} complex systems (${detectedSubsystems.slice(0, 4).join(', ')}) in Version 1. This level of architectural surface area usually exhausts ₹2–₹5 lakh during initial integration testing.`,
        scopeGuidance: 'HIGH — scope requires reduction before development.',
        mismatchRequirements: detectedSubsystems.slice(0, 3),
        advisoryNote: 'Likely high complexity. Recommend aggressively cutting non-essential modules to preserve budget for post-launch stabilization.',
      };
    }
    if (complexityCount >= 2) {
      return {
        hasMismatch: false,
        riskRating: 'MEDIUM',
        title: 'SCOPE AND BUDGET: MODERATE COMPLEXITY',
        summary: `The proposed scope contains advanced capabilities (${detectedSubsystems.slice(0, 2).join(', ')}), but the budget tier (${input.budget}) provides room for an initial milestone deliverable if scope boundaries are strictly locked.`,
        scopeGuidance: 'MEDIUM — scope may be manageable with explicit boundaries.',
        mismatchRequirements: [],
        advisoryNote: 'Lock scope strictly to the core MVP before contract signing to prevent natural scope expansion.',
      };
    }
  }

  // High budget: ₹5–₹10 lakh or ₹10 lakh+
  if (complexityCount >= 4) {
    return {
      hasMismatch: false,
      riskRating: 'MEDIUM',
      title: 'SCOPE AND BUDGET: HIGH COMPLEXITY (FUNDED)',
      summary: `The feature inventory contains multiple advanced subsystems (${detectedSubsystems.slice(0, 3).join(', ')}). The budget allocation (${input.budget}) provides sufficient capital for professional development, but execution must be staged in phased milestones.`,
      scopeGuidance: 'MEDIUM — scope may be manageable with explicit boundaries.',
      mismatchRequirements: [],
      advisoryNote: 'Stage contracts into measurable technical deliverables to prevent milestone slippage.',
    };
  }

  return {
    hasMismatch: false,
    riskRating: 'LOW',
    title: 'SCOPE AND BUDGET: REASONABLY BOUNDED',
    summary: `The proposed scope and budget tier (${input.budget}) appear reasonably aligned for an initial milestone deliverable.`,
    scopeGuidance: 'LOW — scope appears reasonably bounded.',
    mismatchRequirements: [],
    advisoryNote: 'Ensure written acceptance criteria are agreed upon before transferring development deposits.',
  };
}

/**
 * Checks for standard commodity workflow overlap
 */
function checkCommodityOverlap(corpus: TokenSearchCorpus): boolean {
  const commoditySignals = [
    'appointment', 'calendar', 'booking', 'salon', 'clinic', 'dentist',
    'reschedule', 'store', 'shop', 'ecommerce', 'catalog', 'crm', 'ticketing',
    'support ticket', 'invoicing', 'standard form'
  ];
  return corpus.countMatching(commoditySignals) >= 2;
}

/**
 * Checks for genuine non-standard technical / compliance constraint
 */
function checkProprietaryTechnicalConstraint(corpus: TokenSearchCorpus, justification: string): boolean {
  const specificSignals = [
    'hardware', 'serial', 'rs-232', 'rs232', 'controller', 'air-gapped',
    'iot', 'plc', 'scada', 'firmware', 'as9100', 'tamper-evident', 'cryptographic audit',
    'telemetry parsing', 'legacy protocol'
  ];
  return corpus.countMatching(specificSignals) >= 2 && justification.trim().length > 30;
}

/**
 * Checks for extreme vagueness, speculative ideas, or lack of defined user
 */
function checkVaguenessOrSpeculation(input: ProjectInput, corpus: TokenSearchCorpus): boolean {
  const audience = input.targetAudience.toLowerCase().trim();

  if (audience === 'everyone' || audience.includes('all people') || audience.length < 12) {
    return true;
  }
  if (input.problem.trim().length < 25) {
    return true;
  }
  const vagueSignals = ['everyone', 'all people', 'revolutionary', 'zen', 'mindful', 'viral', 'cool idea', 'hangout'];
  return corpus.countMatching(vagueSignals) >= 2;
}

/**
 * Evaluates information completeness (0 to 100)
 */
function evaluateInformationCompleteness(input: ProjectInput): number {
  let score = 20;

  if (input.title.trim().length > 15) score += 10;
  if (input.targetAudience.trim().length > 25 && !input.targetAudience.toLowerCase().includes('everyone')) score += 15;
  if (input.problem.trim().length > 40) score += 15;
  if (input.alternatives.trim().length > 25 && !input.alternatives.toLowerCase().includes('none')) score += 15;
  if (input.customJustification.trim().length > 35) score += 15;
  if (input.monetizationOrSavings.trim().length > 25) score += 10;

  return Math.min(100, score);
}

const CAPITAL_EXPOSURE_BY_TIER: Record<BudgetTier, Omit<CapitalAtRisk, 'scenarioExplanation'>> = {
  'Under ₹50,000': {
    committedOrPlannedBudget: '₹40,000',
    potentialAdditionalExposure: '₹25,000 – ₹40,000',
    modeledDownsideExposure: '₹65,000 – ₹80,000',
    opportunityCost: '6–8 weeks spent managing code attempts that could be tested on standard manual tools.',
  },
  '₹50,000–₹2 lakh': {
    committedOrPlannedBudget: '₹1,50,000',
    potentialAdditionalExposure: '₹75,000 – ₹1,25,000',
    modeledDownsideExposure: '₹2,25,000 – ₹2,75,000',
    opportunityCost: '2–3 months of founder time spent troubleshooting builds instead of customer acquisition.',
  },
  '₹2–₹5 lakh': {
    committedOrPlannedBudget: '₹3,50,000',
    potentialAdditionalExposure: '₹1,70,000 – ₹2,70,000',
    modeledDownsideExposure: '₹5,20,000 – ₹6,20,000',
    opportunityCost: '3–4 months of operational focus and internal review bandwidth.',
  },
  '₹5–₹10 lakh': {
    committedOrPlannedBudget: '₹7,50,000',
    potentialAdditionalExposure: '₹3,50,000 – ₹6,00,000',
    modeledDownsideExposure: '₹11,00,000 – ₹13,50,000',
    opportunityCost: '4–6 months of capital allocation that could fund direct sales or proven acquisition channels.',
  },
  '₹10 lakh+': {
    committedOrPlannedBudget: '₹15,00,000+',
    potentialAdditionalExposure: '₹7,50,000 – ₹13,00,000',
    modeledDownsideExposure: '₹22,50,000 – ₹28,00,000+',
    opportunityCost: '6–9 months of executive management, agency retainer lock-in, and infrastructure burn.',
  },
};

function calculateCapitalAtRisk(input: ProjectInput): CapitalAtRisk {
  const tierData = CAPITAL_EXPOSURE_BY_TIER[input.budget] || CAPITAL_EXPOSURE_BY_TIER['₹2–₹5 lakh'];

  return {
    ...tierData,
    scenarioExplanation: 'Scenario estimate based on typical custom software rework and scope expansion patterns. Not a financial forecast or audited spending guarantee.',
  };
}

function extractAssumptions(
  input: ProjectInput,
  verdict: VerdictKey,
  archetype: ProjectArchetype,
  scopeRisk: ScopeBudgetRisk
): CriticalAssumption[] {
  const altText = input.alternatives.trim();
  const altHasData = altText.length > 20 && !altText.toLowerCase().includes('none');

  const justText = input.customJustification.trim();
  const justHasData = justText.length > 25;

  const failText = input.failureConditions.trim();
  const failHasData = failText.length > 20;

  const monText = input.monetizationOrSavings.trim();
  const monHasData = monText.length > 20;

  return [
    {
      id: 'asm-demand',
      category: 'DEMAND',
      statement: `Target users (${input.targetAudience.slice(0, 45)}...) experience severe enough friction from "${input.problem.slice(0, 45)}..." that they will abandon current routines.`,
      riskLevel: verdict === 'DO_NOT_SPEND_YET' ? 'HIGH' : 'MEDIUM',
      whyItMatters: 'If friction is perceived as tolerable, habit inertia wins and users revert to familiar workarounds.',
      failureConsequence: 'Zero organic active usage despite full development expenditure.',
      userProvidedEvidence: altHasData
        ? `User states current workarounds: "${input.alternatives.slice(0, 70)}...".`
        : 'None provided in submission (alternatives field was vague or empty).',
      systemInference: altHasData
        ? 'Users currently have established working habits. Custom software must deliver immediate, obvious operational relief to displace them.'
        : 'INSUFFICIENT EVIDENCE TO QUANTIFY — submission lacks concrete baseline data on current user workarounds.',
      unknownNeedsValidation: 'Whether target users actively seek an alternative or simply tolerate their existing workflow.',
    },
    {
      id: 'asm-wtp',
      category: 'WILLINGNESS TO PAY',
      statement: `The commercial mechanism ("${input.monetizationOrSavings.slice(0, 50)}...") will generate sustained revenue or quantifiable cost savings that justify the project capital.`,
      riskLevel: verdict === 'DO_NOT_SPEND_YET' || verdict === 'TEST_FIRST' ? 'HIGH' : 'LOW',
      whyItMatters: 'Positive verbal feedback does not equal commercial commitment. Unfunded demand leads to negative ROI.',
      failureConsequence: 'Inability to recover development capital, resulting in net financial loss.',
      userProvidedEvidence: monHasData
        ? `User states: "${input.monetizationOrSavings.slice(0, 70)}...".`
        : 'None provided in submission (monetization/savings field was brief).',
      systemInference: monHasData
        ? `Economic hypothesis is articulated, but requires commercial validation under ${archetype} transaction dynamics.`
        : 'INSUFFICIENT EVIDENCE TO QUANTIFY — financial return is hypothetical with zero user-supplied transaction evidence.',
      unknownNeedsValidation: 'Whether customers will sign a paid pilot or enter card details when presented with a live invoice.',
    },
    {
      id: 'asm-scope',
      category: 'SCOPE',
      statement: `The stated feature set ("${input.features.slice(0, 50)}...") represents a cohesive Version 1 scope without speculative additions.`,
      riskLevel: scopeRisk.hasMismatch ? 'HIGH' : 'MEDIUM',
      whyItMatters: 'An unconstrained feature inventory increases edge-case complexity and scheduling risk during development.',
      failureConsequence: 'Development delays that exhaust the planned budget before core workflows reach production stability.',
      userProvidedEvidence: `User listed features: "${input.features.slice(0, 70)}...".`,
      systemInference: scopeRisk.hasMismatch
        ? `Scope complexity is incompatible with budget allocation (${input.budget}). Scope must be reduced before any development.`
        : 'Scope appears bounded to core workflows, though written acceptance criteria remain required.',
      unknownNeedsValidation: 'Which single core workflow users would pay or adopt immediately.',
    },
    {
      id: 'asm-budget',
      category: 'BUDGET',
      statement: `The planned budget (${input.budget}) is sufficient to reach production stability, launch, and absorb post-launch adjustments.`,
      riskLevel: scopeRisk.hasMismatch ? 'HIGH' : 'LOW',
      whyItMatters: 'Custom software projects frequently encounter unforeseen technical edge cases during testing and integration.',
      failureConsequence: 'Project stalls before launch when development funds are exhausted, leaving an unusable codebase.',
      userProvidedEvidence: `User selected budget bracket: ${input.budget}.`,
      systemInference: scopeRisk.hasMismatch
        ? 'CRITICAL BUDGET MISMATCH: Stated requirements exceed realistic agency delivery rates for this budget tier.'
        : 'Budget provides reasonable baseline if scope is frozen to milestone deliverables.',
      unknownNeedsValidation: 'REQUIRES PROFESSIONAL QUOTE / VALIDATION with fixed milestone deliverables before contracts are signed.',
    },
    {
      id: 'asm-comp',
      category: 'COMPETITION / ALTERNATIVES',
      statement: `Existing off-the-shelf software or no-code tools cannot be configured to solve the essential workflow.`,
      riskLevel: verdict === 'BUY_EXISTING' ? 'HIGH' : 'LOW',
      whyItMatters: 'If commercial tools can solve the primary problem, custom code introduces redundant maintenance liabilities.',
      failureConsequence: 'Spending development capital to recreate standard features that commercial tools maintain and update.',
      userProvidedEvidence: justHasData
        ? `User states custom rationale: "${input.customJustification.slice(0, 70)}...".`
        : 'None provided in submission (custom justification was brief).',
      systemInference: verdict === 'BUY_EXISTING'
        ? 'The described problem aligns with standard commercial SaaS capabilities; custom development is an unnecessary expense.'
        : 'Proprietary technical or compliance constraints appear to warrant custom architecture if proven.',
      unknownNeedsValidation: 'Direct comparison against top commercial tools on the primary workflow.',
    },
  ];
}

/**
 * Build validation plan that directly follows the verdict
 */
function buildValidationPlan(
  input: ProjectInput,
  verdict: VerdictKey,
  archetype: ProjectArchetype,
  reasonCategory: string,
  scopeRisk: ScopeBudgetRisk
): PreInvestmentValidationPlan {
  // 1. DO NOT SPEND YET: Focus is scope reduction & problem verification
  if (verdict === 'DO_NOT_SPEND_YET') {
    if (reasonCategory === 'CRITICAL_MISMATCH') {
      return {
        title: 'Scope Reduction to 1 Core Workflow & Manual Smoke Test',
        objective: 'Determine whether a stripped-down, single-feature version of this concept has viable demand before allocating development capital.',
        target: '5 to 10 prospective target users directly experiencing the core problem.',
        method: 'Strip away all complex subsystems. Create a simple 1-workflow manual process (e.g. using existing spreadsheets, WhatsApp, or a simple form) to deliver the primary value proposition by hand.',
        cost: '₹0 – ₹2,500 (Zero software engineering capital)',
        time: '7 business days',
        commercialCommitment: 'Obtain at least 3 users who complete the single manual workflow and express willingness to pay for continuation.',
        successThreshold: 'Users demonstrate active, repeated engagement with the stripped manual workflow without requiring complex automation.',
        stopThreshold: 'Users show no interest in the core value proposition, proving that adding complex features would not solve the underlying lack of demand.',
      };
    }
    return {
      title: 'Problem Severity Discovery Sprint (15 Cold Interviews)',
      objective: 'Determine whether target users experience genuine monetary or time loss, or if the concept is a casual idea that will not sustain commercial adoption.',
      target: '15 individuals strictly fitting the target user profile who have no personal connection to the founder.',
      method: 'Conduct structured 20-minute phone interviews asking only about past behavior and actual money spent trying to solve this issue over the past 6 months. Do NOT pitch the app idea.',
      cost: '₹0 (Direct phone or in-person outreach)',
      time: '10 business days',
      commercialCommitment: 'Verify that target users currently spend real money or significant weekly hours struggling with this specific friction.',
      successThreshold: 'At least 8 of 15 interviewees confirm active time/money loss and unprompted ask when a solution will be available.',
      stopThreshold: 'Interviewees state their current routine is "good enough" or state they would only use an app if it is completely free.',
    };
  }

  // 2. BUY / USE EXISTING: Focus is commercial software benchmark
  if (verdict === 'BUY_EXISTING') {
    return {
      title: '48-Hour Off-The-Shelf Software Feature-Gap Benchmark',
      objective: 'Verify whether mature commercial software can satisfy the essential daily workflows without writing any custom code.',
      target: 'Operational staff, managers, and 5 active end users.',
      method: 'Sign up for free trial accounts on the top 2 commercial platforms in this category. Configure live workflows and test transactions using no-code webhooks for notifications.',
      cost: '₹0 – ₹2,500 (Free trial periods + basic automation webhook)',
      time: '3 business days (12 hours total setup and trial)',
      commercialCommitment: 'Obtain written agreement from team operators that commercial software fulfills daily operational needs.',
      successThreshold: 'At least 1 commercial platform successfully fulfills 85%+ of daily operational needs with negligible staff training.',
      stopThreshold: 'All evaluated commercial tools fail a non-negotiable legal, data compliance, or integration requirement that makes operational adoption impossible.',
    };
  }

  // 3. BUILD: Focus is controlled technical implementation with milestone gates
  if (verdict === 'BUILD') {
    return {
      title: '5-Day Technical Architecture Spike (Protocol Handshake)',
      objective: `Prove that the proprietary technical constraint ("${input.customJustification.slice(0, 50)}...") can exchange data reliably before signing a full application contract.`,
      target: 'IT Security Director, lead technical engineer, and 1 production data source / machine controller.',
      method: 'Commission a focused 5-day technical spike strictly to build the single protocol connector script. Do NOT build UI, auth, or database wrappers.',
      cost: '₹15,000 – ₹25,000 (Technical spike stipend)',
      time: '5 business days',
      commercialCommitment: 'Formal technical feasibility sign-off and steering committee milestone approval.',
      successThreshold: '100% reliable protocol data handshake across test cycles without security leaks, plus compliance sign-off.',
      stopThreshold: 'API or controller limitations require deep reverse engineering that increases estimated build costs beyond economic viability.',
    };
  }

  // 4. TEST FIRST: Focus is verifying the specific commercial uncertainty
  if (archetype === 'MARKETPLACE') {
    return {
      title: 'Dual-Sided Concierge Transaction Pilot',
      objective: 'Prove that both sides of the marketplace will complete transactions through the service before building native apps.',
      target: '5 supply-side participants and 15 demand-side customers in one concentrated geographic area.',
      method: 'Run a manual concierge pilot using simple tools (shared spreadsheet, WhatsApp business group, manual payment links) to fulfill 20 real transactions from start to finish.',
      cost: '₹3,000 – ₹8,000 (Local outreach + trial software)',
      time: '10 to 14 business days',
      commercialCommitment: 'Obtain real transactions from both sides with platform fee retained from both participants.',
      successThreshold: 'At least 15 completed transactions with positive retention feedback from both sides and zero transaction subsidies.',
      stopThreshold: 'Either side drops out after transaction #1, or supply participants demand unsustainable subsidies to stay active.',
    };
  }

  return {
    title: 'Pre-Investment Concierge Smoke Screen Pilot',
    objective: `Verify whether target users (${input.targetAudience.slice(0, 35)}...) will commit to the service outcome before spending ${input.budget} on code.`,
    target: '10 qualified prospective customers who actively suffer from the problem today.',
    method: 'Create a 1-page proposition or manual concierge service that promises the exact outcome of the proposed software. Personally execute the workflow by hand behind the scenes.',
    cost: '₹2,500 – ₹5,000 (Basic domain/landing page or modest test)',
    time: '7 to 10 business days',
    commercialCommitment: 'Obtain paid pre-orders, paid pilot trials, or signed letters of intent.',
    successThreshold: 'At least 5 real users complete the transaction manually and express verifiable willingness to pay to continue.',
    stopThreshold: 'Fewer than 2 prospective users engage, or target users refuse to share necessary data when asked to transition away from their existing free workaround.',
  };
}

function buildMatrix(
  input: ProjectInput,
  verdict: VerdictKey,
  archetype: ProjectArchetype
): BuildVsBuyComparison[] {
  return [
    {
      dimension: 'Upfront Capital Commitment',
      customBuild: `${input.budget} initial quote (+ scope adjustments)`,
      existingSoftware: 'Subscription fees (REQUIRES COMMERCIAL QUOTE / VALIDATION)',
      manualWorkflow: '₹0 capital expenditure',
      recommendedColumn: verdict === 'BUILD' ? 'custom' : verdict === 'BUY_EXISTING' ? 'existing' : 'manual',
    },
    {
      dimension: 'Time to Live Value',
      customBuild: 'Requires custom development cycle (weeks to months)',
      existingSoftware: 'Configuration and integration (days to weeks)',
      manualWorkflow: 'Immediate (today)',
      recommendedColumn: verdict === 'BUILD' ? 'custom' : 'existing',
    },
    {
      dimension: 'Ongoing Maintenance & Patches',
      customBuild: 'You own all bug fixes, security updates, and hosting',
      existingSoftware: 'Vendor manages infrastructure and security patches',
      manualWorkflow: 'Human operational effort required',
      recommendedColumn: verdict === 'BUILD' ? 'custom' : 'existing',
    },
    {
      dimension: 'Customization Depth',
      customBuild: 'Tailored to proprietary internal requirements',
      existingSoftware: 'Constrained to vendor UI & roadmap settings',
      manualWorkflow: 'Flexible but difficult to scale beyond initial volume',
      recommendedColumn: verdict === 'BUILD' ? 'custom' : verdict === 'TEST_FIRST' ? 'manual' : 'existing',
    },
    {
      dimension: 'Operational Complexity',
      customBuild: 'High: requires tech support and release management',
      existingSoftware: 'Low to Moderate: depends on configuration',
      manualWorkflow: 'Moderate: error-prone if transaction volume grows',
      recommendedColumn: verdict === 'BUILD' ? 'custom' : 'existing',
    },
  ];
}

function generateBuildVsBuyRationale(
  input: ProjectInput,
  verdict: VerdictKey,
  archetype: ProjectArchetype,
  isCommodity: boolean,
  hasProprietary: boolean
): string {
  if (verdict === 'BUILD') {
    return `Custom engineering is justified for "${input.title}". The technical requirement involves non-standard constraints that commercial tools fail to satisfy. However, custom development should be restricted strictly to the proprietary protocol or workflow layer, using standard APIs for authentication and billing.`;
  }
  if (verdict === 'BUY_EXISTING') {
    return `Strong veto on custom development. Commercial software already exists that handles the standard workflows described in "${input.title}". Spending ${input.budget} to recreate commodity capabilities introduces ongoing maintenance liabilities without delivering competitive differentiation. Evaluate commercial tools first and redeploy capital toward sales or marketing.`;
  }
  if (verdict === 'DO_NOT_SPEND_YET') {
    return `Neither custom build nor paid enterprise software is recommended at this stage. There is either a critical budget-scope mismatch or an unvalidated problem basis. Spending capital now represents premature financial commitment.`;
  }
  return `Custom development is premature for "${input.title}". While custom software could deliver a tailored experience, the underlying habit adoption and commercial willingness-to-pay assumptions remain unverified. A manual concierge pilot allows you to validate demand and identify the true must-have feature set before signing developer contracts.`;
}

function generateAgencyBrief(
  input: ProjectInput,
  featureList: string[],
  complexSubsystems: string[],
  archetype: ProjectArchetype
): AgencyReadyBrief {
  const mustHaves = featureList.slice(0, Math.min(3, featureList.length));
  const niceToHaves = featureList.slice(3);

  return {
    projectSummary: `A targeted digital system to address "${input.problem.slice(0, 90)}..." for ${input.targetAudience.slice(0, 80)}.`,
    businessObjective: `Commercial objective: ${input.monetizationOrSavings.slice(0, 100)}.`,
    targetUsers: input.targetAudience,
    coreProblem: input.problem,
    mustHaveFeatures: mustHaves.length > 0 ? mustHaves : ['Core user authentication', 'Primary workflow execution form', 'Automated status notification'],
    niceToHaveFeatures: niceToHaves.length > 0 ? niceToHaves : ['Advanced reporting & analytics', 'Multi-role sub-accounts', 'Automated data exports'],
    userRoles: ['Primary End User', 'System Administrator / Staff Manager'],
    successMetrics: [
      `Value realization: "${input.monetizationOrSavings.slice(0, 60)}..."`,
      'Active workflow completion without reversion to previous manual workarounds',
      'Zero critical data loss or workflow breakdown during pilot operating cycle',
    ],
    technicalConsiderations: [
      `Target architecture: ${input.projectType}`,
      `Detected subsystems: ${complexSubsystems.join(', ') || 'Standard web application'}`,
      'Required compliance, database security, and cloud backup standards',
    ],
    knownRisks: [
      `Primary failure mode flagged: "${input.failureConditions.slice(0, 75)}..."`,
      'Scope expansion during design and sprint planning',
      'Integration delay with third-party APIs or legacy systems',
    ],
    missingRequirements: [
      'Comprehensive data dictionary and database entity-relationship diagram',
      'Formal API documentation for external third-party software or controllers',
      'Written acceptance criteria for every Must-Have feature',
      'Production hosting environment credentials and payment gateway merchant account',
    ],
    recommendedMVP: `Lock the build strictly to: ${mustHaves.join(', ') || 'the single primary operational flow'}. Defer all ancillary features until the initial user cohort is operating stably.`,
  };
}

function generateBudgetReleasePlan(
  input: ProjectInput,
  verdict: VerdictKey,
  capitalAtRisk: CapitalAtRisk,
  validationPlan: PreInvestmentValidationPlan
): BudgetReleasePlan {
  const total = capitalAtRisk.committedOrPlannedBudget;

  switch (verdict) {
    case 'BUILD':
      return {
        releaseNow: '25% (Phase 1 Technical Spike & Architecture Proof)',
        validationBudget: validationPlan.cost,
        remainingBudget: '75% (Held in escrow, released strictly upon milestone verification)',
        stagingMilestones: [
          'Milestone 1 (25%): Validated data protocol handshake & architecture proof-of-concept.',
          'Milestone 2 (50%): Working core functional module tested in a live pilot environment.',
          'Milestone 3 (25%): Security audit sign-off, user acceptance testing, and 30-day bug warranty lock.',
        ],
        nextReleaseCondition: 'Successful completion of Milestone 1 technical spike with written architecture sign-off.',
        rationale: 'Project appears justified. Stage payments to measurable technical milestones with warranty retention.',
      };
    case 'BUY_EXISTING':
      return {
        releaseNow: 'Initial software trial setup (REQUIRES COMMERCIAL QUOTE / VALIDATION)',
        validationBudget: validationPlan.cost,
        remainingBudget: `${total} (Preserved capital — evaluate off-the-shelf software before writing code)`,
        stagingMilestones: [
          'Step 1 (Week 1): Configure trial accounts on top 2 off-the-shelf software tools.',
          'Step 2 (Week 2): Run live workflows through existing tools using no-code webhooks.',
          'Step 3 (Week 3): Roll out software to team; redirect preserved capital into growth.',
        ],
        nextReleaseCondition: 'Completion of 48-hour commercial software trial.',
        rationale: 'Commercial software exists. Test existing tools before committing development capital.',
      };
    case 'TEST_FIRST':
      return {
        releaseNow: '₹0 (Halt all developer contracts & design retainers)',
        validationBudget: validationPlan.cost,
        remainingBudget: `${total} (Preserved in bank until validation threshold is met)`,
        stagingMilestones: [
          `Phase 0 (${validationPlan.cost}): Deploy validation test (${validationPlan.title}).`,
          `Gate Review: If ${validationPlan.successThreshold}, unlock Phase 1 development budget.`,
          'Phase 1 (Restricted Scope): Commission strict MVP based only on validated workflows.',
        ],
        nextReleaseCondition: `Achieving the validation success threshold: "${validationPlan.successThreshold}".`,
        rationale: 'Do not commit capital to code until user habit and commercial willingness-to-pay are validated by physical actions.',
      };
    case 'DO_NOT_SPEND_YET':
    default:
      return {
        releaseNow: '₹0 (Freeze all capital allocation immediately)',
        validationBudget: validationPlan.cost,
        remainingBudget: `${total} (Preserved against high probability of capital loss)`,
        stagingMilestones: [
          'Step 1: Execute low-cost scope reduction or discovery interviews.',
          'Gate Review: Re-evaluate only if acute commercial demand or a realistic budget is established.',
          'Step 2: Re-enter decision pipeline with narrowed MVP specifications.',
        ],
        nextReleaseCondition: 'Documenting verified commercial pain or aligning a realistic budget to a reduced scope.',
        rationale: 'Capital preservation priority. Fundamental contradictions or severe underfunding must be resolved first.',
      };
  }
}

function generateTopRisk(
  verdict: VerdictKey,
  input: ProjectInput,
  archetype: ProjectArchetype,
  reasonCategory: string
) {
  if (verdict === 'DO_NOT_SPEND_YET') {
    if (reasonCategory === 'CRITICAL_MISMATCH') {
      return {
        title: 'Fatal Budget–Scope Insolvency During Development',
        description: `Your requested features require multiple complex subsystems that cannot be engineered on your stated budget (${input.budget}). Attempting to build this will exhaust funds prematurely, leaving an unusable, half-finished codebase.`,
        dangerLevel: 'CRITICAL' as const,
      };
    }
    return {
      title: 'Fatal Lack of Commercial Urgency & Weak Switching Incentive',
      description: `Target users do not wake up with an urgent need to adopt "${input.title}". In digital products, "nice-to-have" projects burn capital without achieving organic adoption.`,
      dangerLevel: 'CRITICAL' as const,
    };
  }

  if (verdict === 'BUY_EXISTING') {
    return {
      title: 'Reinventing Standard Software at Custom Development Rates',
      description: `Building custom infrastructure when commercial software exists commits you to ongoing bug fixes, cloud hosting, OS updates, and security patches without creating proprietary advantage.`,
      dangerLevel: 'ELEVATED' as const,
    };
  }

  if (verdict === 'BUILD') {
    return {
      title: 'Integration Friction with Legacy Infrastructure or APIs',
      description: `Your custom architecture hinges on seamless data handshake with existing systems ("${input.customJustification.slice(0, 65)}..."). If APIs or controller protocols are poorly documented, delivery timelines will expand significantly.`,
      dangerLevel: 'MODERATE' as const,
    };
  }

  return {
    title: 'Conversational Sympathy vs. Actual Commercial Habit Change',
    description: `Target users complain about "${input.problem.slice(0, 60)}...", but when asked to migrate away from their current routine (${input.alternatives.slice(0, 50)}), friction often halts adoption. Never mistake conversational sympathy for commercial commitment.`,
    dangerLevel: 'ELEVATED' as const,
  };
}

function generateSummary(
  verdict: VerdictKey,
  input: ProjectInput,
  archetype: ProjectArchetype,
  reasonCategory: string,
  scopeRisk: ScopeBudgetRisk
): string {
  const title = input.title || 'this project';

  if (verdict === 'DO_NOT_SPEND_YET') {
    if (reasonCategory === 'CRITICAL_MISMATCH') {
      return `Veto on capital commitment for "${title}". A critical budget-scope mismatch exists: the requested feature set requires multiple complex technical subsystems that cannot be engineered on a budget of ${input.budget}. Attempting to build this will exhaust funds midway through development. Reduce scope to a realistic MVP before considering any development contracts.`;
    }
    return `Veto on capital deployment for "${title}". The problem statement lacks demonstrable commercial urgency, and target customers have entrenched habits that custom software will struggle to displace. Spending money on development at this stage carries an extreme probability of complete capital loss.`;
  }

  if (verdict === 'BUY_EXISTING') {
    return `Strong veto against custom development for "${title}". Commercial software and configurable SaaS platforms already handle standard operational workflows of this type. Spending ${input.budget} to recreate common capabilities introduces maintenance overhead without defensible IP. Adopt off-the-shelf tools and redeploy capital toward sales.`;
  }

  if (verdict === 'BUILD') {
    return `Custom engineering appears justified for "${title}". The stated problem addresses a specific constraint that standard commercial tools fail to satisfy. The switching incentive is driven by compliance or strict technical requirements. Proceed with phased milestone releases.`;
  }

  return `Halt development spending for "${title}". Your project commits ${input.budget} against untested customer habit adoption and commercial willingness-to-pay assumptions. Building custom code before verifying behavioral demand risks expensive mid-development pivots. Execute the Pre-Investment Validation Plan before releasing capital.`;
}

function generateExplainablePillars(
  verdict: VerdictKey,
  input: ProjectInput,
  archetype: ProjectArchetype,
  plan: PreInvestmentValidationPlan,
  reasonCategory: string,
  scopeRisk: ScopeBudgetRisk
) {
  let topDrivers: [string, string, string];
  let biggestUnknown: string;
  let whatWouldChangeVerdict: string;
  let nextCheapestProof = `${plan.time} test: ${plan.title} (${plan.cost})`;

  if (verdict === 'DO_NOT_SPEND_YET') {
    if (reasonCategory === 'CRITICAL_MISMATCH') {
      topDrivers = [
        `Scope is far larger than the stated budget (${input.budget}) supports`,
        'Multiple technically complex subsystems are required simultaneously',
        'Stated budget is insufficient for professional custom engineering',
      ];
      biggestUnknown = 'Which single core problem users would actually pay or adopt immediately.';
      whatWouldChangeVerdict = 'A narrowly scoped MVP with a realistic budget and verified evidence of user demand.';
      nextCheapestProof = 'Strip the product to one core workflow and test it manually before writing code.';
    } else {
      topDrivers = [
        'Vague customer pain definition with weak demonstrated urgency',
        'Target audience definition lacks clear buyer authority or budget ownership',
        'High probability of complete capital loss with current assumptions',
      ];
      biggestUnknown = 'Whether target users experience genuine monetary or operational loss from this problem today.';
      whatWouldChangeVerdict = 'Documented evidence from 15 discovery interviews proving that target users currently spend real money or extensive hours struggling with this issue.';
      nextCheapestProof = '15 problem discovery interviews with zero software spending.';
    }
  } else if (verdict === 'BUY_EXISTING') {
    topDrivers = [
      'Standard commodity workflow (scheduling, database, notifications) handled by mature SaaS',
      'Custom justification driven primarily by aesthetic branding or minor convenience',
      'Avoidable ongoing maintenance liabilities and cloud infrastructure overhead',
    ];
    biggestUnknown = 'Whether existing commercial platforms possess an unstated dealbreaker gap in regulatory compliance or payment processing.';
    whatWouldChangeVerdict = 'If a 48-hour hands-on software audit proves that all leading commercial tools fail a non-negotiable legal or operating requirement.';
    nextCheapestProof = '48-hour hands-on trial of top 2 commercial tools using live workflows.';
  } else if (verdict === 'BUILD') {
    topDrivers = [
      'Demonstrated technical/compliance barrier in off-the-shelf software',
      'Specific unserved workflow with quantifiable downside for non-compliance',
      'Clear target user group with established daily operational need',
    ];
    biggestUnknown = 'Whether legacy systems or hardware controllers can interface with acceptable latency without deep reverse engineering.';
    whatWouldChangeVerdict = 'If the 5-day technical spike discovers that controller protocols are proprietary and locked by the vendor, doubling required engineering.';
    nextCheapestProof = '5-day technical architecture spike focusing strictly on protocol feasibility.';
  } else {
    // TEST_FIRST
    topDrivers = [
      'Significant capital commitment against unverified customer habit migration',
      'Feature inventory exceeds initial Version 1 validation needs',
      'Existing manual workarounds create high switching resistance',
    ];
    biggestUnknown = `Whether target users will actually commit to ${plan.commercialCommitment} or continue using ${input.alternatives.slice(0, 35)}...`;
    whatWouldChangeVerdict = `Achieving the validation success threshold: "${plan.successThreshold}".`;
    nextCheapestProof = `${plan.time} test: ${plan.title} (${plan.cost})`;
  }

  return { topDrivers, biggestUnknown, whatWouldChangeVerdict, nextCheapestProof };
}

function generateNextSteps(
  verdict: VerdictKey,
  input: ProjectInput,
  archetype: ProjectArchetype,
  plan: PreInvestmentValidationPlan,
  reasonCategory: string
): string[] {
  if (verdict === 'DO_NOT_SPEND_YET') {
    if (reasonCategory === 'CRITICAL_MISMATCH') {
      return [
        'Do NOT sign developer contracts or commission technical architecture this week.',
        'Radically reduce scope: eliminate all secondary modules and isolate the single primary workflow.',
        'Recalibrate your budget: obtain informal quotes from software professionals to understand realistic market costs.',
      ];
    }
    return [
      'Immediately pause all hiring, freelancer briefing, and technical scoping.',
      'Conduct 15 unbiased problem discovery interviews to uncover if this pain point causes actual monetary losses.',
      'If target users do not express urgent willingness to pay, retire this project concept before burning capital.',
    ];
  }

  if (verdict === 'BUY_EXISTING') {
    return [
      'Sign up for trial accounts on the top 2 commercial software platforms in this vertical today.',
      'Spend 48 hours testing real workflow edge cases with off-the-shelf software before writing any custom software RFP.',
      'Preserve your development capital and allocate funds toward customer acquisition or core operations.',
    ];
  }

  if (verdict === 'BUILD') {
    return [
      `Execute the Technical Architecture Spike: allocate ${plan.cost} for a 5-day spike to prove protocol feasibility.`,
      'Lock specification scope strictly to the core MVP before negotiating agency contracts.',
      'Tie agency agreements to measurable technical milestones with 30-day bug warranty retentions.',
    ];
  }

  return [
    'Do NOT sign developer contracts or transfer development deposits this week.',
    `Deploy the Pre-Investment Validation Plan: "${plan.title}" (Estimated cost: ${plan.cost}).`,
    `Commercial Gate: Re-evaluate build scope only after securing ${plan.commercialCommitment}.`,
  ];
}

export type ProjectType =
  | 'Website'
  | 'Mobile App'
  | 'SaaS'
  | 'Internal Tool'
  | 'Custom Software'
  | 'New Feature'
  | 'Other';

export type BudgetTier =
  | 'Under ₹50,000'
  | '₹50,000–₹2 lakh'
  | '₹2–₹5 lakh'
  | '₹5–₹10 lakh'
  | '₹10 lakh+';

export type ProjectArchetype =
  | 'B2B_INTERNAL'
  | 'CONSUMER_STARTUP'
  | 'AGENCY_CLIENT'
  | 'CONSUMER_SAAS'
  | 'MARKETPLACE'
  | 'ENTERPRISE_SYSTEM';

export interface ProjectInput {
  title: string;
  projectType: ProjectType;
  budget: BudgetTier;
  targetAudience: string;
  problem: string;
  alternatives: string;
  customJustification: string;
  features: string;
  monetizationOrSavings: string;
  failureConditions: string;
}

export type RiskLevel = 'HIGH' | 'MEDIUM' | 'LOW';

export type AssumptionCategory =
  | 'DEMAND'
  | 'WILLINGNESS TO PAY'
  | 'CUSTOMER'
  | 'SCOPE'
  | 'BUDGET'
  | 'TECHNICAL FEASIBILITY'
  | 'COMPETITION / ALTERNATIVES'
  | 'ACQUISITION'
  | 'OPERATIONS';

export interface CriticalAssumption {
  id: string;
  category: AssumptionCategory;
  statement: string;
  whyItMatters: string;
  riskLevel: RiskLevel;
  failureConsequence: string;
  // Trust & Evidence Separation
  userProvidedEvidence: string;     // Verbatim / extracted from user's input, or "None provided in submission"
  systemInference: string;          // Explicit deduction by the engine
  unknownNeedsValidation: string;   // Specific fact that must be proven before coding
}

export interface CapitalAtRisk {
  committedOrPlannedBudget: string;
  potentialAdditionalExposure: string;
  modeledDownsideExposure: string;
  scenarioExplanation: string;
  opportunityCost: string;
}

export interface ScopeBudgetRisk {
  hasMismatch: boolean;
  riskRating: 'LOW' | 'MEDIUM' | 'HIGH' | 'CRITICAL';
  title: string;
  summary: string;
  scopeGuidance: string;            // e.g. "HIGH — scope requires reduction before development."
  mismatchRequirements: string[];
  advisoryNote: string;
}

export interface PreInvestmentValidationPlan {
  title: string;
  objective: string;
  target: string;
  method: string;
  cost: string;
  time: string;
  commercialCommitment: string;     // Specific archetype-aware commitment (e.g. signed pilot, paid pre-orders, dual-sided transaction)
  successThreshold: string;
  stopThreshold: string;
}

export interface BuildVsBuyComparison {
  dimension: string;
  customBuild: string;
  existingSoftware: string;
  manualWorkflow: string;
  recommendedColumn: 'custom' | 'existing' | 'manual';
}

export interface AgencyReadyBrief {
  projectSummary: string;
  businessObjective: string;
  targetUsers: string;
  coreProblem: string;
  mustHaveFeatures: string[];
  niceToHaveFeatures: string[];
  userRoles: string[];
  successMetrics: string[];
  technicalConsiderations: string[];
  knownRisks: string[];
  missingRequirements: string[];
  recommendedMVP: string;
}

export interface BudgetReleasePlan {
  releaseNow: string;
  validationBudget: string;
  remainingBudget: string;
  stagingMilestones: string[];
  nextReleaseCondition: string;
  rationale: string;
}

export type VerdictKey = 'BUILD' | 'TEST_FIRST' | 'BUY_EXISTING' | 'DO_NOT_SPEND_YET';

export interface DecisionReportData {
  id: string;
  createdAt: string;
  input: ProjectInput;
  archetype: ProjectArchetype;
  verdict: VerdictKey;
  confidenceScore: number;
  riskIndex: number;
  summary: string;
  topRisk: {
    title: string;
    description: string;
    dangerLevel: 'CRITICAL' | 'ELEVATED' | 'MODERATE';
  };
  // Explainable Verdict Pillars
  topDrivers: [string, string, string];
  biggestUnknown: string;
  whatWouldChangeVerdict: string;
  nextCheapestProof: string;
  // Financial & Scope Risk
  capitalAtRisk: CapitalAtRisk;
  scopeBudgetRisk: ScopeBudgetRisk;
  // Core Analytical Assets
  assumptions: CriticalAssumption[];
  validationPlan: PreInvestmentValidationPlan;
  matrix: BuildVsBuyComparison[];
  buildVsBuyRationale: string;
  agencyBrief: AgencyReadyBrief;
  budgetReleasePlan: BudgetReleasePlan;
  nextSteps: string[];
}

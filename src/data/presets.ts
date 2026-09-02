import type { ProjectInput } from '../types/analysis';

export interface PresetDemo {
  id: string;
  badge: string;
  expectedVerdict: 'BUY_EXISTING' | 'TEST_FIRST' | 'BUILD' | 'DO_NOT_SPEND_YET';
  label: string;
  summary: string;
  data: ProjectInput;
}

export const PRESET_DEMOS: PresetDemo[] = [
  {
    id: 'clinic-scheduler',
    badge: 'Commodity Trap',
    expectedVerdict: 'BUY_EXISTING',
    label: 'Custom Appointment Booking App',
    summary: '₹5L custom build proposal where mature commercial SaaS already handles 95% of workflows.',
    data: {
      title: 'Custom Appointment Management & Consultation Portal',
      projectType: 'Web & Mobile App' as any,
      budget: '₹5–₹10 lakh',
      targetAudience: 'Independent aesthetic clinics, dental surgeons, and front-desk reception staff',
      problem: 'Front-desk staff spend 4 hours daily manually rescheduling appointments via WhatsApp and telephone, leading to double-bookings.',
      alternatives: 'Google Calendar, paper diaries, ad-hoc WhatsApp business chats, or generic free calendar links.',
      customJustification: 'We want our own clinic brand colors, custom SMS reminders, zero recurring platform commissions, and direct local UPI payment gateway integration.',
      features: 'Patient self-booking, staff rota calendar, automated SMS/WhatsApp alerts, UPI payment gateway, doctor consultation notes, patient history ledger.',
      monetizationOrSavings: 'Save front-desk receptionist 20 hours/week and reduce no-show cancellations from 22% down to 8%.',
      failureConditions: 'Patients refuse to use the web portal and continue insisting on calling front-desk directly on phone.',
    },
  },
  {
    id: 'hyperlocal-logistics',
    badge: 'High Uncertainty',
    expectedVerdict: 'TEST_FIRST',
    label: 'Hyperlocal Fleet & Order Dispatcher',
    summary: '₹10L+ custom multi-tenant software with unverified merchant willingness-to-pay.',
    data: {
      title: 'Autonomous Local Delivery & Driver Dispatch Network',
      projectType: 'Mobile App',
      budget: '₹10 lakh+',
      targetAudience: 'Standalone retail grocers, bakeries, and neighborhood pharmacies in Tier-2 cities',
      problem: 'Retail shop owners pay 25%–30% commissions to large food/grocery marketplace aggregators and desire their own on-demand driver fleet.',
      alternatives: 'Direct phone calls with freelance delivery boys, WhatsApp broadcast groups, or accepting aggregator margins.',
      customJustification: 'We believe building a bespoke multi-tenant app with real-time GPS tracking and driver routing will convince 100+ merchants to subscribe.',
      features: 'Real-time GPS rider tracking, merchant order management web portal, driver mobile app, automated batch dispatch algorithm, integrated rider wallet, merchant subscription billing.',
      monetizationOrSavings: 'Charge each merchant a flat ₹3,500/month subscription plus ₹25 platform fee per delivery.',
      failureConditions: 'Merchants find maintaining dedicated delivery boys too troublesome during slow hours and churn back to aggregators.',
    },
  },
  {
    id: 'aerospace-calibration',
    badge: 'Defensible ROI',
    expectedVerdict: 'BUILD',
    label: 'CNC Tool Calibration & ISO Audit Vault',
    summary: 'Specific unserved compliance pain point with high switching penalty & non-standard hardware integration.',
    data: {
      title: 'Precision Machine Tool Calibration & Compliance Vault',
      projectType: 'Internal Tool',
      budget: '₹2–₹5 lakh',
      targetAudience: 'Quality Assurance directors and precision machining plant supervisors handling AS9100 / ISO 9001 aerospace audits',
      problem: 'Machining plants face catastrophic ₹25L+ audit penalties and halted export shipments when tool wear calibration sheets are lost or paper logs fail verification.',
      alternatives: 'Spreadsheet macros running on floor PCs and paper clipboards that fail tamper-evident traceability audits.',
      customJustification: 'No commercial SaaS supports direct serial RS-232 telemetry parsing from older Fanuc/Siemens machine controllers with air-gapped tamper-proof audit trails.',
      features: 'Direct serial controller data logger, cryptographic audit trail, tool wear degradation predictor, automated AS9100 export report generator, operator badge barcode check-in.',
      monetizationOrSavings: 'Eliminates ₹25,00,000+ potential audit stoppage penalties and cuts compliance prep time from 3 weeks down to 10 minutes.',
      failureConditions: 'Machine operators find data logging intrusive and bypass the hardware interface during emergency shifts.',
    },
  },
  {
    id: 'vague-social',
    badge: 'Fatal Ambiguity',
    expectedVerdict: 'DO_NOT_SPEND_YET',
    label: 'Mood-Based AI Social Journaling',
    summary: 'Undefined urgency, saturated consumer incumbents, and severe capital-scope burn risk.',
    data: {
      title: 'MoodStream: The Mindful Thought Network',
      projectType: 'Mobile App',
      budget: '₹5–₹10 lakh',
      targetAudience: 'Young professionals and university students who feel anxious on mainstream social media platforms',
      problem: 'People feel overwhelmed by algorithmic feeds on Twitter and Instagram and desire an authentic, calm space to share raw emotional thoughts.',
      alternatives: 'Instagram Close Friends, Apple Notes, private Twitter accounts, or personal WhatsApp chats.',
      customJustification: 'We have a unique zen aesthetic, an emotion-matching AI algorithm, and belief that people crave a healthier digital hangout.',
      features: 'AI emotion sentiment analyzer, voice memo journaling, anonymous empathy feed, ambient sound generator, peer resonance matching algorithm, private circle sharing.',
      monetizationOrSavings: 'Freemium model charging ₹499/month for advanced AI mood therapy insights and premium soothing audio themes.',
      failureConditions: 'Zero organic daily active retention after day 3; users read their friends\' updates on Instagram instead of opening our app.',
    },
  },
];

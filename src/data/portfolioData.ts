export type RoutePath = '/' | '/experience' | '/projects' | '/about' | '/contact';

export type ExperienceDomain =
  | 'all'
  | 'compliance-operations'
  | 'recruitment'
  | 'finance-retail';

export type CompetencyCategory =
  | 'all'
  | 'operations-client'
  | 'compliance-governance'
  | 'analytics-tools'
  | 'leadership-process';

export interface MetricItem {
  value: string;
  label: string;
  context: string;
}

export interface PillarItem {
  index: string;
  title: string;
  summary: string;
  evidence: string;
}

export interface ExperienceItem {
  id: string;
  role: string;
  company: string;
  period: string;
  durationLabel: string;
  locationContext: string;
  domain: Exclude<ExperienceDomain, 'all'>;
  domainLabel: string;
  headlineMetric?: string;
  summary: string;
  highlights: string[];
  systems: string[];
}

export interface CompetencyItem {
  name: string;
  category: Exclude<CompetencyCategory, 'all'>;
  categoryLabel: string;
  detail: string;
}

export interface EducationItem {
  degree: string;
  institution: string;
  location: string;
  year: string;
}

export interface CertificationItem {
  title: string;
  issuer: string;
  year: string;
  focus: string;
}

export interface LanguageItem {
  name: string;
  proficiency: string;
}

export const PROFILE = {
  fullName: 'Virendra Basiya',
  headlineTitle: 'Operations, Compliance & Client Services Team Leader',
  location: 'Amreli, Gujarat 365601, India',
  shortLocation: 'Amreli, Gujarat, India',
  phoneDisplay: '+91 9558173385',
  phoneHref: 'tel:+919558173385',
  email: 'vhbasiya1217@gmail.com',
  emailHref: 'mailto:vhbasiya1217@gmail.com',
  linkedinDisplay: 'linkedin.com/in/virendra-basiya-a077ba138',
  linkedinHref: 'https://www.linkedin.com/in/virendra-basiya-a077ba138',
  avatarPath: '/assets/aistudio/Screenshot_20261215-224439_LinkedIn_31ad87f2.png',
  cvPdfPath: '/assets/aistudio/Virendra_Basiya_CV__1__0a218cb7.pdf',
  cvDownloadFilename: 'Virendra_Basiya_CV.pdf',
  heroKicker: 'Customer Support · Client Communications · Operations · Compliance',
  heroHeadline: 'Operations, compliance, and client delivery built on accuracy.',
  heroLead:
    'Operations and compliance professional with 15+ years of experience across customer support, client communications, document verification, SLA and KPI performance, and team leadership. Leading a 5–6 member operations team at QX Global Group and bringing advanced Excel (Power Query, Power Pivot, and Pivot Tables) reporting to data-driven operations.',
  professionalSummary:
    'Operations and compliance professional with 15+ years of experience in client services, document verification, SLA and KPI performance, and team leadership. Leads a team of 5–6 across document control, audit readiness, and daily delivery targets. Builds advanced Excel reporting that gives management clear visibility of pending work and individual performance. Experienced in cross-functional coordination, escalation management, and standardised process delivery. Seeking an Analyst role to apply operational accuracy, timeline discipline, and reporting skills to data-driven operations.',
  targetOpportunityNote:
    'Targeting Analyst, Operations, Compliance, Customer Support, and Client Services opportunities where operational accuracy, timeline discipline, stakeholder communication, and structured reporting drive measurable performance.',
} as const;

export const KEY_METRICS: MetricItem[] = [
  {
    value: '15+ yrs',
    label: 'Operations & Compliance',
    context: 'UK healthcare, finance & retail',
  },
  {
    value: '~40%',
    label: 'Faster Reporting',
    context: 'Automated Excel productivity tracker',
  },
  {
    value: '5–6',
    label: 'Specialists Led',
    context: 'Daily KPI, SLA & audit targets',
  },
  {
    value: '30–60 min',
    label: 'Saved Weekly',
    context: 'Reclaimed weekly per manager',
  },
];

export const VALUE_PILLARS: PillarItem[] = [
  {
    index: '01',
    title: 'Customer Support',
    summary:
      'Hands-on track record supporting high-volume customers, resolving escalations calmly, and reconciling customer records across lending, foreign exchange, money transfer, and supervised checkout teams.',
    evidence: '15 checkout staff supervised · Lending, FX & money transfer reconciliation',
  },
  {
    index: '02',
    title: 'Client Communications',
    summary:
      'Clear, responsive stakeholder coordination across UK healthcare clients, internal staffing teams, and external auditors—resolving cross-team dependencies before service levels are affected.',
    evidence: 'Primary contact for external auditors · UK client & internal alignment',
  },
  {
    index: '03',
    title: 'Operations',
    summary:
      'Lead 5–6 operations staff against daily productivity, KPI, and SLA targets while authoring SOPs and building Excel Power Query, Power Pivot, and Pivot Table dashboards that surface pending work and team output.',
    evidence: '~40% faster report prep · 30–60 min saved weekly per manager',
  },
  {
    index: '04',
    title: 'Compliance',
    summary:
      'Own document verification, audit preparation, and expiry tracking to closure in Credentially and Adapt, alongside lending document verification and six monthly branch security audits.',
    evidence: 'Audit-ready clinician records · 6 monthly security audits completed',
  },
];

export const EXPERIENCES: ExperienceItem[] = [
  {
    id: 'qx-team-leader',
    role: 'Team Leader – Compliance & Out-of-Hours Operations',
    company: 'QX Global Group',
    period: 'Aug 2019 – Present',
    durationLabel: '7+ yrs',
    locationContext: 'UK Healthcare Operations',
    domain: 'compliance-operations',
    domainLabel: 'Compliance & Operations',
    headlineMetric: '~40% faster reporting · Team of 5–6',
    summary:
      'Leading compliance verification, out-of-hours continuity, management dashboarding, and SOP standardization for UK healthcare clients.',
    highlights: [
      'Led a team of 5–6 operations staff to meet daily productivity, KPI, and SLA targets for UK healthcare clients.',
      'Reduced report preparation time by approximately 40% by designing an automated Excel productivity tracker with month, year, and officer filters, saving managers 30–60 minutes each week.',
      'Delivered audit-ready records by owning document verification and audit preparation for clinician compliance files.',
      'Maintained accurate clinician records in Credentially and Adapt, covering candidate-uploaded documents, employment history, and booking data.',
      'Prevented compliance lapses by running expiry and compliance performance reports in Credentially and tracking every follow-up to closure.',
      'Built real-time management dashboards on a Power Pivot data model, giving leadership visibility of pending work, SLA status, and individual performance.',
      'Standardised team workflows by authoring and updating SOPs as client requirements changed.',
      'Resolved cross-team issues before they affected service levels by coordinating with internal teams and client stakeholders.',
      'Trained new and existing staff on process accuracy, quality, and productivity standards, building consistent delivery across the team.',
      'Addressed staff discipline issues promptly to protect team performance and service quality.',
    ],
    systems: ['Credentially', 'Adapt', 'Excel Power Pivot', 'Power Query', 'SOP Governance'],
  },
  {
    id: 'eximious-senior-consultant',
    role: 'Senior Recruitment Consultant',
    company: 'Eximious Global',
    period: 'Dec 2018 – Aug 2019',
    durationLabel: '9 mos',
    locationContext: 'UK Private Nursing Homes & NHS',
    domain: 'recruitment',
    domainLabel: 'Healthcare Recruitment',
    headlineMetric: '4 candidates sourced weekly',
    summary:
      'Owned full-cycle healthcare candidate sourcing and placement alignment for private nursing homes and NHS staffing requirements.',
    highlights: [
      'Sourced an average of four healthcare candidates weekly for private nursing home and NHS vacancies.',
      'Managed full recruitment cycles for nurses and healthcare assistants, from candidate sourcing through to placement.',
      'Matched client requirements with candidate availability to keep healthcare staffing aligned with demand.',
      'Contributed to revenue by consistently delivering qualified healthcare professionals to client needs.',
    ],
    systems: ['Full-Cycle Recruitment', 'NHS & Nursing Home Staffing', 'Placement Matching'],
  },
  {
    id: 'qx-compliance-officer',
    role: 'Compliance Officer',
    company: 'QX Global Group',
    period: 'Mar 2016 – Dec 2018',
    durationLabel: '2 yrs 10 mos',
    locationContext: 'UK Healthcare Compliance',
    domain: 'compliance-operations',
    domainLabel: 'Compliance & Operations',
    headlineMetric: 'Audit-ready doctor & nurse files',
    summary:
      'Verified regulatory compliance documentation for nurses and doctors and coordinated rapid gap resolution ahead of placement deadlines.',
    highlights: [
      'Maintained compliance documentation control for nurse and doctor records, keeping files complete, organised, and review-ready.',
      'Verified records against regulatory and audit requirements, reducing documentation gaps before submission.',
      'Coordinated with staffing teams to resolve missing information and complete placement records on time.',
    ],
    systems: ['Regulatory Verification', 'Document Control', 'Placement Readiness'],
  },
  {
    id: 'money-shop-csr',
    role: 'Customer Service Representative',
    company: 'The Money Shop',
    period: 'Mar 2012 – Sep 2014',
    durationLabel: '2 yrs 7 mos',
    locationContext: 'UK Financial Services',
    domain: 'finance-retail',
    domainLabel: 'Finance & Retail Operations',
    headlineMetric: '6 monthly security audits · Primary auditor contact',
    summary:
      'Managed lending document verification, multi-service customer reconciliation, and monthly security audits in regulated UK branch finance.',
    highlights: [
      'Completed six monthly security audits by reviewing controls and documenting findings for follow-up.',
      'Verified lending documents against approval requirements, supporting compliant and accurate processing.',
      'Maintained customer records across lending, foreign exchange, and money transfer services, reconciling discrepancies to keep records accurate.',
      'Acted as primary contact for auditors, coordinating requests and supplying supporting records during reviews.',
    ],
    systems: ['Security Audits', 'Lending Compliance', 'FX & Money Transfer Reconciliation'],
  },
  {
    id: 'sainsburys-supervisor',
    role: 'Supervisor',
    company: "Sainsbury's PLC",
    period: 'Aug 2010 – Mar 2012',
    durationLabel: '1 yr 8 mos',
    locationContext: 'UK Retail Operations',
    domain: 'finance-retail',
    domainLabel: 'Finance & Retail Operations',
    headlineMetric: '15 staff supervised · 12 daily till reconciliations',
    summary:
      'Supervised front-line checkout operations, peak-hour scheduling, daily cash reconciliations, and end-of-day management handovers.',
    highlights: [
      'Supervised a checkout team of 15, maintaining service standards through rota planning and peak-hour coverage.',
      'Completed daily till reconciliations for 12 tills, supporting accurate cash reporting.',
      'Prepared end-of-day cash reports and handover records for management review.',
    ],
    systems: ['Rota Planning', 'Daily Cash Reconciliation', 'End-of-Day Reporting'],
  },
];

export const REPORTING_CASE_STUDY = {
  title: 'Automated Productivity Tracker & Power Pivot Management Model',
  subtitle: 'QX Global Group · Operational Reporting Transformation',
  problem:
    'Managers spent 30–60 minutes every week manually assembling officer output, pending queues, and SLA status across fragmented compliance exports.',
  solution:
    'Engineered an automated Excel productivity tracker paired with a Power Pivot data model featuring interactive month, year, and officer filters plus live SLA visibility.',
  outcomes: [
    { label: 'Report preparation time cut', value: '~40%' },
    { label: 'Manager time saved weekly', value: '30–60 min' },
    { label: 'Month, year & officer slicers', value: '3 Filters' },
    { label: 'Pending work, SLA & KPI model', value: 'Real-time' },
  ],
};

export const COMPETENCIES: CompetencyItem[] = [
  {
    name: 'Client Services & Client Management',
    category: 'operations-client',
    categoryLabel: 'Operations & Client Services',
    detail: 'Partnering directly with UK healthcare stakeholders to sustain service levels and resolve delivery priorities.',
  },
  {
    name: 'Backend Operations',
    category: 'operations-client',
    categoryLabel: 'Operations & Client Services',
    detail: 'Running structured daily back-office workflows, document control, and out-of-hours operational continuity.',
  },
  {
    name: 'Placement Management',
    category: 'operations-client',
    categoryLabel: 'Operations & Client Services',
    detail: 'Ensuring clinician records, bookings, and candidate readiness align with tight placement timelines.',
  },
  {
    name: 'Cross-functional Coordination',
    category: 'operations-client',
    categoryLabel: 'Operations & Client Services',
    detail: 'Connecting recruitment, compliance, and client teams to clear bottlenecks before SLAs are impacted.',
  },
  {
    name: 'Stakeholder Communication',
    category: 'operations-client',
    categoryLabel: 'Operations & Client Services',
    detail: 'Delivering clear operational updates, audit responses, and performance summaries to leadership and auditors.',
  },
  {
    name: 'Document Verification',
    category: 'compliance-governance',
    categoryLabel: 'Compliance & Governance',
    detail: 'Verifying clinician, employment, and lending documentation thoroughly against regulatory criteria.',
  },
  {
    name: 'Compliance Monitoring',
    category: 'compliance-governance',
    categoryLabel: 'Compliance & Governance',
    detail: 'Running Credentially expiry and compliance performance reports and driving follow-ups to closure.',
  },
  {
    name: 'Audit Preparation',
    category: 'compliance-governance',
    categoryLabel: 'Compliance & Governance',
    detail: 'Owning audit readiness for healthcare files and acting as primary point of contact during reviews.',
  },
  {
    name: 'Data Validation',
    category: 'compliance-governance',
    categoryLabel: 'Compliance & Governance',
    detail: 'Reconciling records across Credentially, Adapt, and financial ledgers to eliminate discrepancies.',
  },
  {
    name: 'Attention to Detail',
    category: 'compliance-governance',
    categoryLabel: 'Compliance & Governance',
    detail: 'Catching documentation gaps, expiry risks, and reconciliation variances prior to submission.',
  },
  {
    name: 'Excel (Power Query, Power Pivot, XLOOKUP, Pivot Tables)',
    category: 'analytics-tools',
    categoryLabel: 'Analytics & Tools',
    detail: 'Building relational data models and automated trackers with dynamic month, year, and officer slicers.',
  },
  {
    name: 'Management Reporting',
    category: 'analytics-tools',
    categoryLabel: 'Analytics & Tools',
    detail: 'Translating operational logs into real-time executive views of pending queues and individual output.',
  },
  {
    name: 'SLA & KPI Tracking',
    category: 'analytics-tools',
    categoryLabel: 'Analytics & Tools',
    detail: 'Monitoring daily throughput, turnaround discipline, and compliance benchmarks across team rosters.',
  },
  {
    name: 'Data Cleaning',
    category: 'analytics-tools',
    categoryLabel: 'Analytics & Tools',
    detail: 'Standardising inconsistent exports and operational tables into reliable, analysis-ready datasets.',
  },
  {
    name: 'Team Leadership',
    category: 'leadership-process',
    categoryLabel: 'Leadership & Process',
    detail: 'Leading 5–6 operations staff (and up to 15 in prior retail supervision) with clear accountability and coaching.',
  },
  {
    name: 'SOP Development',
    category: 'leadership-process',
    categoryLabel: 'Leadership & Process',
    detail: 'Authoring and revising standard operating procedures whenever client or regulatory rules shift.',
  },
  {
    name: 'Process Improvement',
    category: 'leadership-process',
    categoryLabel: 'Leadership & Process',
    detail: 'Eliminating repetitive manual tracking through structured automation, cutting prep time by ~40%.',
  },
  {
    name: 'Escalation Management',
    category: 'leadership-process',
    categoryLabel: 'Leadership & Process',
    detail: 'Resolving cross-team issues and staff performance concerns promptly to safeguard service quality.',
  },
];

export const EDUCATION: EducationItem[] = [
  {
    degree: 'Bachelor of Business Administration',
    institution: 'Saurashtra University',
    location: 'India',
    year: '2009',
  },
];

export const CERTIFICATIONS: CertificationItem[] = [
  {
    title: 'Generative AI & LLM Practical Workshop',
    issuer: 'Outskill',
    year: '2026',
    focus: 'Practical workflow automation and applied LLM productivity techniques',
  },
  {
    title: 'MS Power BI Desktop for Business Intelligence',
    issuer: 'Maven Analytics via Udemy',
    year: '2025',
    focus: 'Data modeling, interactive business intelligence dashboards, and executive reporting',
  },
];

export const LANGUAGES: LanguageItem[] = [
  { name: 'English', proficiency: 'Professional Working Fluency' },
  { name: 'Hindi', proficiency: 'Fluent' },
  { name: 'Gujarati', proficiency: 'Native / Fluent' },
];

export type OrganizationalTierId =
  | 'team-members'
  | 'team-leaders'
  | 'operations-managers'
  | 'top-management';

export interface OrganizationalTierBenefit {
  id: OrganizationalTierId;
  roleLabel: string;
  stageLabel: string;
  headline: string;
  challenge: string;
  howItHelps: string;
  deliverables: string[];
}

export interface ProjectModuleItem {
  index: string;
  name: string;
  subtitle: string;
  description: string;
}

export interface ProjectSpecItem {
  label: string;
  value: string;
  detail: string;
}

export const VELOCE_PROJECT = {
  name: 'Veloce Compliance',
  fullTitle: 'Veloce Compliance — Healthcare Compliance Automation Tool',
  tagline: 'Messy spreadsheets in. Board-ready compliance out.',
  liveUrl: 'https://veloce-compliancetool-2026.ai.studio/',
  displayUrl: 'veloce-compliancetool-2026.ai.studio',
  year: '2026',
  domain: 'Healthcare Compliance Intelligence & Executive Reporting',
  summary:
    'A privacy-first compliance automation platform built to convert raw Excel and CSV compliance workbooks into live dashboards, automated clinician chasing queues, DBS expiry registers, and board-ready 7-slide PowerPoint decks—supporting every layer of an organization from front-line compliance officers to top management.',
  shortBenefits: [
    {
      title: 'End-to-end organizational alignment',
      detail:
        'Connects daily officer follow-ups, team leader KPIs, manager audit packages, and executive board decks from a single workbook upload.',
    },
    {
      title: 'Zero manual slide or chart assembly',
      detail:
        'Automatically builds bar, doughnut, line, and scatter visualizations plus custom-branded 7-slide PowerPoint presentations.',
    },
    {
      title: 'Proactive expiry & chasing control',
      detail:
        'Surfaces upcoming DBS and document expiries early alongside structured daily clinician call queues so compliance lapses are prevented.',
    },
    {
      title: '100% local, zero-server data privacy',
      detail:
        'Processes sensitive clinician records strictly on-device with salted PIN protection, 5-minute auto-lock, and AES-256 protected CSV exports.',
    },
  ],
  keyFeatures: [
    'Multi-sheet Excel (.xlsx / .xls), CSV, and JSON workspace backup ingestion (Weekly KPIs, Docs Data, Packages, Chasing & DBS sheets)',
    '7 integrated operational views with interactive slicers and real-time KPI threshold tracking',
    'Automated daily clinician chasing queue with follow-up cadence and document expiry register',
    'Dedicated DBS expiry month checker and unique candidate compliance package brackets',
    'One-click custom-branded 7-slide PowerPoint (.pptx) executive deck and AES-256 protected CSV exports',
    'Built-in Sample Dataset preview mode and clean-start workspace reset for zero cross-record mixing',
    'Local 4- or 6-digit salted PIN access lock with 5-minute inactivity timeout and offline Desktop App support',
  ],
  organizationalTiers: [
    {
      id: 'team-members',
      roleLabel: 'Team Members',
      stageLabel: 'Stage 01 · Daily Execution',
      headline: 'Clear daily priorities without manual spreadsheet filtering',
      challenge:
        'Compliance officers lose hours hunting across raw workbook tabs to identify which clinicians to chase, which documents are expiring, and which DBS checks need renewal.',
      howItHelps:
        'Veloce automatically populates a structured daily Chasing Tracker call queue, a live Documents Tracker expiry register, and a monthly DBS Management view directly from uploaded files.',
      deliverables: [
        'Prioritized daily clinician call queue & chasing cadence',
        'Live document expiry register with zero manual lookups',
        'Monthly DBS expiry check list ready for follow-up',
      ],
    },
    {
      id: 'team-leaders',
      roleLabel: 'Team Leaders',
      stageLabel: 'Stage 02 · Team Performance & SLA Control',
      headline: 'Instant visibility into officer output, packages & weekly thresholds',
      challenge:
        'Tracking individual officer productivity, candidate compliance brackets, and weekly threshold compliance across multiple sheets normally requires repetitive weekly reconciliation.',
      howItHelps:
        'Overview & WoW and Compliance Packages consolidate team and individual metrics with interactive slicers and live bar, doughnut, line, and scatter charts.',
      deliverables: [
        'Team and individual officer productivity breakdown',
        'Unique candidate compliance package bracket tracking',
        'Weekly threshold monitoring to spot bottlenecks early',
      ],
    },
    {
      id: 'operations-managers',
      roleLabel: 'Operations Managers',
      stageLabel: 'Stage 03 · Client Delivery & Audit Readiness',
      headline: 'Standardized client WoW/MoM reporting & protected audit exports',
      challenge:
        'Preparing client-ready Week-on-Week and Month-on-Month reviews while safeguarding sensitive clinician data across email and audit requests is slow and error-prone.',
      howItHelps:
        'WoW Compliance unifies client and candidate trends across periods while AES-256 protected CSV exports and local JSON backups keep records review-ready and secure.',
      deliverables: [
        'Client & candidate Week-on-Week and Month-on-Month views',
        'AES-256 protected CSV reports for external sharing & audits',
        'Clean-start isolated workspace with zero leftover record mixing',
      ],
    },
    {
      id: 'top-management',
      roleLabel: 'Top Management',
      stageLabel: 'Stage 04 · Executive & Board Reporting',
      headline: 'Board-ready 7-slide PowerPoint decks generated straight from live data',
      challenge:
        'Senior leadership needs crisp, consistent executive summaries without waiting days for managers to copy charts and tables into presentation slides.',
      howItHelps:
        'Weekly Trends exports custom-branded 7-slide PowerPoint (.pptx) presentations containing executive KPI summaries, compliance trajectories, and risk highlights in seconds.',
      deliverables: [
        'Custom-branded 7-slide executive PowerPoint (.pptx) decks',
        'Portfolio-wide compliance trajectory and threshold summaries',
        'Consistent governance visibility without manual reporting lag',
      ],
    },
  ] as OrganizationalTierBenefit[],
  modules: [
    {
      index: '01',
      name: 'Overview & WoW',
      subtitle: 'Team, individual & docs',
      description:
        'Unified operational cockpit summarizing overall compliance health, officer-level output, and document turnaround.',
    },
    {
      index: '02',
      name: 'Weekly Trends',
      subtitle: 'Thresholds, summary & PPTX',
      description:
        'Monitors weekly KPI thresholds across time and generates custom-branded 7-slide executive PowerPoint decks.',
    },
    {
      index: '03',
      name: 'Documents Tracker',
      subtitle: 'Expiry & chasing register',
      description:
        'Centralized register flagging expiring and missing clinician documentation for proactive closure before lapses.',
    },
    {
      index: '04',
      name: 'Compliance Packages',
      subtitle: 'Unique candidate brackets',
      description:
        'Segments clinicians into distinct compliance readiness brackets to prioritize near-complete placements.',
    },
    {
      index: '05',
      name: 'Chasing Tracker',
      subtitle: 'Daily call queue & cadence',
      description:
        'Structured daily outreach queue and follow-up cadence guiding compliance officers through clinician chasing.',
    },
    {
      index: '06',
      name: 'DBS Management',
      subtitle: 'Expiry month check & export',
      description:
        'Tracks Disclosure and Barring Service (DBS) expiry months and produces structured renewal exports.',
    },
    {
      index: '07',
      name: 'WoW Compliance',
      subtitle: 'Client & candidate WoW/MoM',
      description:
        'Compares client and candidate compliance rates Week-on-Week and Month-on-Month for trend governance.',
    },
  ] as ProjectModuleItem[],
  specifications: [
    {
      label: 'Supported Input Formats',
      value: 'Excel (.xlsx, .xls) · CSV · JSON Backup',
      detail:
        'Parses multi-sheet workbooks including Weekly KPIs, Docs Data, Productivity "Data" sheets, Documents, Packages, Chasing, and DBS tabs.',
    },
    {
      label: 'Executive & Data Exports',
      value: '7-Slide PowerPoint (.pptx) · AES-256 CSV',
      detail:
        'Produces custom-branded management presentation decks, encrypted CSV exports, and portable workspace backups.',
    },
    {
      label: 'Data Privacy Architecture',
      value: '100% Client-Side Local Processing',
      detail:
        'All spreadsheets, clinician files, and PIN hashes stay strictly on-device; zero external servers receive operational data.',
    },
    {
      label: 'Access & Session Security',
      value: 'Salted 4/6-Digit PIN · 5-Min Auto-Lock',
      detail:
        'Device-bound numeric PIN authentication with instant manual lock, automatic inactivity locking, and clean-start workspace reset.',
    },
    {
      label: 'Runtime & Deployment',
      value: 'Modern Browser & Offline Desktop App',
      detail:
        'Accessible via web portal with an installable offline desktop app option and built-in Sample Dataset preview mode.',
    },
    {
      label: 'Visualization Suite',
      value: 'Interactive Slicers · 4 Chart Families',
      detail:
        'Includes dynamic filters paired with bar, doughnut, line, and scatter charts across all compliance modules.',
    },
  ] as ProjectSpecItem[],
} as const;

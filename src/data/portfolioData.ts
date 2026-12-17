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
  headlineTitle: 'Operations, Compliance & Process Improvement Leader',
  location: 'Amreli, Gujarat, India',
  shortLocation: 'Amreli, Gujarat, India',
  phoneDisplay: '+91 9558173385',
  phoneHref: 'tel:+919558173385',
  email: 'vhbasiya1217@gmail.com',
  emailHref: 'mailto:vhbasiya1217@gmail.com',
  linkedinDisplay: 'linkedin.com/in/virendra-basiya-a077ba138',
  linkedinHref: 'https://www.linkedin.com/in/virendra-basiya-a077ba138',
  avatarPath: '/assets/aistudio/Screenshot_20261215-224439_LinkedIn_31ad87f2.png',
  cvPdfPath: '/assets/aistudio/Virendra_Operations_CV_981b606f.pdf',
  cvDownloadFilename: 'Virendra_Operations_CV.pdf',
  heroKicker: 'Operations · Business Operations · Process Improvement · Compliance Operations',
  heroHeadline: 'Operations, compliance, and process improvement built on accuracy.',
  heroLead:
    'Operations, Compliance and Process Improvement professional with 15+ years of experience across operations management, compliance documentation, audit support, customer service, and team leadership. Leading a five-member team supporting UK healthcare operations and raising working-clinician compliance from 15% to 80% in two months.',
  professionalSummary:
    'Operations, Compliance and Process Improvement professional with 15+ years of experience across operations management, compliance documentation, audit support, customer service and team leadership. Currently leads a five-member team supporting UK healthcare operations, with experience in KPI and SLA delivery, process controls, reporting, stakeholder coordination and staff training. Raised working-clinician compliance from 15% to 80% in two months through backlog recovery and structured follow-ups. Skilled in Excel-based reporting, data validation and day-to-day process management. Interested in Operations, Business Operations, Process Improvement and Compliance Operations roles across industries.',
  targetOpportunityNote:
    'Interested in Operations, Business Operations, Process Improvement, and Compliance Operations roles across industries—applying 15+ years of customer support, client communications, operational delivery, and compliance expertise.',
} as const;

export const KEY_METRICS: MetricItem[] = [
  {
    value: '15+ yrs',
    label: 'Operations & Compliance',
    context: 'UK healthcare, finance & retail',
  },
  {
    value: '15% → 80%',
    label: 'Compliance Recovery',
    context: 'Working-clinician compliance in 2 mos',
  },
  {
    value: '~40%',
    label: 'Faster Reporting',
    context: 'Excel tracker saving 30–60 min/wk',
  },
  {
    value: '5-member',
    label: 'Operations Team Led',
    context: 'KPI, SLA & 3-year client audit delivery',
  },
];

export const VALUE_PILLARS: PillarItem[] = [
  {
    index: '01',
    title: 'Customer Support',
    summary:
      'Hands-on track record supporting customers, resolving service issues, and reconciling record discrepancies across lending, foreign exchange, money transfer, and supervised checkout operations.',
    evidence: '15-member checkout team · Lending, FX & money transfer reconciliation',
  },
  {
    index: '02',
    title: 'Client Communications',
    summary:
      'Clear stakeholder coordination across UK healthcare clients, internal teams, and external auditors—preventing service delays and acting as primary contact during audit reviews.',
    evidence: 'Primary contact for auditors · Cross-team & UK client coordination',
  },
  {
    index: '03',
    title: 'Operations',
    summary:
      'Lead a five-member team on daily workload, KPI/SLA delivery, workload planning, SOP updates, staff training, and Excel Power Query & Power Pivot reporting dashboards.',
    evidence: '~40% faster report prep · 30–60 min saved weekly per manager',
  },
  {
    index: '04',
    title: 'Compliance',
    summary:
      'Raised working-clinician compliance from 15% to 80% in two months via backlog recovery, supported three years of successful client audits, and completed six-monthly security audits.',
    evidence: '15% → 80% compliance in 2 mos · Credentially expiry & risk escalation',
  },
];

export const EXPERIENCES: ExperienceItem[] = [
  {
    id: 'qx-team-leader',
    role: 'Team Leader – Compliance and Out-of-Hours Operations',
    company: 'QX Global Group',
    period: 'Aug 2019 – Present',
    durationLabel: '7+ yrs',
    locationContext: 'UK Healthcare Operations',
    domain: 'compliance-operations',
    domainLabel: 'Compliance & Operations',
    headlineMetric: '15% → 80% compliance · ~40% faster reporting',
    summary:
      'Leading a five-member team supporting UK healthcare clients across daily workload, KPI/SLA delivery, backlog recovery, audit support, management dashboarding, and SOP governance.',
    highlights: [
      'Led a five-member team supporting UK healthcare clients, managing daily workload, service quality, productivity and KPI/SLA delivery.',
      'Raised working-clinician compliance from 15% to 80% in two months by clearing the backlog, prioritising overdue cases and following up with clinicians.',
      'Maintained KPI performance and supported successful client audits over the preceding three years.',
      'Managed additional audit support, temporary operational coverage and system migration activities while coordinating the return to core compliance maintenance work.',
      'Reduced report preparation time by approximately 40% by building an Excel productivity tracker with month, year and officer filters, saving managers 30–60 minutes each week.',
      'Built management dashboards using a Power Pivot data model to show pending work, SLA status and individual performance.',
      'Tracked document expiry and compliance gaps through Credentially reports, following up outstanding items and escalating risks.',
      'Updated team SOPs as client requirements changed, helping maintain consistent work practices and process accuracy.',
      'Coordinated with internal teams and client stakeholders to resolve operational issues and prevent service delays.',
      'Trained new and existing employees on process steps, quality checks and productivity expectations.',
    ],
    systems: ['Credentially', 'Excel Power Pivot', 'Power Query', 'SOP Governance', 'System Migration'],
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
    headlineMetric: '4 healthcare candidates sourced weekly',
    summary:
      'Managed full-cycle healthcare recruitment for nurses and healthcare assistants across private nursing home and NHS vacancies.',
    highlights: [
      'Managed recruitment activities for nurses and healthcare assistants, from candidate sourcing through placement.',
      'Sourced an average of four healthcare candidates each week for private nursing home and NHS vacancies.',
      'Matched candidate availability and experience with client requirements to support timely staffing.',
    ],
    systems: ['Full-Cycle Recruitment', 'NHS & Nursing Home Staffing', 'Candidate Matching'],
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
    headlineMetric: 'Audit-ready nurse & doctor records',
    summary:
      'Maintained organised compliance records for nurses and doctors and coordinated with recruitment teams to close documentation gaps before placement deadlines.',
    highlights: [
      'Maintained compliance records for nurses and doctors, keeping documentation organised and ready for review.',
      'Checked candidate records against client, regulatory and audit requirements and followed up documentation gaps.',
      'Worked with recruitment teams to obtain missing information and complete placement records on time.',
    ],
    systems: ['Regulatory Verification', 'Document Control', 'Audit Readiness'],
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
    headlineMetric: 'Six-monthly security audits · Primary auditor contact',
    summary:
      'Executed six-monthly security audits, verified lending documentation, coordinated auditor requests, and reconciled customer records across regulated branch services.',
    highlights: [
      'Completed six-monthly security audits by checking controls and recording findings for follow-up.',
      'Verified lending documents against approval requirements to support accurate processing.',
      'Coordinated audit requests and provided supporting records as the primary contact for auditors.',
      'Reconciled customer record discrepancies across lending, foreign exchange and money transfer services.',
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
    headlineMetric: '15-member checkout team · 12 daily tills',
    summary:
      'Supervised a 15-member checkout team, planned rotas and peak-hour coverage, reconciled 12 daily tills, and prepared end-of-day cash reports.',
    highlights: [
      'Supervised a 15-member checkout team, planned rotas and arranged peak-hour coverage to maintain service standards.',
      'Reconciled daily transactions across 12 tills and prepared end-of-day cash reports for management.',
    ],
    systems: ['Rota Planning', '12-Till Cash Reconciliation', 'End-of-Day Reporting'],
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
    name: 'Operations Management',
    category: 'operations-client',
    categoryLabel: 'Operations & Client Services',
    detail: 'Managing daily workload, service quality, process controls, and day-to-day operational delivery.',
  },
  {
    name: 'Team Leadership',
    category: 'leadership-process',
    categoryLabel: 'Leadership & Process',
    detail: 'Leading a five-member operations team (and 15-member retail checkout team previously) with clear accountability.',
  },
  {
    name: 'Process Improvement',
    category: 'leadership-process',
    categoryLabel: 'Leadership & Process',
    detail: 'Executing backlog recovery (15% to 80% compliance in two months) and cutting report prep time by ~40%.',
  },
  {
    name: 'Compliance Monitoring',
    category: 'compliance-governance',
    categoryLabel: 'Compliance & Governance',
    detail: 'Tracking document expiry and compliance gaps through Credentially reports and escalating risks.',
  },
  {
    name: 'Audit Support',
    category: 'compliance-governance',
    categoryLabel: 'Compliance & Governance',
    detail: 'Supporting successful client audits over three consecutive years and acting as primary contact for auditors.',
  },
  {
    name: 'KPI and SLA Management',
    category: 'analytics-tools',
    categoryLabel: 'Analytics & Tools',
    detail: 'Maintaining KPI performance, turnaround discipline, and SLA delivery across UK healthcare workflows.',
  },
  {
    name: 'Workload Planning',
    category: 'operations-client',
    categoryLabel: 'Operations & Client Services',
    detail: 'Prioritising overdue cases, temporary operational coverage, rotas, and peak-hour team allocation.',
  },
  {
    name: 'Risk Identification',
    category: 'compliance-governance',
    categoryLabel: 'Compliance & Governance',
    detail: 'Spotting compliance gaps, expiring documents, and control findings early before service delays occur.',
  },
  {
    name: 'Data Validation',
    category: 'compliance-governance',
    categoryLabel: 'Compliance & Governance',
    detail: 'Checking candidate, lending, and financial records against regulatory and audit requirements.',
  },
  {
    name: 'Management Reporting',
    category: 'analytics-tools',
    categoryLabel: 'Analytics & Tools',
    detail: 'Delivering clear visibility of pending work, SLA status, end-of-day cash reports, and individual output.',
  },
  {
    name: 'Excel Dashboards',
    category: 'analytics-tools',
    categoryLabel: 'Analytics & Tools',
    detail: 'Building automated Excel trackers and dashboards with month, year, and officer filters.',
  },
  {
    name: 'Stakeholder Communication',
    category: 'operations-client',
    categoryLabel: 'Operations & Client Services',
    detail: 'Coordinating with internal teams, UK client stakeholders, clinicians, and auditors to prevent delays.',
  },
  {
    name: 'SOP Development',
    category: 'leadership-process',
    categoryLabel: 'Leadership & Process',
    detail: 'Updating team SOPs as client requirements evolve to maintain consistent work practices and accuracy.',
  },
  {
    name: 'Staff Training',
    category: 'leadership-process',
    categoryLabel: 'Leadership & Process',
    detail: 'Training new and existing employees on process steps, quality checks, and productivity expectations.',
  },
  {
    name: 'Microsoft Excel',
    category: 'analytics-tools',
    categoryLabel: 'Analytics & Tools',
    detail: 'Applying advanced Excel automation and data modeling to streamline day-to-day operational reporting.',
  },
  {
    name: 'Power Query',
    category: 'analytics-tools',
    categoryLabel: 'Analytics & Tools',
    detail: 'Transforming and cleaning recurring compliance and productivity exports into structured datasets.',
  },
  {
    name: 'Power Pivot',
    category: 'analytics-tools',
    categoryLabel: 'Analytics & Tools',
    detail: 'Designing relational Power Pivot data models to power real-time management dashboards.',
  },
  {
    name: 'XLOOKUP',
    category: 'analytics-tools',
    categoryLabel: 'Analytics & Tools',
    detail: 'Cross-referencing clinician compliance records, expiry dates, and officer queues accurately.',
  },
  {
    name: 'Pivot Tables',
    category: 'analytics-tools',
    categoryLabel: 'Analytics & Tools',
    detail: 'Summarising weekly KPIs, backlog clearance, and team productivity across multi-dimensional slicers.',
  },
  {
    name: 'Power BI (Foundational)',
    category: 'analytics-tools',
    categoryLabel: 'Analytics & Tools',
    detail: 'Foundational business intelligence modeling and reporting skills from Maven Analytics (Udemy, 2025).',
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
    title: 'Generative AI and LLM Practical Workshop',
    issuer: 'Outskill',
    year: '2026',
    focus: 'Practical workflow automation and applied LLM productivity techniques',
  },
  {
    title: 'MS Power BI Desktop for Business Intelligence',
    issuer: 'Maven Analytics (Udemy)',
    year: '2025',
    focus: 'Foundational Power BI data modeling and business intelligence reporting',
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

export type RoutePath = '/' | '/experience' | '/projects' | '/about' | '/contact';

export type ExperienceDomain =
  | 'all'
  | 'compliance-operations'
  | 'recruitment'
  | 'finance-retail';

export type CompetencyCategory =
  | 'all'
  | 'operations-leadership'
  | 'compliance-audit'
  | 'process-improvement'
  | 'reporting-data'
  | 'tools-technology'
  | 'communication-stakeholder';

export type SkillProficiency = 'Advanced' | 'Applied' | 'Foundational';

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
  proficiency: SkillProficiency;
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
  headlineTitle: 'Business Operations, Process Improvement & Compliance Leader',
  location: 'Amreli, Gujarat, India',
  shortLocation: 'Amreli, Gujarat, India',
  linkedinDisplay: 'linkedin.com/in/virendra-basiya-a077ba138',
  linkedinHref: 'https://www.linkedin.com/in/virendra-basiya-a077ba138',
  avatarPath: '/assets/aistudio/Screenshot_20261215-224439_LinkedIn_31ad87f2.png',
  cvPdfPath: '/assets/aistudio/Virendra_Operations_CV_981b606f.pdf',
  cvDownloadFilename: 'Virendra_Operations_CV.pdf',
  heroKicker:
    'Business Operations · Operations Management · Process Improvement · Compliance Operations · MIS & Reporting',
  heroHeadline: 'Operations, compliance, and process improvement built on accuracy.',
  heroIntroParagraphs: [
    'Operations, Compliance and Process Improvement professional with 15+ years of experience across operations management, compliance documentation, audit support, customer service and team leadership. Currently leading a five-member team supporting UK healthcare operations, with experience in KPI and SLA management, audit coordination, process improvement and reporting automation.',
    'Improved working-clinician compliance from 15% to 80% in two months and reduced report preparation time by approximately 40% through Excel-based reporting improvements. Interested in opportunities across Business Operations, Operations Management, Process Improvement, Compliance Operations and MIS/Reporting.',
  ],
  professionalSummary:
    'Operations, Compliance and Process Improvement professional with 15+ years of experience across operations management, compliance documentation, audit support, customer service and team leadership. Currently leads a five-member team supporting UK healthcare operations, with experience in KPI and SLA delivery, process controls, reporting, stakeholder coordination and staff training. Raised working-clinician compliance from 15% to 80% in two months through backlog recovery and structured follow-ups. Skilled in Excel-based reporting, data validation and day-to-day process management. Interested in Operations, Business Operations, Process Improvement and Compliance Operations roles across industries.',
  targetOpportunityNote:
    'Applying 15+ years of people management, operational discipline, compliance controls, and Excel-based reporting automation across industries—not limited to healthcare recruitment.',
} as const;

export const CORE_CV_SKILLS: readonly string[] = [
  'Operations Management',
  'Team Leadership',
  'Process Improvement',
  'Compliance Monitoring',
  'Audit Support',
  'KPI and SLA Management',
  'Workload Planning',
  'Risk Identification',
  'Data Validation',
  'Management Reporting',
  'Excel Dashboards',
  'Stakeholder Communication',
  'SOP Development',
  'Staff Training',
  'Microsoft Excel',
  'Power Query',
  'Power Pivot',
  'XLOOKUP',
  'Pivot Tables',
  'Power BI (Foundational)',
];

export const TARGET_ROLES: readonly string[] = [
  'Business Operations Analyst',
  'Operations Team Leader',
  'Operations Manager',
  'Assistant Manager – Operations',
  'Process Improvement Analyst',
  'Process Excellence Executive',
  'Compliance Operations Specialist',
  'MIS and Reporting Analyst',
  'Business Support Analyst',
];

export const KEY_METRICS: MetricItem[] = [
  {
    value: '15+ Years',
    label: 'Operations & Compliance Experience',
    context: 'Healthcare, Finance & Retail',
  },
  {
    value: '15% → 80%',
    label: 'Working-Clinician Compliance Improvement',
    context: 'Achieved in two months through backlog recovery and prioritisation.',
  },
  {
    value: '~40%',
    label: 'Reduction in Report Preparation Time',
    context: 'Excel productivity tracker and reporting improvements.',
  },
  {
    value: '5-Member Team',
    label: 'Operations Team Leadership',
    context: 'KPI, SLA, workload management and client audit support.',
  },
];

export const VALUE_PILLARS: PillarItem[] = [
  {
    index: '01',
    title: 'Business Operations & Team Leadership',
    summary:
      'Experience managing daily operational activities, team workload allocation, productivity, KPI and SLA performance, service delivery and operational reporting. Led a five-member team supporting UK healthcare operations.',
    evidence: '5-member team · Daily workload, KPI & SLA delivery',
  },
  {
    index: '02',
    title: 'Process Improvement & Reporting',
    summary:
      'Identifying manual operational activities, improving reporting processes, developing Excel-based trackers and dashboards, reducing repetitive work and improving management visibility through structured reporting.',
    evidence: '~40% faster report prep · Excel trackers & Power Pivot models',
  },
  {
    index: '03',
    title: 'Compliance, Risk & Audit',
    summary:
      'Experience in compliance documentation, document verification, expiry monitoring, audit preparation, risk identification, escalation management and maintaining service quality against client requirements.',
    evidence: '15% → 80% compliance in 2 mos · 3 years of client audit support',
  },
  {
    index: '04',
    title: 'Client & Stakeholder Management',
    summary:
      'Coordinating with UK clients, internal teams, managers and external stakeholders. Supporting audit discussions, reporting requirements, operational reviews and service delivery improvements.',
    evidence: 'UK client coordination · Primary contact for audit reviews',
  },
];

export const PROCESS_IMPROVEMENT_CAPABILITIES: readonly {
  title: string;
  detail: string;
}[] = [
  {
    title: 'Identify inefficient manual processes',
    detail:
      'Spot repetitive spreadsheet searching, filtering, and manual reconciliation steps across daily workflows.',
  },
  {
    title: 'Understand business and client requirements',
    detail:
      'Translate evolving client compliance rules, approval criteria, and audit standards into clear team steps.',
  },
  {
    title: 'Improve operational workflows',
    detail:
      'Standardise team SOPs and structured follow-up routines to maintain consistent quality and turnaround.',
  },
  {
    title: 'Build Excel-based trackers and reporting tools',
    detail:
      'Develop productivity trackers and Power Pivot models with month, year, and officer filters.',
  },
  {
    title: 'Organise and validate operational information',
    detail:
      'Verify candidate, lending, and financial records against client and regulatory requirements.',
  },
  {
    title: 'Monitor KPI and SLA performance',
    detail:
      'Track pending work, daily team output, turnaround targets, and individual productivity against SLAs.',
  },
  {
    title: 'Compare historical and current performance',
    detail:
      'Contrast weekly compliance snapshots against prior records to measure movement accurately.',
  },
  {
    title: 'Identify operational gaps and exceptions',
    detail:
      'Surface overdue cases, expiring documents, newly added records, and control findings early.',
  },
  {
    title: 'Prepare management reports and presentations',
    detail:
      'Deliver weekly compliance comparisons, end-of-day cash reports, and monthly or quarterly review packs.',
  },
  {
    title: 'Improve team productivity and reporting visibility',
    detail:
      'Reduce weekly report preparation time by approximately 40% while giving managers clear queue visibility.',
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
    headlineMetric: '5-member team · 15% → 80% compliance · ~40% faster reporting',
    summary:
      'Leading a five-member team supporting UK healthcare clients across daily workload management, KPI/SLA monitoring, compliance backlog recovery, client audit coordination, Excel-based reporting improvements, SOP updates, and staff training.',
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
    systems: [
      'Team Leadership',
      'Credentially',
      'Excel Power Pivot & Power Query',
      'SOP Governance & Training',
      'Audit Coordination',
    ],
  },
  {
    id: 'eximious-senior-consultant',
    role: 'Senior Recruitment Consultant',
    company: 'Eximious Global',
    period: 'Dec 2018 – Aug 2019',
    durationLabel: '9 mos',
    locationContext: 'UK Private Nursing Homes & NHS',
    domain: 'recruitment',
    domainLabel: 'Recruitment',
    headlineMetric: '4 healthcare candidates sourced weekly',
    summary:
      'Managed full recruitment cycles for nurses and healthcare assistants across private nursing home and NHS vacancies, balancing client demand with candidate readiness.',
    highlights: [
      'Managed recruitment activities for nurses and healthcare assistants, from candidate sourcing through placement.',
      'Sourced an average of four healthcare candidates each week for private nursing home and NHS vacancies.',
      'Matched candidate availability and experience with client requirements to support timely staffing.',
    ],
    systems: ['Full-Cycle Recruitment', 'Client Requirement Matching', 'Pipeline Management'],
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
      'Maintained compliance documentation control for nurses and doctors and coordinated across recruitment teams to close missing record gaps before placement deadlines.',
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
    domainLabel: 'Finance & Retail',
    headlineMetric: 'Six-monthly security audits · Primary auditor contact',
    summary:
      'Delivered regulated financial customer service, conducted six-monthly security audits, verified lending documentation, reconciled customer discrepancies, and acted as primary contact for auditors.',
    highlights: [
      'Completed six-monthly security audits by checking controls and recording findings for follow-up.',
      'Verified lending documents against approval requirements to support accurate processing.',
      'Coordinated audit requests and provided supporting records as the primary contact for auditors.',
      'Reconciled customer record discrepancies across lending, foreign exchange and money transfer services.',
    ],
    systems: ['Security Audits', 'Lending Verification', 'FX & Money Transfer Reconciliation'],
  },
  {
    id: 'sainsburys-supervisor',
    role: 'Supervisor',
    company: "Sainsbury's PLC",
    period: 'Aug 2010 – Mar 2012',
    durationLabel: '1 yr 8 mos',
    locationContext: 'UK Retail Operations',
    domain: 'finance-retail',
    domainLabel: 'Finance & Retail',
    headlineMetric: '15-member checkout team · 12 daily tills',
    summary:
      'Supervised a 15-member front-line checkout team, planned staff rotas and peak-hour coverage, reconciled transactions across 12 tills, and prepared end-of-day cash reports.',
    highlights: [
      'Supervised a 15-member checkout team, planned rotas and arranged peak-hour coverage to maintain service standards.',
      'Reconciled daily transactions across 12 tills and prepared end-of-day cash reports for management.',
    ],
    systems: ['Rota & Peak Coverage', '12-Till Cash Reconciliation', 'End-of-Day Cash Reporting'],
  },
];

export const REPORTING_CASE_STUDY = {
  title: 'Automated Productivity Tracker & Power Pivot Management Model',
  subtitle: 'QX Global Group · Excel & MIS Reporting Improvement',
  problem:
    'Managers spent 30–60 minutes every week manually assembling officer output, pending queues, and SLA status across fragmented operational spreadsheets.',
  solution:
    'Built an automated Excel productivity tracker with month, year, and officer filters paired with a Power Pivot data model for management dashboards showing pending work, SLA status, and individual performance.',
  outcomes: [
    { label: 'Report preparation time cut', value: '~40%' },
    { label: 'Manager time saved weekly', value: '30–60 min' },
    { label: 'Month, year & officer filters', value: '3 Filters' },
    { label: 'Pending work, SLA & performance', value: 'Power Pivot' },
  ],
};

export const COMPETENCIES: CompetencyItem[] = [
  // A. Operations & Leadership
  {
    name: 'Operations Management',
    category: 'operations-leadership',
    categoryLabel: 'A. Operations & Leadership',
    proficiency: 'Applied',
    detail: 'Managing daily workload, service quality, process controls, and operational delivery.',
  },
  {
    name: 'Team Leadership',
    category: 'operations-leadership',
    categoryLabel: 'A. Operations & Leadership',
    proficiency: 'Applied',
    detail: 'Leading a five-member operations team (and a 15-member checkout team earlier) against targets.',
  },
  {
    name: 'Workload Planning',
    category: 'operations-leadership',
    categoryLabel: 'A. Operations & Leadership',
    proficiency: 'Applied',
    detail: 'Allocating daily priorities, rotas, peak-hour coverage, and temporary operational cover.',
  },
  {
    name: 'KPI and SLA Management',
    category: 'operations-leadership',
    categoryLabel: 'A. Operations & Leadership',
    proficiency: 'Applied',
    detail: 'Monitoring service levels, backlog clearance, and daily/weekly KPI delivery targets.',
  },
  // B. Compliance & Audit
  {
    name: 'Compliance Monitoring',
    category: 'compliance-audit',
    categoryLabel: 'B. Compliance & Audit',
    proficiency: 'Applied',
    detail: 'Tracking document expiry and compliance gaps through Credentially reports and follow-ups.',
  },
  {
    name: 'Audit Support',
    category: 'compliance-audit',
    categoryLabel: 'B. Compliance & Audit',
    proficiency: 'Applied',
    detail: 'Supporting successful client audits over three years and serving as primary auditor contact.',
  },
  {
    name: 'Risk Identification',
    category: 'compliance-audit',
    categoryLabel: 'B. Compliance & Audit',
    proficiency: 'Applied',
    detail: 'Identifying overdue items, expiring documents, and control findings early for escalation.',
  },
  {
    name: 'Data Validation',
    category: 'compliance-audit',
    categoryLabel: 'B. Compliance & Audit',
    proficiency: 'Applied',
    detail: 'Verifying candidate, lending, and financial records against approval and regulatory rules.',
  },
  // C. Process Improvement
  {
    name: 'Process Improvement',
    category: 'process-improvement',
    categoryLabel: 'C. Process Improvement',
    proficiency: 'Applied',
    detail: 'Raised working-clinician compliance from 15% to 80% in two months and cut report prep ~40%.',
  },
  {
    name: 'SOP Development',
    category: 'process-improvement',
    categoryLabel: 'C. Process Improvement',
    proficiency: 'Applied',
    detail: 'Updating team SOPs as client requirements evolved to protect consistency and accuracy.',
  },
  {
    name: 'Staff Training',
    category: 'process-improvement',
    categoryLabel: 'C. Process Improvement',
    proficiency: 'Applied',
    detail: 'Training new and existing staff on process steps, quality checks, and productivity standards.',
  },
  // D. Reporting & Data Analysis
  {
    name: 'Management Reporting',
    category: 'reporting-data',
    categoryLabel: 'D. Reporting & Data Analysis',
    proficiency: 'Applied',
    detail: 'Weekly compliance comparisons, end-of-day cash reports, and monthly/quarterly review packs.',
  },
  {
    name: 'Excel Dashboards',
    category: 'reporting-data',
    categoryLabel: 'D. Reporting & Data Analysis',
    proficiency: 'Advanced',
    detail: 'Automated trackers and management dashboards built inside Excel with interactive slicers.',
  },
  {
    name: 'Power Query',
    category: 'reporting-data',
    categoryLabel: 'D. Reporting & Data Analysis',
    proficiency: 'Advanced',
    detail: 'Combining and cleaning operational spreadsheets into structured reporting tables.',
  },
  {
    name: 'Power Pivot',
    category: 'reporting-data',
    categoryLabel: 'D. Reporting & Data Analysis',
    proficiency: 'Advanced',
    detail: 'Building data models to display pending work, SLA status, and individual team performance.',
  },
  {
    name: 'XLOOKUP',
    category: 'reporting-data',
    categoryLabel: 'D. Reporting & Data Analysis',
    proficiency: 'Advanced',
    detail: 'Cross-checking compliance lists, document expiry dates, and follow-up statuses accurately.',
  },
  {
    name: 'Pivot Tables',
    category: 'reporting-data',
    categoryLabel: 'D. Reporting & Data Analysis',
    proficiency: 'Advanced',
    detail: 'Summarising weekly productivity, overdue compliance queues, and period-on-period shifts.',
  },
  {
    name: 'Power BI',
    category: 'reporting-data',
    categoryLabel: 'D. Reporting & Data Analysis',
    proficiency: 'Foundational',
    detail: 'Foundational knowledge completed via MS Power BI Desktop for Business Intelligence (2025).',
  },
  // E. Tools & Technology
  {
    name: 'Microsoft Excel',
    category: 'tools-technology',
    categoryLabel: 'E. Tools & Technology',
    proficiency: 'Advanced',
    detail: 'Daily operational reporting, automated trackers, data validation, and management dashboards.',
  },
  {
    name: 'Credentially',
    category: 'tools-technology',
    categoryLabel: 'E. Tools & Technology',
    proficiency: 'Applied',
    detail: 'Running document expiry and compliance reports and maintaining clinician compliance queues.',
  },
  {
    name: 'Generative AI & LLM Workflows',
    category: 'tools-technology',
    categoryLabel: 'E. Tools & Technology',
    proficiency: 'Foundational',
    detail: 'Foundational practical knowledge from Generative AI and LLM Practical Workshop – Outskill (2026).',
  },
  // F. Communication & Stakeholder Management
  {
    name: 'Stakeholder Communication',
    category: 'communication-stakeholder',
    categoryLabel: 'F. Communication & Stakeholder Management',
    proficiency: 'Applied',
    detail: 'Regular liaison with UK clients, managers, auditors, clinicians, and internal teams.',
  },
  {
    name: 'Customer Service & Discrepancy Resolution',
    category: 'communication-stakeholder',
    categoryLabel: 'F. Communication & Stakeholder Management',
    proficiency: 'Applied',
    detail: 'Supporting customers across retail and financial services while resolving record issues accurately.',
  },
  {
    name: 'Client Audit Coordination',
    category: 'communication-stakeholder',
    categoryLabel: 'F. Communication & Stakeholder Management',
    proficiency: 'Applied',
    detail: 'Presenting audit evidence, supporting client review discussions, and closing action items.',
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
    focus: 'Foundational practical workflows and productivity applications',
  },
  {
    title: 'MS Power BI Desktop for Business Intelligence',
    issuer: 'Maven Analytics (Udemy)',
    year: '2025',
    focus: 'Foundational Power BI Desktop data preparation and reporting concepts',
  },
];

export const LANGUAGES: LanguageItem[] = [
  { name: 'English', proficiency: 'Professional Working Fluency' },
  { name: 'Hindi', proficiency: 'Fluent' },
  { name: 'Gujarati', proficiency: 'Native / Fluent' },
];

export interface VeloceCapabilityItem {
  index: string;
  title: string;
  points: string[];
}

export interface VeloceSpecItem {
  label: string;
  value: string;
  detail: string;
}

export const VELOCE_PROJECT = {
  name: 'Veloce Compliance',
  title: 'Veloce Compliance – Internal Operations & Reporting Improvement Tool',
  subtitle:
    'A self-developed desktop-based productivity solution designed to improve compliance follow-ups, operational tracking and management reporting.',
  liveUrl: 'https://veloce-compliancetool-2026.ai.studio/',
  displayUrl: 'veloce-compliancetool-2026.ai.studio',
  year: '2026',
  classification: 'Internal Desktop Productivity Solution · Local Data Storage',
  backgroundProblem: [
    'In my role as an Operations Team Leader, several important compliance and reporting activities were being performed manually using large spreadsheets.',
    'Team members had to repeatedly search, filter and review records to identify which clinicians needed to be contacted for outstanding compliance requirements. This created repetitive work and increased the possibility of errors when manually recording follow-up dates and actions.',
    'Preparing management and client reports—including weekly compliance comparisons and monthly or quarterly review presentations—involved downloading spreadsheets, combining information, comparing previous and current records, and identifying reasons for changes in compliance percentages. I developed Veloce Compliance to simplify these activities and improve operational visibility.',
  ],
  personalContribution: [
    'Identified repetitive manual work and reporting challenges.',
    "Understood the client's compliance requirements and follow-up criteria.",
    'Translated those requirements into a structured operational workflow.',
    "Developed a desktop-based tool to support the team's daily work.",
    'Focused on improving tracking, reporting and management visibility.',
  ],
  supportedProcesses: [
    'Clinician follow-up list identification from uploaded operational spreadsheets.',
    'Recording completed follow-up calls and exporting updated follow-up records.',
    'Comparing new weekly compliance reports against prior records.',
    'Surfacing reasons behind client-level compliance increases or reductions.',
    'Supporting management reporting and client review preparation.',
  ],
  capabilities: [
    {
      index: '01',
      title: 'Compliance Follow-up Identification',
      points: [
        'Upload operational spreadsheets.',
        'Apply predefined client requirements and criteria.',
        'Identify clinicians requiring follow-up.',
        'Reduce the need for repeated manual searching and filtering.',
      ],
    },
    {
      index: '02',
      title: 'Follow-up Tracking',
      points: [
        'Allow team members to mark completed calls.',
        'Maintain an updated follow-up record.',
        'Download the updated spreadsheet for merging with the latest operational records.',
      ],
    },
    {
      index: '03',
      title: 'Weekly Compliance Comparison',
      points: [
        'Upload new weekly compliance reports.',
        'Compare new information with previously available records.',
        'Identify improvements and reductions in client-level compliance percentages.',
      ],
    },
    {
      index: '04',
      title: 'Reasons for Compliance Changes',
      points: [
        'Newly added clinicians.',
        'Additional document requirements.',
        'Expired documents.',
        'Other changes in compliance status reflected in the available records.',
      ],
    },
    {
      index: '05',
      title: 'Management Reporting',
      points: [
        'Improve visibility of weekly compliance movements.',
        'Reduce repetitive manual comparison work.',
        'Support management reporting and client review meetings.',
        'Help team leaders identify areas requiring attention.',
      ],
    },
  ] as VeloceCapabilityItem[],
  businessValue:
    'The objective of Veloce Compliance was to reduce repetitive manual work, improve follow-up tracking, support more consistent record keeping and simplify weekly management reporting. This allowed the team to spend more time focusing on compliance follow-ups and operational priorities.',
  privacyAndAccuracy: [
    {
      label: 'Application Type',
      value: 'Self-Developed Desktop Application',
      detail:
        'Built strictly as an internal productivity solution to support team workflows—not a publicly available SaaS product or commercial software service.',
    },
    {
      label: 'Data Storage & Confidentiality',
      value: 'Stored Locally on Device (Not Cloud-Based)',
      detail:
        'Operational data stays locally on the user’s machine. No real clinician data, client records, internal spreadsheets, or confidential company details are shared or exposed.',
    },
  ] as VeloceSpecItem[],
} as const;

import {
  COMPETENCIES,
  CERTIFICATIONS,
  EDUCATION,
  EXPERIENCES,
  LANGUAGES,
  PROFILE,
  type CompetencyCategory,
  type CompetencyItem,
  type ExperienceDomain,
  type ExperienceItem,
  type RoutePath,
} from '../data/portfolioData';

export interface InquiryFormValues {
  name: string;
  email: string;
  organization: string;
  topic: string;
  message: string;
}

export interface InquiryValidationResult {
  valid: boolean;
  errors: Partial<Record<keyof InquiryFormValues, string>>;
}

export function normalizeRoute(pathname: string): RoutePath {
  const cleaned = pathname.replace(/\/+$/, '') || '/';
  if (
    cleaned === '/experience' ||
    cleaned === '/projects' ||
    cleaned === '/about' ||
    cleaned === '/contact'
  ) {
    return cleaned;
  }
  return '/';
}

export function filterExperiences(
  items: readonly ExperienceItem[],
  domain: ExperienceDomain,
  searchQuery: string
): ExperienceItem[] {
  const normalizedQuery = searchQuery.trim().toLowerCase();

  return items.filter((item) => {
    const matchesDomain = domain === 'all' || item.domain === domain;
    if (!matchesDomain) {
      return false;
    }
    if (!normalizedQuery) {
      return true;
    }

    const haystack = [
      item.role,
      item.company,
      item.period,
      item.locationContext,
      item.domainLabel,
      item.summary,
      item.headlineMetric ?? '',
      ...item.highlights,
      ...item.systems,
    ]
      .join(' ')
      .toLowerCase();

    return haystack.includes(normalizedQuery);
  });
}

export function filterCompetencies(
  items: readonly CompetencyItem[],
  category: CompetencyCategory
): CompetencyItem[] {
  if (category === 'all') {
    return [...items];
  }
  return items.filter((item) => item.category === category);
}

export function validateInquiryForm(values: InquiryFormValues): InquiryValidationResult {
  const errors: Partial<Record<keyof InquiryFormValues, string>> = {};

  if (values.name.trim().length < 2) {
    errors.name = 'Please enter your name (at least 2 characters).';
  }

  const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  if (!emailPattern.test(values.email.trim())) {
    errors.email = 'Please enter a valid work or personal email address.';
  }

  if (values.message.trim().length < 15) {
    errors.message = 'Please include a short note (at least 15 characters) so Virendra can respond effectively.';
  }

  return {
    valid: Object.keys(errors).length === 0,
    errors,
  };
}

export function buildMailtoInquiryUrl(values: InquiryFormValues): string {
  const subject = `[Portfolio Inquiry] ${values.topic} — ${values.name.trim()}`;
  const lines = [
    `Name: ${values.name.trim()}`,
    `Email: ${values.email.trim()}`,
    values.organization.trim() ? `Organization / Role: ${values.organization.trim()}` : null,
    `Topic: ${values.topic}`,
    '',
    values.message.trim(),
  ].filter((line): line is string => line !== null);

  return `mailto:${PROFILE.email}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(lines.join('\n'))}`;
}

export function formatPlainTextResume(): string {
  const sections: string[] = [
    PROFILE.fullName.toUpperCase(),
    PROFILE.headlineTitle,
    `${PROFILE.location} | ${PROFILE.phoneDisplay} | ${PROFILE.email}`,
    PROFILE.linkedinDisplay,
    '',
    'PROFESSIONAL SUMMARY',
    PROFILE.professionalSummary,
    '',
    'CORE COMPETENCIES',
    COMPETENCIES.map((c) => c.name).join(' • '),
    '',
    'PROFESSIONAL EXPERIENCE',
    ...EXPERIENCES.flatMap((exp) => [
      `${exp.role}`,
      `${exp.company} | ${exp.period}`,
      ...exp.highlights.map((bullet) => `- ${bullet}`),
      '',
    ]),
    'EDUCATION',
    ...EDUCATION.map((edu) => `${edu.degree}, ${edu.institution}, ${edu.location} (${edu.year})`),
    '',
    'CERTIFICATIONS & COURSES',
    ...CERTIFICATIONS.map((cert) => `${cert.title}, ${cert.issuer} (${cert.year})`),
    '',
    'LANGUAGES',
    LANGUAGES.map((lang) => lang.name).join(' | '),
  ];

  return sections.join('\n');
}

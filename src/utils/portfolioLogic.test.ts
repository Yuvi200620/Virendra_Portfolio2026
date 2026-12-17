import test from 'node:test';
import assert from 'node:assert/strict';
import { COMPETENCIES, EXPERIENCES } from '../data/portfolioData';
import {
  buildMailtoInquiryUrl,
  filterCompetencies,
  filterExperiences,
  formatPlainTextResume,
  normalizeRoute,
  validateInquiryForm,
} from './portfolioLogic';

test('normalizeRoute maps valid paths and falls back to root', () => {
  assert.equal(normalizeRoute('/'), '/');
  assert.equal(normalizeRoute('/experience'), '/experience');
  assert.equal(normalizeRoute('/experience/'), '/experience');
  assert.equal(normalizeRoute('/projects'), '/projects');
  assert.equal(normalizeRoute('/projects/'), '/projects');
  assert.equal(normalizeRoute('/about'), '/about');
  assert.equal(normalizeRoute('/contact'), '/contact');
  assert.equal(normalizeRoute('/unknown-page'), '/');
});

test('filterExperiences filters by domain and keyword search accurately', () => {
  assert.equal(filterExperiences(EXPERIENCES, 'all', '').length, 5);
  assert.equal(filterExperiences(EXPERIENCES, 'compliance-operations', '').length, 2);
  assert.equal(filterExperiences(EXPERIENCES, 'recruitment', '').length, 1);
  assert.equal(filterExperiences(EXPERIENCES, 'finance-retail', '').length, 2);

  const credentiallyMatches = filterExperiences(EXPERIENCES, 'all', 'Credentially');
  assert.equal(credentiallyMatches.length, 1);
  assert.equal(credentiallyMatches[0].id, 'qx-team-leader');

  const auditMatches = filterExperiences(EXPERIENCES, 'finance-retail', 'security audits');
  assert.equal(auditMatches.length, 1);
  assert.equal(auditMatches[0].id, 'money-shop-csr');

  assert.equal(filterExperiences(EXPERIENCES, 'all', 'nonexistent-keyword-xyz').length, 0);
});

test('filterCompetencies returns all 20 CV core skills or filters by category', () => {
  assert.equal(filterCompetencies(COMPETENCIES, 'all').length, 20);
  const analytics = filterCompetencies(COMPETENCIES, 'analytics-tools');
  assert.equal(analytics.length, 9);
  assert.ok(analytics.some((item) => item.name === 'Power Pivot'));
  assert.ok(analytics.some((item) => item.name === 'Power BI (Foundational)'));
});

test('validateInquiryForm rejects invalid input and accepts complete messages', () => {
  const emptyResult = validateInquiryForm({
    name: '',
    email: 'invalid-email',
    organization: '',
    topic: 'Role Opportunity',
    message: 'Too short',
  });
  assert.equal(emptyResult.valid, false);
  assert.ok(emptyResult.errors.name);
  assert.ok(emptyResult.errors.email);
  assert.ok(emptyResult.errors.message);

  const validResult = validateInquiryForm({
    name: 'Amina Hassan',
    email: 'amina@company.example.com',
    organization: 'Operations Team',
    topic: 'Role Opportunity',
    message: 'We would like to schedule a conversation regarding the Business Operations role.',
  });
  assert.equal(validResult.valid, true);
  assert.deepEqual(validResult.errors, {});
});

test('buildMailtoInquiryUrl and formatPlainTextResume match attached Operations CV PDF details', () => {
  const mailto = buildMailtoInquiryUrl({
    name: 'Amina Hassan',
    email: 'amina@company.example.com',
    organization: 'Operations Team',
    topic: 'Role Opportunity',
    message: 'Looking forward to discussing operations, compliance, and process improvement.',
  });
  assert.ok(mailto.startsWith('mailto:vhbasiya1217@gmail.com?subject='));
  assert.ok(mailto.includes('Operations'));

  const plainResume = formatPlainTextResume();
  assert.ok(plainResume.includes('VIRENDRA BASIYA'));
  assert.ok(plainResume.includes('15% to 80% in two months'));
  assert.ok(plainResume.includes('CORE SKILLS'));
  assert.ok(plainResume.includes('Power BI (Foundational)'));
  assert.ok(plainResume.includes('Aug 2019 – Present'));
  assert.ok(plainResume.includes('CERTIFICATIONS AND COURSES'));
  assert.ok(plainResume.includes('Generative AI and LLM Practical Workshop, Outskill | 2026'));
  assert.ok(
    plainResume.includes('MS Power BI Desktop for Business Intelligence, Maven Analytics (Udemy) | 2025')
  );
  assert.ok(plainResume.includes('+91 9558173385'));
});

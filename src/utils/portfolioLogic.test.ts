import test from 'node:test';
import assert from 'node:assert/strict';
import { COMPETENCIES, CORE_CV_SKILLS, EXPERIENCES, TARGET_ROLES } from '../data/portfolioData';
import {
  filterCompetencies,
  filterExperiences,
  formatInquirySummaryNote,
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

test('filterCompetencies covers all 6 skill categories and distinguishes foundational skills', () => {
  assert.equal(filterCompetencies(COMPETENCIES, 'all').length, 24);
  assert.equal(filterCompetencies(COMPETENCIES, 'operations-leadership').length, 4);
  assert.equal(filterCompetencies(COMPETENCIES, 'compliance-audit').length, 4);
  assert.equal(filterCompetencies(COMPETENCIES, 'process-improvement').length, 3);
  assert.equal(filterCompetencies(COMPETENCIES, 'reporting-data').length, 7);
  assert.equal(filterCompetencies(COMPETENCIES, 'tools-technology').length, 3);
  assert.equal(filterCompetencies(COMPETENCIES, 'communication-stakeholder').length, 3);

  const powerBi = COMPETENCIES.find((item) => item.name === 'Power BI');
  assert.equal(powerBi?.proficiency, 'Foundational');

  const genAi = COMPETENCIES.find((item) => item.name === 'Generative AI & LLM Workflows');
  assert.equal(genAi?.proficiency, 'Foundational');

  assert.equal(CORE_CV_SKILLS.length, 20);
  assert.equal(TARGET_ROLES.length, 9);
});

test('validateInquiryForm rejects invalid input and accepts complete messages', () => {
  const emptyResult = validateInquiryForm({
    name: '',
    email: 'invalid-email',
    organization: '',
    topic: 'Business Operations & Operations Management',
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
    topic: 'Business Operations & Operations Management',
    message: 'We would like to schedule a conversation regarding the Business Operations role.',
  });
  assert.equal(validResult.valid, true);
  assert.deepEqual(validResult.errors, {});
});

test('formatInquirySummaryNote and formatPlainTextResume keep raw personal email protected', () => {
  const summaryNote = formatInquirySummaryNote({
    name: 'Amina Hassan',
    email: 'amina@company.example.com',
    organization: 'Operations Team',
    topic: 'Business Operations & Operations Management',
    message: 'Looking forward to discussing operations, compliance, and process improvement.',
  });
  assert.ok(summaryNote.includes('Amina Hassan'));
  assert.ok(!summaryNote.includes('vhbasiya1217@gmail.com'));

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
  assert.ok(!plainResume.includes('vhbasiya1217@gmail.com'));
});

import test from 'node:test';
import assert from 'node:assert/strict';
import {
  createRateLimiter,
  deliverContactInquiry,
  resolveEmailProviderConfig,
  validateContactSubmission,
} from './contactService.ts';

test('validateContactSubmission enforces fields, sanitizes headers, and flags honeypot bots', () => {
  const invalid = validateContactSubmission({
    name: 'A',
    email: 'bad-email',
    message: 'short',
  });
  assert.equal(invalid.valid, false);
  assert.equal(invalid.isHoneypot, false);
  assert.ok(invalid.errors.name);
  assert.ok(invalid.errors.email);
  assert.ok(invalid.errors.message);

  const bot = validateContactSubmission({
    name: 'Spam Bot',
    email: 'bot@spam.example',
    message: 'Buy links now for great deals everywhere.',
    website: 'https://spam.example',
  });
  assert.equal(bot.valid, true);
  assert.equal(bot.isHoneypot, true);

  const valid = validateContactSubmission({
    name: 'Priya\r\nMehta',
    email: 'priya@company.com',
    organization: 'Operations',
    topic: 'Business Operations & Operations Management',
    message: 'We would love to discuss an Operations Team Leader opening with your background.',
    website: '',
  });
  assert.equal(valid.valid, true);
  assert.equal(valid.isHoneypot, false);
  assert.equal(valid.sanitized?.name, 'Priya Mehta');
});

test('resolveEmailProviderConfig selects Resend, Web3Forms, or Formspree securely', () => {
  assert.equal(resolveEmailProviderConfig({}), null);

  const web3 = resolveEmailProviderConfig({ WEB3FORMS_ACCESS_KEY: 'key_123' });
  assert.deepEqual(web3, { provider: 'web3forms', accessKey: 'key_123' });

  const resend = resolveEmailProviderConfig({
    RESEND_API_KEY: 're_abc',
    CONTACT_RECIPIENT_EMAIL: 'owner@example.com',
  });
  assert.equal(resend?.provider, 'resend');
  if (resend?.provider === 'resend') {
    assert.equal(resend.to, 'owner@example.com');
  }

  const invalidFormspree = resolveEmailProviderConfig({ FORMSPREE_FORM_ID: 'https://evil.com/x' });
  assert.equal(invalidFormspree, null);

  const validFormspree = resolveEmailProviderConfig({ FORMSPREE_FORM_ID: 'mwkgyabc' });
  assert.deepEqual(validFormspree, { provider: 'formspree', formId: 'mwkgyabc' });
});

test('createRateLimiter enforces max requests per IP within sliding window', () => {
  const limit = createRateLimiter({ windowMs: 60000, maxRequests: 2 });
  assert.equal(limit('1.2.3.4', 1000).allowed, true);
  assert.equal(limit('1.2.3.4', 2000).allowed, true);
  const blocked = limit('1.2.3.4', 3000);
  assert.equal(blocked.allowed, false);
  assert.ok(blocked.retryAfterSeconds > 0);
  assert.equal(limit('1.2.3.4', 65000).allowed, true);
});

test('deliverContactInquiry posts to provider without leaking secrets or recipient email', async () => {
  let calledUrl = '';
  let calledBody = '';

  const mockFetch = (async (input: string | URL | Request, init?: RequestInit) => {
    calledUrl = String(input);
    calledBody = String(init?.body ?? '');
    return new Response(JSON.stringify({ success: true }), { status: 200 });
  }) as typeof fetch;

  const result = await deliverContactInquiry(
    {
      name: 'Hiring Lead',
      email: 'lead@company.com',
      organization: 'Acme Corp',
      topic: 'MIS and Reporting Analyst Role',
      message: 'Please share your availability for an introductory operations interview next week.',
    },
    { provider: 'web3forms', accessKey: 'secret_key_xyz' },
    mockFetch
  );

  assert.equal(result.ok, true);
  assert.equal(calledUrl, 'https://api.web3forms.com/submit');
  assert.ok(calledBody.includes('secret_key_xyz'));
  assert.ok(!result.message.includes('secret_key_xyz'));
});

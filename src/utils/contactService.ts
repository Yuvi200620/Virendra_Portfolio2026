export interface ContactSubmissionInput {
  name: string;
  email: string;
  organization: string;
  topic: string;
  message: string;
  website?: string;
}

export interface ContactValidationResult {
  valid: boolean;
  isHoneypot: boolean;
  errors: Partial<Record<'name' | 'email' | 'organization' | 'topic' | 'message', string>>;
  sanitized?: ContactSubmissionInput;
}

export type EmailProviderConfig =
  | {
      provider: 'resend';
      apiKey: string;
      to: string;
      from: string;
    }
  | {
      provider: 'web3forms';
      accessKey: string;
    }
  | {
      provider: 'formspree';
      formId: string;
    };

export interface DeliveryResult {
  ok: boolean;
  status: number;
  message: string;
}

const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
const FORMSPREE_ID_PATTERN = /^[a-zA-Z0-9_-]{4,64}$/;

export function sanitizeHeaderText(value: string): string {
  return value.replace(/[\r\n]+/g, ' ').trim();
}

export function validateContactSubmission(payload: unknown): ContactValidationResult {
  if (!payload || typeof payload !== 'object' || Array.isArray(payload)) {
    return {
      valid: false,
      isHoneypot: false,
      errors: {
        message: 'Invalid submission payload.',
      },
    };
  }

  const record = payload as Record<string, unknown>;
  const rawWebsite = typeof record.website === 'string' ? record.website.trim() : '';
  if (rawWebsite.length > 0) {
    return {
      valid: true,
      isHoneypot: true,
      errors: {},
    };
  }

  const name = typeof record.name === 'string' ? sanitizeHeaderText(record.name) : '';
  const email = typeof record.email === 'string' ? sanitizeHeaderText(record.email) : '';
  const organization =
    typeof record.organization === 'string' ? sanitizeHeaderText(record.organization) : '';
  const topic =
    typeof record.topic === 'string'
      ? sanitizeHeaderText(record.topic)
      : 'Portfolio Inquiry';
  const message = typeof record.message === 'string' ? record.message.trim() : '';

  const errors: ContactValidationResult['errors'] = {};

  if (name.length < 2 || name.length > 100) {
    errors.name = 'Please enter your name (between 2 and 100 characters).';
  }

  if (email.length === 0 || email.length > 160 || !EMAIL_PATTERN.test(email)) {
    errors.email = 'Please enter a valid work or personal email address.';
  }

  if (organization.length > 120) {
    errors.organization = 'Organization name must be 120 characters or fewer.';
  }

  if (topic.length === 0 || topic.length > 120) {
    errors.topic = 'Please select a valid inquiry topic.';
  }

  if (message.length < 15 || message.length > 2000) {
    errors.message = 'Please include a message between 15 and 2000 characters.';
  }

  if (Object.keys(errors).length > 0) {
    return {
      valid: false,
      isHoneypot: false,
      errors,
    };
  }

  return {
    valid: true,
    isHoneypot: false,
    errors: {},
    sanitized: {
      name,
      email,
      organization,
      topic,
      message,
    },
  };
}

export function resolveEmailProviderConfig(
  env: Record<string, string | undefined>
): EmailProviderConfig | null {
  const resendKey = env.RESEND_API_KEY?.trim() || '';
  const recipientEmail = env.CONTACT_RECIPIENT_EMAIL?.trim() || '';
  if (resendKey && recipientEmail && EMAIL_PATTERN.test(recipientEmail)) {
    const fromEmail =
      sanitizeHeaderText(env.RESEND_FROM_EMAIL || '') ||
      'Portfolio Contact <onboarding@resend.dev>';
    return {
      provider: 'resend',
      apiKey: resendKey,
      to: recipientEmail,
      from: fromEmail,
    };
  }

  const web3formsKey = env.WEB3FORMS_ACCESS_KEY?.trim() || '';
  if (web3formsKey) {
    return {
      provider: 'web3forms',
      accessKey: web3formsKey,
    };
  }

  const formspreeId = env.FORMSPREE_FORM_ID?.trim() || '';
  if (formspreeId && FORMSPREE_ID_PATTERN.test(formspreeId)) {
    return {
      provider: 'formspree',
      formId: formspreeId,
    };
  }

  return null;
}

export function createRateLimiter(options?: {
  windowMs?: number;
  maxRequests?: number;
  maxEntries?: number;
}) {
  const windowMs = options?.windowMs ?? 15 * 60 * 1000;
  const maxRequests = options?.maxRequests ?? 5;
  const maxEntries = options?.maxEntries ?? 1000;
  const buckets = new Map<string, number[]>();

  return function checkRateLimit(key: string, now = Date.now()): {
    allowed: boolean;
    retryAfterSeconds: number;
  } {
    const cutoff = now - windowMs;
    const existing = (buckets.get(key) ?? []).filter((ts) => ts > cutoff);

    if (existing.length >= maxRequests) {
      const oldest = existing[0] ?? now;
      const retryAfterSeconds = Math.max(1, Math.ceil((oldest + windowMs - now) / 1000));
      buckets.set(key, existing);
      return { allowed: false, retryAfterSeconds };
    }

    if (!buckets.has(key) && buckets.size >= maxEntries) {
      const oldestKey = buckets.keys().next().value;
      if (oldestKey !== undefined) {
        buckets.delete(oldestKey);
      }
    }

    existing.push(now);
    buckets.set(key, existing);
    return { allowed: true, retryAfterSeconds: 0 };
  };
}

export async function deliverContactInquiry(
  submission: ContactSubmissionInput,
  config: EmailProviderConfig,
  fetchFn: typeof fetch = fetch
): Promise<DeliveryResult> {
  const subject = sanitizeHeaderText(
    `[Portfolio Inquiry] ${submission.topic} — ${submission.name}`
  );
  const bodyLines = [
    `Name: ${submission.name}`,
    `Reply-To Email: ${submission.email}`,
    submission.organization ? `Organization / Team: ${submission.organization}` : null,
    `Topic: ${submission.topic}`,
    '',
    'Message:',
    submission.message,
  ]
    .filter((line): line is string => line !== null)
    .join('\n');

  try {
    if (config.provider === 'resend') {
      const response = await fetchFn('https://api.resend.com/emails', {
        method: 'POST',
        headers: {
          Authorization: `Bearer ${config.apiKey}`,
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          from: config.from,
          to: [config.to],
          reply_to: submission.email,
          subject,
          text: bodyLines,
        }),
        signal: AbortSignal.timeout(10000),
      });

      if (!response.ok) {
        return {
          ok: false,
          status: 502,
          message: 'Unable to deliver the inquiry right now. Please try LinkedIn or download the CV.',
        };
      }

      return {
        ok: true,
        status: 200,
        message: 'Your inquiry has been delivered directly without exposing any email address.',
      };
    }

    if (config.provider === 'web3forms') {
      const response = await fetchFn('https://api.web3forms.com/submit', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          Accept: 'application/json',
        },
        body: JSON.stringify({
          access_key: config.accessKey,
          subject,
          from_name: submission.name,
          replyto: submission.email,
          name: submission.name,
          email: submission.email,
          organization: submission.organization || 'Not specified',
          topic: submission.topic,
          message: submission.message,
        }),
        signal: AbortSignal.timeout(10000),
      });

      if (!response.ok) {
        return {
          ok: false,
          status: 502,
          message: 'Unable to deliver the inquiry right now. Please try LinkedIn or download the CV.',
        };
      }

      return {
        ok: true,
        status: 200,
        message: 'Your inquiry has been delivered directly without exposing any email address.',
      };
    }

    const endpoint = `https://formspree.io/f/${encodeURIComponent(config.formId)}`;
    const response = await fetchFn(endpoint, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        Accept: 'application/json',
      },
      body: JSON.stringify({
        _subject: subject,
        name: submission.name,
        email: submission.email,
        organization: submission.organization || 'Not specified',
        topic: submission.topic,
        message: submission.message,
      }),
      signal: AbortSignal.timeout(10000),
    });

    if (!response.ok) {
      return {
        ok: false,
        status: 502,
        message: 'Unable to deliver the inquiry right now. Please try LinkedIn or download the CV.',
      };
    }

    return {
      ok: true,
      status: 200,
      message: 'Your inquiry has been delivered directly without exposing any email address.',
    };
  } catch {
    return {
      ok: false,
      status: 502,
      message: 'Unable to reach the email delivery service right now. Please try again later.',
    };
  }
}

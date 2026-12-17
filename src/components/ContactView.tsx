import { useState } from 'react';
import { Check, Copy, ExternalLink, Mail, MapPin, Phone, Send } from 'lucide-react';
import { PROFILE } from '../data/portfolioData';
import {
  buildMailtoInquiryUrl,
  validateInquiryForm,
  type InquiryFormValues,
} from '../utils/portfolioLogic';

const INITIAL_FORM: InquiryFormValues = {
  name: '',
  email: '',
  organization: '',
  topic: 'Operations & Business Operations Role',
  message: '',
};

const TOPIC_OPTIONS = [
  'Operations & Business Operations Role',
  'Process Improvement & Compliance Operations',
  'Team Leadership & Audit Support',
  'Customer Support & Stakeholder Communication',
  'Excel / Power Pivot Reporting',
];

export function ContactView() {
  const [copiedKey, setCopiedKey] = useState<string | null>(null);
  const [formValues, setFormValues] = useState<InquiryFormValues>(INITIAL_FORM);
  const [formErrors, setFormErrors] = useState<Partial<Record<keyof InquiryFormValues, string>>>({});
  const [submittedValues, setSubmittedValues] = useState<InquiryFormValues | null>(null);

  const handleCopy = async (key: string, text: string) => {
    try {
      await navigator.clipboard.writeText(text);
    } catch {
      // Fallback when clipboard permission is unavailable in headless environments
    }
    setCopiedKey(key);
    window.setTimeout(() => {
      setCopiedKey((current) => (current === key ? null : current));
    }, 2000);
  };

  const handleFieldChange = (field: keyof InquiryFormValues, value: string) => {
    setFormValues((prev) => ({ ...prev, [field]: value }));
    if (formErrors[field]) {
      setFormErrors((prev) => {
        const next = { ...prev };
        delete next[field];
        return next;
      });
    }
  };

  const handleSubmit = (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const validation = validateInquiryForm(formValues);
    if (!validation.valid) {
      setFormErrors(validation.errors);
      return;
    }

    setFormErrors({});
    setSubmittedValues({ ...formValues });
  };

  const handleResetForm = () => {
    setFormValues(INITIAL_FORM);
    setFormErrors({});
    setSubmittedValues(null);
  };

  return (
    <div className="space-y-14 pb-24 pt-12 md:pt-16">
      <section aria-labelledby="contact-heading" className="max-w-2xl space-y-4">
        <p className="text-sm font-medium text-sky-400">Direct Contact</p>
        <h1
          id="contact-heading"
          className="text-3xl font-bold tracking-tight text-slate-50 sm:text-5xl"
        >
          Let&apos;s connect
        </h1>
        <p className="text-base leading-relaxed text-slate-300">
          Open to discussing Operations, Business Operations, Process Improvement, and Compliance Operations roles—as well as customer support, client communications, audit support, and Excel-based reporting.
        </p>
      </section>

      <div className="grid grid-cols-1 gap-10 lg:grid-cols-12">
        {/* Direct Channels */}
        <section aria-label="Direct contact channels" className="space-y-4 lg:col-span-5">
          <div className="rounded-xl border border-slate-800/90 bg-[#0D1526] p-6">
            <div className="flex items-start justify-between gap-4">
              <div className="min-w-0">
                <p className="flex items-center gap-2 text-xs font-medium text-slate-400">
                  <Mail className="h-3.5 w-3.5 text-sky-400" aria-hidden="true" />
                  <span>Email</span>
                </p>
                <a
                  href={PROFILE.emailHref}
                  className="mt-2 block truncate text-base font-semibold text-slate-100 hover:text-sky-400 transition-colors"
                >
                  {PROFILE.email}
                </a>
              </div>
              <button
                type="button"
                onClick={() => handleCopy('email', PROFILE.email)}
                aria-label="Copy email address"
                className="inline-flex min-h-10 items-center gap-1.5 rounded-lg border border-slate-700 px-3 py-2 text-xs font-medium text-slate-200 transition-colors duration-150 hover:border-slate-500 hover:text-white whitespace-nowrap shrink-0 cursor-pointer"
              >
                {copiedKey === 'email' ? (
                  <>
                    <Check className="h-3.5 w-3.5 text-sky-400" aria-hidden="true" />
                    <span>Copied</span>
                  </>
                ) : (
                  <>
                    <Copy className="h-3.5 w-3.5" aria-hidden="true" />
                    <span>Copy</span>
                  </>
                )}
              </button>
            </div>
          </div>

          <div className="rounded-xl border border-slate-800/90 bg-[#0D1526] p-6">
            <div className="flex items-start justify-between gap-4">
              <div className="min-w-0">
                <p className="flex items-center gap-2 text-xs font-medium text-slate-400">
                  <Phone className="h-3.5 w-3.5 text-sky-400" aria-hidden="true" />
                  <span>Phone</span>
                </p>
                <a
                  href={PROFILE.phoneHref}
                  className="mt-2 block font-mono text-base font-medium text-slate-100 tabular-nums hover:text-sky-400 transition-colors"
                >
                  {PROFILE.phoneDisplay}
                </a>
              </div>
              <button
                type="button"
                onClick={() => handleCopy('phone', PROFILE.phoneDisplay)}
                aria-label="Copy phone number"
                className="inline-flex min-h-10 items-center gap-1.5 rounded-lg border border-slate-700 px-3 py-2 text-xs font-medium text-slate-200 transition-colors duration-150 hover:border-slate-500 hover:text-white whitespace-nowrap shrink-0 cursor-pointer"
              >
                {copiedKey === 'phone' ? (
                  <>
                    <Check className="h-3.5 w-3.5 text-sky-400" aria-hidden="true" />
                    <span>Copied</span>
                  </>
                ) : (
                  <>
                    <Copy className="h-3.5 w-3.5" aria-hidden="true" />
                    <span>Copy</span>
                  </>
                )}
              </button>
            </div>
          </div>

          <div className="rounded-xl border border-slate-800/90 bg-[#0D1526] p-6">
            <div className="flex items-start justify-between gap-4">
              <div className="min-w-0">
                <p className="flex items-center gap-2 text-xs font-medium text-slate-400">
                  <ExternalLink className="h-3.5 w-3.5 text-sky-400" aria-hidden="true" />
                  <span>LinkedIn</span>
                </p>
                <a
                  href={PROFILE.linkedinHref}
                  target="_blank"
                  rel="noreferrer"
                  className="mt-2 block truncate text-sm font-semibold text-slate-100 hover:text-sky-400 transition-colors"
                >
                  {PROFILE.linkedinDisplay}
                </a>
              </div>
              <a
                href={PROFILE.linkedinHref}
                target="_blank"
                rel="noreferrer"
                className="inline-flex min-h-10 items-center gap-1.5 rounded-lg border border-slate-700 px-3 py-2 text-xs font-medium text-slate-200 transition-colors duration-150 hover:border-slate-500 hover:text-white whitespace-nowrap shrink-0"
              >
                <span>Open</span>
                <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
              </a>
            </div>
          </div>

          <div className="rounded-xl border border-slate-800/90 bg-[#0D1526] p-6">
            <p className="flex items-center gap-2 text-xs font-medium text-slate-400">
              <MapPin className="h-3.5 w-3.5 text-sky-400" aria-hidden="true" />
              <span>Location</span>
            </p>
            <p className="mt-2 text-base font-semibold text-slate-100">{PROFILE.location}</p>
            <p className="mt-1 text-xs text-slate-400">
              Experienced across India and UK operating hours, including out-of-hours coverage.
            </p>
          </div>
        </section>

        {/* Validated Direct Message Composer */}
        <section
          aria-labelledby="inquiry-form-heading"
          className="rounded-2xl border border-slate-800/90 bg-[#0D1526] p-7 sm:p-8 lg:col-span-7"
        >
          <h2 id="inquiry-form-heading" className="text-xl font-bold tracking-tight text-slate-50">
            Send a message
          </h2>
          <p className="mt-1.5 text-sm text-slate-400">
            Compose a structured inquiry below to prepare a direct email or copy a formatted note.
          </p>

          {submittedValues ? (
            <div data-testid="inquiry-confirmation" className="mt-6 space-y-6">
              <div className="rounded-xl border border-sky-500/30 bg-[#091324] p-5">
                <p className="text-sm font-semibold text-sky-400">Inquiry ready to send</p>
                <p className="mt-1 text-sm text-slate-300">
                  Thank you, {submittedValues.name}. Your message regarding{' '}
                  <span className="font-medium text-slate-100">{submittedValues.topic}</span> is formatted and ready.
                </p>

                <dl className="mt-4 space-y-2 border-t border-slate-800 pt-4 text-xs text-slate-300">
                  <div className="flex justify-between gap-4">
                    <dt className="text-slate-400">From</dt>
                    <dd className="text-right text-slate-100">
                      {submittedValues.name} ({submittedValues.email})
                    </dd>
                  </div>
                  {submittedValues.organization && (
                    <div className="flex justify-between gap-4">
                      <dt className="text-slate-400">Organization</dt>
                      <dd className="text-right text-slate-100">{submittedValues.organization}</dd>
                    </div>
                  )}
                  <div className="pt-2">
                    <dt className="text-slate-400">Message</dt>
                    <dd className="mt-1 whitespace-pre-wrap text-sm text-slate-200">
                      {submittedValues.message}
                    </dd>
                  </div>
                </dl>
              </div>

              <div className="flex flex-wrap items-center gap-3">
                <a
                  href={buildMailtoInquiryUrl(submittedValues)}
                  className="inline-flex min-h-11 items-center gap-2 rounded-lg bg-sky-500 px-5 py-2.5 text-sm font-semibold text-slate-950 transition-colors duration-150 hover:bg-sky-400 whitespace-nowrap shrink-0"
                >
                  <Send className="h-4 w-4" aria-hidden="true" />
                  <span>Open in Email App</span>
                </a>

                <button
                  type="button"
                  onClick={() =>
                    handleCopy(
                      'inquiry-body',
                      `To: ${PROFILE.email}\nSubject: ${submittedValues.topic} — ${submittedValues.name}\n\n${submittedValues.message}`
                    )
                  }
                  className="inline-flex min-h-11 items-center gap-2 rounded-lg border border-slate-700 px-5 py-2.5 text-sm font-medium text-slate-200 transition-colors duration-150 hover:border-slate-500 hover:text-white whitespace-nowrap shrink-0 cursor-pointer"
                >
                  {copiedKey === 'inquiry-body' ? (
                    <>
                      <Check className="h-4 w-4 text-sky-400" aria-hidden="true" />
                      <span>Copied Note</span>
                    </>
                  ) : (
                    <>
                      <Copy className="h-4 w-4" aria-hidden="true" />
                      <span>Copy Formatted Note</span>
                    </>
                  )}
                </button>

                <button
                  type="button"
                  onClick={handleResetForm}
                  className="inline-flex min-h-11 items-center px-3 py-2 text-sm font-medium text-slate-400 hover:text-slate-100 cursor-pointer"
                >
                  Write another message
                </button>
              </div>
            </div>
          ) : (
            <form onSubmit={handleSubmit} noValidate className="mt-6 space-y-5">
              <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
                <div>
                  <label htmlFor="contact-name" className="block text-xs font-medium text-slate-300">
                    Your name <span className="text-sky-400">*</span>
                  </label>
                  <input
                    id="contact-name"
                    name="name"
                    type="text"
                    required
                    value={formValues.name}
                    onChange={(e) => handleFieldChange('name', e.target.value)}
                    aria-invalid={Boolean(formErrors.name)}
                    aria-describedby={formErrors.name ? 'contact-name-error' : undefined}
                    placeholder="Full name"
                    className="mt-1.5 h-11 w-full rounded-lg border border-slate-700/90 bg-[#070C17] px-3.5 text-sm text-slate-100 placeholder:text-slate-500 focus:border-sky-500 focus:outline-none"
                  />
                  {formErrors.name && (
                    <p id="contact-name-error" role="alert" className="mt-1.5 text-xs text-rose-400">
                      {formErrors.name}
                    </p>
                  )}
                </div>

                <div>
                  <label htmlFor="contact-email" className="block text-xs font-medium text-slate-300">
                    Email address <span className="text-sky-400">*</span>
                  </label>
                  <input
                    id="contact-email"
                    name="email"
                    type="email"
                    required
                    value={formValues.email}
                    onChange={(e) => handleFieldChange('email', e.target.value)}
                    aria-invalid={Boolean(formErrors.email)}
                    aria-describedby={formErrors.email ? 'contact-email-error' : undefined}
                    placeholder="name@company.com"
                    className="mt-1.5 h-11 w-full rounded-lg border border-slate-700/90 bg-[#070C17] px-3.5 text-sm text-slate-100 placeholder:text-slate-500 focus:border-sky-500 focus:outline-none"
                  />
                  {formErrors.email && (
                    <p id="contact-email-error" role="alert" className="mt-1.5 text-xs text-rose-400">
                      {formErrors.email}
                    </p>
                  )}
                </div>
              </div>

              <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
                <div>
                  <label htmlFor="contact-org" className="block text-xs font-medium text-slate-300">
                    Organization / Team
                  </label>
                  <input
                    id="contact-org"
                    name="organization"
                    type="text"
                    value={formValues.organization}
                    onChange={(e) => handleFieldChange('organization', e.target.value)}
                    placeholder="Company or team (optional)"
                    className="mt-1.5 h-11 w-full rounded-lg border border-slate-700/90 bg-[#070C17] px-3.5 text-sm text-slate-100 placeholder:text-slate-500 focus:border-sky-500 focus:outline-none"
                  />
                </div>

                <div>
                  <label htmlFor="contact-topic" className="block text-xs font-medium text-slate-300">
                    Topic
                  </label>
                  <select
                    id="contact-topic"
                    name="topic"
                    value={formValues.topic}
                    onChange={(e) => handleFieldChange('topic', e.target.value)}
                    className="mt-1.5 h-11 w-full rounded-lg border border-slate-700/90 bg-[#070C17] px-3.5 text-sm text-slate-100 focus:border-sky-500 focus:outline-none"
                  >
                    {TOPIC_OPTIONS.map((topic) => (
                      <option key={topic} value={topic}>
                        {topic}
                      </option>
                    ))}
                  </select>
                </div>
              </div>

              <div>
                <label htmlFor="contact-message" className="block text-xs font-medium text-slate-300">
                  Message <span className="text-sky-400">*</span>
                </label>
                <textarea
                  id="contact-message"
                  name="message"
                  rows={4}
                  required
                  value={formValues.message}
                  onChange={(e) => handleFieldChange('message', e.target.value)}
                  aria-invalid={Boolean(formErrors.message)}
                  aria-describedby={formErrors.message ? 'contact-message-error' : undefined}
                  placeholder="Share role details, timeline, or how Virendra can help your operations team..."
                  className="mt-1.5 w-full rounded-lg border border-slate-700/90 bg-[#070C17] px-3.5 py-2.5 text-sm text-slate-100 placeholder:text-slate-500 focus:border-sky-500 focus:outline-none"
                />
                {formErrors.message && (
                  <p id="contact-message-error" role="alert" className="mt-1.5 text-xs text-rose-400">
                    {formErrors.message}
                  </p>
                )}
              </div>

              <div className="pt-1">
                <button
                  type="submit"
                  className="inline-flex min-h-11 items-center gap-2 rounded-lg bg-sky-500 px-6 py-2.5 text-sm font-semibold text-slate-950 transition-colors duration-150 hover:bg-sky-400 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-sky-300 whitespace-nowrap shrink-0 cursor-pointer"
                >
                  <Send className="h-4 w-4" aria-hidden="true" />
                  <span>Prepare Inquiry</span>
                </button>
              </div>
            </form>
          )}
        </section>
      </div>
    </div>
  );
}

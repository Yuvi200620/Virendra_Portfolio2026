import { useRef, useState } from 'react';
import {
  Check,
  Copy,
  Download,
  ExternalLink,
  MailCheck,
  MapPin,
  Send,
  ShieldCheck,
} from 'lucide-react';
import { PROFILE } from '../data/portfolioData';
import {
  formatInquirySummaryNote,
  validateInquiryForm,
  type InquiryFormValues,
} from '../utils/portfolioLogic';

const INITIAL_FORM: InquiryFormValues = {
  name: '',
  email: '',
  organization: '',
  topic: 'Business Operations & Operations Management',
  message: '',
};

const TOPIC_OPTIONS = [
  'Business Operations & Operations Management',
  'Process Improvement & Process Excellence',
  'Compliance Operations & Audit Support',
  'MIS and Reporting Analyst Role',
  'Team Leadership & Stakeholder Management',
];

export function ContactView() {
  const [copiedNote, setCopiedNote] = useState(false);
  const [formValues, setFormValues] = useState<InquiryFormValues>(INITIAL_FORM);
  const [honeypot, setHoneypot] = useState('');
  const [formErrors, setFormErrors] = useState<Partial<Record<keyof InquiryFormValues, string>>>({});
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [serverError, setServerError] = useState<string | null>(null);
  const [submittedValues, setSubmittedValues] = useState<InquiryFormValues | null>(null);
  const [confirmationMessage, setConfirmationMessage] = useState<string>('');
  const nameInputRef = useRef<HTMLInputElement | null>(null);

  const handleCopyNote = async (values: InquiryFormValues) => {
    try {
      await navigator.clipboard.writeText(formatInquirySummaryNote(values));
    } catch {
      // Fallback when clipboard permission is unavailable in headless environments
    }
    setCopiedNote(true);
    window.setTimeout(() => setCopiedNote(false), 2000);
  };

  const handleFieldChange = (field: keyof InquiryFormValues, value: string) => {
    setFormValues((prev) => ({ ...prev, [field]: value }));
    if (serverError) {
      setServerError(null);
    }
    if (formErrors[field]) {
      setFormErrors((prev) => {
        const next = { ...prev };
        delete next[field];
        return next;
      });
    }
  };

  const handleSubmit = async (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    setServerError(null);

    const validation = validateInquiryForm(formValues);
    if (!validation.valid) {
      setFormErrors(validation.errors);
      return;
    }

    setFormErrors({});
    setIsSubmitting(true);

    try {
      const response = await fetch('/api/contact', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          ...formValues,
          website: honeypot,
        }),
      });

      const data = (await response.json().catch(() => ({}))) as {
        ok?: boolean;
        message?: string;
        error?: string;
        errors?: Partial<Record<keyof InquiryFormValues, string>>;
      };

      if (!response.ok || !data.ok) {
        if (data.errors) {
          setFormErrors(data.errors);
        }
        setServerError(
          data.error ||
            'Unable to send the inquiry right now. Please connect on LinkedIn or download the official CV PDF.'
        );
        return;
      }

      setSubmittedValues({ ...formValues });
      setConfirmationMessage(
        data.message || 'Your message has been delivered privately to Virendra.'
      );
    } catch {
      setServerError(
        'Network error while sending your message. Please try again or reach out via LinkedIn.'
      );
    } finally {
      setIsSubmitting(false);
    }
  };

  const handleResetForm = () => {
    setFormValues(INITIAL_FORM);
    setHoneypot('');
    setFormErrors({});
    setServerError(null);
    setSubmittedValues(null);
    setConfirmationMessage('');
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
          Open to discussing Business Operations, Operations Management, Process Improvement, Compliance Operations, and MIS/Reporting roles across industries—as well as team leadership, stakeholder management, audit coordination, and Excel-based reporting.
        </p>
      </section>

      <div className="grid grid-cols-1 gap-10 lg:grid-cols-12">
        {/* Protected Channels */}
        <section aria-label="Direct contact channels" className="space-y-4 lg:col-span-5">
          <div className="rounded-xl border border-slate-800/90 bg-[#0D1526] p-6">
            <div className="flex items-start justify-between gap-4">
              <div className="min-w-0">
                <p className="flex items-center gap-2 text-xs font-medium text-slate-400">
                  <ShieldCheck className="h-3.5 w-3.5 text-sky-400" aria-hidden="true" />
                  <span>Protected Direct Email</span>
                </p>
                <p className="mt-2 text-sm font-semibold text-slate-100">
                  Private Server-Backed Contact Form
                </p>
                <p className="mt-1 text-xs leading-relaxed text-slate-400">
                  To protect against automated spam, email addresses are hidden from public HTML and delivered securely via the inquiry form.
                </p>
              </div>
              {!submittedValues && (
                <button
                  type="button"
                  onClick={() => nameInputRef.current?.focus()}
                  className="inline-flex min-h-10 items-center rounded-lg border border-slate-700 px-3 py-2 text-xs font-medium text-slate-200 transition-colors duration-150 hover:border-slate-500 hover:text-white whitespace-nowrap shrink-0 cursor-pointer"
                >
                  Write Message
                </button>
              )}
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
            <div className="flex items-start justify-between gap-4">
              <div className="min-w-0">
                <p className="flex items-center gap-2 text-xs font-medium text-slate-400">
                  <Download className="h-3.5 w-3.5 text-sky-400" aria-hidden="true" />
                  <span>Direct Details for Recruiters</span>
                </p>
                <p className="mt-2 text-sm font-semibold text-slate-100">Official Operations CV (PDF)</p>
                <p className="mt-1 text-xs leading-relaxed text-slate-400">
                  Download the PDF resume for direct phone and email contact details.
                </p>
              </div>
              <a
                href={PROFILE.cvPdfPath}
                download={PROFILE.cvDownloadFilename}
                className="inline-flex min-h-10 items-center gap-1.5 rounded-lg border border-slate-700 px-3 py-2 text-xs font-medium text-slate-200 transition-colors duration-150 hover:border-slate-500 hover:text-white whitespace-nowrap shrink-0"
              >
                <Download className="h-3.5 w-3.5 text-sky-400" aria-hidden="true" />
                <span>Download CV</span>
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

        {/* Server-Backed Private Inquiry Form */}
        <section
          aria-labelledby="inquiry-form-heading"
          className="rounded-2xl border border-slate-800/90 bg-[#0D1526] p-7 sm:p-8 lg:col-span-7"
        >
          <h2 id="inquiry-form-heading" className="text-xl font-bold tracking-tight text-slate-50">
            Send a message
          </h2>
          <p className="mt-1.5 text-sm text-slate-400">
            Messages submitted below are forwarded directly via the server without exposing Virendra&apos;s personal email address on the page.
          </p>

          {submittedValues ? (
            <div data-testid="inquiry-confirmation" className="mt-6 space-y-6">
              <div className="rounded-xl border border-sky-500/30 bg-[#091324] p-5">
                <p className="flex items-center gap-2 text-sm font-semibold text-sky-400">
                  <MailCheck className="h-4 w-4" aria-hidden="true" />
                  <span>Inquiry sent securely</span>
                </p>
                <p className="mt-1.5 text-sm text-slate-300">
                  Thank you, {submittedValues.name}. {confirmationMessage}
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
                  <div className="flex justify-between gap-4">
                    <dt className="text-slate-400">Topic</dt>
                    <dd className="text-right text-slate-100">{submittedValues.topic}</dd>
                  </div>
                  <div className="pt-2">
                    <dt className="text-slate-400">Message</dt>
                    <dd className="mt-1 whitespace-pre-wrap text-sm text-slate-200">
                      {submittedValues.message}
                    </dd>
                  </div>
                </dl>
              </div>

              <div className="flex flex-wrap items-center gap-3">
                <button
                  type="button"
                  onClick={() => handleCopyNote(submittedValues)}
                  className="inline-flex min-h-11 items-center gap-2 rounded-lg border border-slate-700 px-5 py-2.5 text-sm font-medium text-slate-200 transition-colors duration-150 hover:border-slate-500 hover:text-white whitespace-nowrap shrink-0 cursor-pointer"
                >
                  {copiedNote ? (
                    <>
                      <Check className="h-4 w-4 text-sky-400" aria-hidden="true" />
                      <span>Copied Summary</span>
                    </>
                  ) : (
                    <>
                      <Copy className="h-4 w-4" aria-hidden="true" />
                      <span>Copy Summary</span>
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
              {/* Spam honeypot field — invisible to real visitors */}
              <div className="sr-only" aria-hidden="true">
                <label htmlFor="contact-website">Leave this field blank</label>
                <input
                  id="contact-website"
                  name="website"
                  type="text"
                  tabIndex={-1}
                  autoComplete="off"
                  value={honeypot}
                  onChange={(e) => setHoneypot(e.target.value)}
                />
              </div>

              <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
                <div>
                  <label htmlFor="contact-name" className="block text-xs font-medium text-slate-300">
                    Your name <span className="text-sky-400">*</span>
                  </label>
                  <input
                    ref={nameInputRef}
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
                    Your email address <span className="text-sky-400">*</span>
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

              {serverError && (
                <div
                  data-testid="inquiry-error"
                  role="alert"
                  className="space-y-3 rounded-xl border border-rose-500/40 bg-rose-950/30 p-4 text-xs leading-relaxed text-rose-200"
                >
                  <p>{serverError}</p>
                  <div className="flex flex-wrap items-center gap-3">
                    <a
                      href={PROFILE.linkedinHref}
                      target="_blank"
                      rel="noreferrer"
                      className="inline-flex items-center gap-1.5 font-semibold text-sky-400 hover:text-sky-300"
                    >
                      <span>Message on LinkedIn</span>
                      <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
                    </a>
                    <a
                      href={PROFILE.cvPdfPath}
                      download={PROFILE.cvDownloadFilename}
                      className="inline-flex items-center gap-1.5 font-semibold text-sky-400 hover:text-sky-300"
                    >
                      <Download className="h-3.5 w-3.5" aria-hidden="true" />
                      <span>Download Official CV (PDF)</span>
                    </a>
                  </div>
                </div>
              )}

              <div className="pt-1">
                <button
                  type="submit"
                  disabled={isSubmitting}
                  className="inline-flex min-h-11 items-center gap-2 rounded-lg bg-sky-500 px-6 py-2.5 text-sm font-semibold text-slate-950 transition-colors duration-150 hover:bg-sky-400 disabled:cursor-not-allowed disabled:opacity-60 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-sky-300 whitespace-nowrap shrink-0 cursor-pointer"
                >
                  <Send className="h-4 w-4" aria-hidden="true" />
                  <span>{isSubmitting ? 'Sending Inquiry...' : 'Send Inquiry'}</span>
                </button>
              </div>
            </form>
          )}
        </section>
      </div>
    </div>
  );
}

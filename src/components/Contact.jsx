import { useState } from 'react';
import { AnimatePresence, motion } from 'motion/react';
import {
  AlertCircle,
  ArrowDownToLine,
  ArrowUpRight,
  Check,
  CheckCircle2,
  Copy,
  Info,
  Loader2,
  Mail,
  Phone,
  Send,
} from 'lucide-react';
import { GithubIcon, LinkedinIcon } from './BrandIcons';
import { PERSONAL_INFO } from '../data/portfolioData';
import { usePrefersReducedMotion } from '../hooks/usePrefersReducedMotion';
import SectionHeader from './SectionHeader';

const INITIAL_FORM = {
  name: '',
  email: '',
  subject: '',
  message: '',
  botcheck: false,
};

const WEB3FORMS_ENDPOINT = 'https://api.web3forms.com/submit';
const REQUEST_TIMEOUT_MS = 8000;

function validateForm(values) {
  const errors = {};
  if (!values.name.trim() || values.name.trim().length < 2) {
    errors.name = 'Please enter your name (at least 2 characters).';
  }
  const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  if (!values.email.trim() || !emailRegex.test(values.email.trim())) {
    errors.email = 'Please enter a valid email address.';
  }
  if (!values.subject.trim() || values.subject.trim().length < 3) {
    errors.subject = 'Please enter a short subject (at least 3 characters).';
  }
  if (!values.message.trim() || values.message.trim().length < 10) {
    errors.message = 'Please write a message of at least 10 characters.';
  }
  return errors;
}

export default function Contact() {
  const [formData, setFormData] = useState(INITIAL_FORM);
  const [errors, setErrors] = useState({});
  const [touched, setTouched] = useState({});
  const [submitState, setSubmitState] = useState({ status: 'idle', errorMessage: '', sentData: null });
  const [copiedEmail, setCopiedEmail] = useState(false);
  const [copiedDraft, setCopiedDraft] = useState(false);
  const prefersReducedMotion = usePrefersReducedMotion();

  const accessKey = (
    import.meta.env.VITE_WEB3FORMS_KEY ||
    PERSONAL_INFO.web3formsKey ||
    ''
  ).trim();

  const handleChange = (e) => {
    const { name, value } = e.target;
    const nextValues = { ...formData, [name]: value };
    setFormData(nextValues);
    if (touched[name]) {
      setErrors(validateForm(nextValues));
    }
    if (submitState.status === 'error') {
      setSubmitState({ status: 'idle', errorMessage: '', sentData: null });
    }
  };

  const handleBlur = (e) => {
    const { name } = e.target;
    setTouched((prev) => ({ ...prev, [name]: true }));
    setErrors(validateForm(formData));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (formData.botcheck) return;

    const allTouched = { name: true, email: true, subject: true, message: true };
    setTouched(allTouched);
    const validationErrors = validateForm(formData);
    setErrors(validationErrors);

    if (Object.keys(validationErrors).length > 0) return;

    const cleanData = {
      name: formData.name.trim(),
      email: formData.email.trim(),
      subject: formData.subject.trim(),
      message: formData.message.trim(),
    };

    // If no Web3Forms access key is configured yet, prepare instant email/copy actions cleanly
    if (!accessKey) {
      setSubmitState({
        status: 'ready',
        errorMessage: '',
        sentData: cleanData,
      });
      return;
    }

    setSubmitState({ status: 'submitting', errorMessage: '', sentData: null });

    const controller = new AbortController();
    const timeoutId = setTimeout(() => controller.abort(), REQUEST_TIMEOUT_MS);

    try {
      const response = await fetch(WEB3FORMS_ENDPOINT, {
        method: 'POST',
        signal: controller.signal,
        headers: {
          'Content-Type': 'application/json',
          Accept: 'application/json',
        },
        body: JSON.stringify({
          access_key: accessKey,
          name: cleanData.name,
          email: cleanData.email,
          subject: `Portfolio Contact: ${cleanData.subject}`,
          message: cleanData.message,
          from_name: cleanData.name,
          replyto: cleanData.email,
        }),
      });

      const data = await response.json().catch(() => ({}));
      if (!response.ok || data.success !== true) {
        throw new Error(data.message || 'Could not deliver message automatically.');
      }

      setSubmitState({
        status: 'sent',
        errorMessage: '',
        sentData: cleanData,
      });
      setFormData(INITIAL_FORM);
      setTouched({});
      setErrors({});
    } catch (err) {
      const timedOut = err instanceof Error && err.name === 'AbortError';
      setSubmitState({
        status: 'error',
        errorMessage: timedOut
          ? 'The email service timed out. Use "Send via Email App" or "Copy Message" below.'
          : err instanceof Error && err.message
            ? err.message
            : 'Network error while sending message.',
        sentData: null,
      });
    } finally {
      clearTimeout(timeoutId);
    }
  };

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText(PERSONAL_INFO.email);
      setCopiedEmail(true);
      setTimeout(() => setCopiedEmail(false), 2000);
    } catch {
      setCopiedEmail(false);
    }
  };

  const activeDraft = submitState.sentData || formData;

  const handleCopyFallbackMessage = async () => {
    const formatted = `From: ${activeDraft.name} <${activeDraft.email}>\nSubject: ${activeDraft.subject}\n\n${activeDraft.message}`;
    try {
      await navigator.clipboard.writeText(formatted);
      setCopiedDraft(true);
      setTimeout(() => setCopiedDraft(false), 2200);
    } catch {
      setCopiedDraft(false);
    }
  };

  const buildMailtoHref = () => {
    const subject = encodeURIComponent(activeDraft.subject || 'Portfolio Inquiry');
    const body = encodeURIComponent(
      `Hi Arshiya,\n\n${activeDraft.message}\n\n— ${activeDraft.name} (${activeDraft.email})`,
    );
    return `mailto:${PERSONAL_INFO.email}?subject=${subject}&body=${body}`;
  };

  const isSubmitting = submitState.status === 'submitting';

  return (
    <section id="contact" className="relative py-14 sm:py-18 lg:py-20 border-t border-[#DCD6C8]/70">
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <SectionHeader
          index="07"
          eyebrow="Contact"
          title={
            <>
              Let&apos;s build something{' '}
              <span className="font-serif italic font-normal text-[#B8502B]">
                meaningful
              </span>
              .
            </>
          }
          description="Open to software development roles, Flutter jobs, and engineering collaborations."
        />

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-8 items-start">
          {/* Left Direct Channels */}
          <motion.div
            initial={prefersReducedMotion ? false : { opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.25 }}
            transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
            className="lg:col-span-5 space-y-3"
          >
            {/* Direct Contact Card (Email & Phone) */}
            <div className="rounded-2xl border border-[#DCD6C8] bg-[#FFFFFF] p-5 space-y-4">
              <div>
                <div className="flex items-center justify-between mb-1.5">
                  <span className="inline-flex items-center gap-1.5 font-mono text-[11px] uppercase tracking-[0.14em] text-[#B8502B]">
                    <Mail className="h-3.5 w-3.5" aria-hidden="true" />
                    Email
                  </span>
                  <span className="font-mono text-[10px] text-[#706E65]">
                    Direct contact
                  </span>
                </div>
                <p className="text-sm sm:text-base font-semibold text-[#141413] break-all">
                  {PERSONAL_INFO.email}
                </p>
                <div className="mt-2.5 flex flex-wrap gap-2">
                  <a
                    href={`mailto:${PERSONAL_INFO.email}`}
                    className="inline-flex items-center gap-1.5 rounded-full bg-[#141413] px-3.5 py-1.5 text-xs font-semibold text-[#F6F4EF] transition-colors hover:bg-[#B8502B]"
                  >
                    <span>Compose Email</span>
                    <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
                  </a>
                  <button
                    type="button"
                    onClick={handleCopyEmail}
                    className="inline-flex items-center gap-1.5 rounded-full border border-[#DCD6C8] bg-[#F6F4EF] px-3.5 py-1.5 text-xs font-semibold text-[#141413] transition-colors hover:border-[#141413]"
                  >
                    {copiedEmail ? (
                      <>
                        <Check className="h-3.5 w-3.5 text-[#245243]" aria-hidden="true" />
                        <span>Copied</span>
                      </>
                    ) : (
                      <>
                        <Copy className="h-3.5 w-3.5" aria-hidden="true" />
                        <span>Copy Email</span>
                      </>
                    )}
                  </button>
                </div>
              </div>

              <div className="pt-3.5 border-t border-[#EDE9DF] flex items-center justify-between gap-3">
                <div className="flex items-center gap-2.5">
                  <span className="flex h-8 w-8 items-center justify-center rounded-lg bg-[#F6F4EF] border border-[#DCD6C8] text-[#141413]">
                    <Phone className="h-3.5 w-3.5 text-[#B8502B]" aria-hidden="true" />
                  </span>
                  <div>
                    <p className="font-mono text-[10px] uppercase tracking-[0.12em] text-[#706E65]">
                      Phone
                    </p>
                    <p className="text-sm font-semibold text-[#141413]">
                      {PERSONAL_INFO.phone}
                    </p>
                  </div>
                </div>
                <a
                  href={`tel:${PERSONAL_INFO.phone.replace(/\s+/g, '')}`}
                  className="inline-flex items-center gap-1 rounded-full border border-[#DCD6C8] bg-[#F6F4EF] px-3 py-1.5 text-xs font-semibold text-[#141413] transition-colors hover:border-[#141413]"
                >
                  <span>Call</span>
                  <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
                </a>
              </div>
            </div>

            {/* Social Cards */}
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-1 gap-3">
              <a
                href={PERSONAL_INFO.socials.linkedin.url}
                target="_blank"
                rel="noreferrer"
                className="group flex items-center justify-between rounded-2xl border border-[#DCD6C8] bg-[#FFFFFF] p-4 transition-all hover:border-[#141413]/40 hover:-translate-y-0.5"
              >
                <div className="flex items-center gap-3">
                  <span className="flex h-9 w-9 items-center justify-center rounded-xl bg-[#F6F4EF] border border-[#DCD6C8] text-[#141413] group-hover:bg-[#141413] group-hover:text-[#F6F4EF] transition-colors">
                    <LinkedinIcon className="h-4 w-4" />
                  </span>
                  <div>
                    <p className="text-sm font-bold text-[#141413]">LinkedIn</p>
                    <p className="font-mono text-[11px] text-[#706E65]">
                      {PERSONAL_INFO.socials.linkedin.handle}
                    </p>
                  </div>
                </div>
                <ArrowUpRight className="h-4 w-4 text-[#706E65] group-hover:text-[#B8502B]" aria-hidden="true" />
              </a>

              <a
                href={PERSONAL_INFO.socials.github.url}
                target="_blank"
                rel="noreferrer"
                className="group flex items-center justify-between rounded-2xl border border-[#DCD6C8] bg-[#FFFFFF] p-4 transition-all hover:border-[#141413]/40 hover:-translate-y-0.5"
              >
                <div className="flex items-center gap-3">
                  <span className="flex h-9 w-9 items-center justify-center rounded-xl bg-[#F6F4EF] border border-[#DCD6C8] text-[#141413] group-hover:bg-[#141413] group-hover:text-[#F6F4EF] transition-colors">
                    <GithubIcon className="h-4 w-4" />
                  </span>
                  <div>
                    <p className="text-sm font-bold text-[#141413]">GitHub</p>
                    <p className="font-mono text-[11px] text-[#706E65]">
                      {PERSONAL_INFO.socials.github.handle}
                    </p>
                  </div>
                </div>
                <ArrowUpRight className="h-4 w-4 text-[#706E65] group-hover:text-[#B8502B]" aria-hidden="true" />
              </a>
            </div>

            {/* Resume Card */}
            <a
              href={PERSONAL_INFO.resumePath}
              download="Arshiya_Mohammed_Resume.pdf"
              className="flex items-center justify-between rounded-2xl border border-[#141413] bg-[#141413] p-4 text-[#F6F4EF] transition-colors hover:bg-[#B8502B] hover:border-[#B8502B]"
            >
              <div>
                <p className="font-mono text-[10px] uppercase tracking-[0.14em] opacity-80">
                  Curriculum Vitae
                </p>
                <p className="mt-0.5 text-sm font-bold">Download Resume (PDF)</p>
              </div>
              <ArrowDownToLine className="h-4.5 w-4.5" aria-hidden="true" />
            </a>
          </motion.div>

          {/* Right Contact Form */}
          <motion.div
            initial={prefersReducedMotion ? false : { opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.25 }}
            transition={{ duration: 0.5, delay: 0.06, ease: [0.22, 1, 0.36, 1] }}
            className="lg:col-span-7 rounded-2xl border border-[#DCD6C8] bg-[#FFFFFF] p-5 sm:p-7 shadow-[0_16px_42px_-28px_rgba(20,20,19,0.12)]"
          >
            <AnimatePresence mode="wait">
              {submitState.status === 'sent' && submitState.sentData ? (
                <motion.div
                  key="sent-confirmation"
                  initial={{ opacity: 0, y: 12 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -12 }}
                  className="space-y-5"
                >
                  <div className="flex items-start gap-3 rounded-2xl border border-[#245243]/30 bg-[#245243]/8 p-4">
                    <CheckCircle2 className="h-5 w-5 shrink-0 text-[#245243] mt-0.5" aria-hidden="true" />
                    <div>
                      <h3 className="text-base font-bold text-[#141413]">
                        Message delivered to {PERSONAL_INFO.email}
                      </h3>
                      <p className="mt-1 text-sm text-[#4E4D47] leading-relaxed">
                        Thank you, {submitState.sentData.name}. Your message has been received and
                        forwarded to my inbox.
                      </p>
                    </div>
                  </div>

                  <div className="rounded-2xl border border-[#EDE9DF] bg-[#F6F4EF] p-4 space-y-1.5 text-sm">
                    <p>
                      <span className="font-mono text-xs text-[#706E65]">SUBJECT: </span>
                      <span className="font-medium text-[#141413]">{submitState.sentData.subject}</span>
                    </p>
                    <p className="text-[#4E4D47] whitespace-pre-wrap text-xs sm:text-sm">
                      {submitState.sentData.message}
                    </p>
                  </div>

                  <button
                    type="button"
                    onClick={() => setSubmitState({ status: 'idle', errorMessage: '', sentData: null })}
                    className="inline-flex items-center gap-2 rounded-full bg-[#141413] px-5 py-2.5 text-xs font-semibold text-[#F6F4EF] transition-colors hover:bg-[#B8502B]"
                  >
                    <span>Send Another Message</span>
                  </button>
                </motion.div>
              ) : submitState.status === 'ready' && submitState.sentData ? (
                <motion.div
                  key="ready-email-fallback"
                  initial={{ opacity: 0, y: 12 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -12 }}
                  className="space-y-4"
                >
                  <div className="flex items-start gap-3 rounded-2xl border border-[#DCD6C8] bg-[#F6F4EF] p-4">
                    <Info className="h-5 w-5 shrink-0 text-[#B8502B] mt-0.5" aria-hidden="true" />
                    <div>
                      <h3 className="text-base font-bold text-[#141413]">
                        Message validated — send directly via your email app
                      </h3>
                      <p className="mt-1 text-xs sm:text-sm text-[#4E4D47] leading-relaxed">
                        Background API relay needs a Web3Forms access key configured in{' '}
                        <code className="font-mono text-xs">portfolioData.js</code>. Click below to
                        send this message directly to {PERSONAL_INFO.email} right away.
                      </p>
                    </div>
                  </div>

                  <div className="rounded-2xl border border-[#EDE9DF] bg-[#F6F4EF] p-4 space-y-1.5 text-sm">
                    <p>
                      <span className="font-mono text-xs text-[#706E65]">FROM: </span>
                      <span className="font-medium text-[#141413]">
                        {submitState.sentData.name} ({submitState.sentData.email})
                      </span>
                    </p>
                    <p>
                      <span className="font-mono text-xs text-[#706E65]">SUBJECT: </span>
                      <span className="font-medium text-[#141413]">{submitState.sentData.subject}</span>
                    </p>
                    <p className="pt-2 border-t border-[#DCD6C8] text-[#4E4D47] whitespace-pre-wrap text-xs sm:text-sm">
                      {submitState.sentData.message}
                    </p>
                  </div>

                  <div className="flex flex-wrap items-center gap-2.5">
                    <a
                      href={buildMailtoHref()}
                      className="inline-flex items-center gap-2 rounded-full bg-[#141413] px-5 py-2.5 text-xs sm:text-sm font-semibold text-[#F6F4EF] transition-colors hover:bg-[#B8502B]"
                    >
                      <Mail className="h-4 w-4" aria-hidden="true" />
                      <span>Open in Email App</span>
                    </a>
                    <button
                      type="button"
                      onClick={handleCopyFallbackMessage}
                      className="inline-flex items-center gap-2 rounded-full border border-[#DCD6C8] bg-[#FFFFFF] px-4 py-2.5 text-xs sm:text-sm font-semibold text-[#141413] transition-colors hover:border-[#141413]"
                    >
                      {copiedDraft ? (
                        <>
                          <Check className="h-4 w-4 text-[#245243]" aria-hidden="true" />
                          <span>Copied</span>
                        </>
                      ) : (
                        <>
                          <Copy className="h-4 w-4" aria-hidden="true" />
                          <span>Copy Message</span>
                        </>
                      )}
                    </button>
                    <button
                      type="button"
                      onClick={() => setSubmitState({ status: 'idle', errorMessage: '', sentData: null })}
                      className="ml-auto text-xs font-semibold text-[#4E4D47] underline underline-offset-4 hover:text-[#141413]"
                    >
                      Edit message
                    </button>
                  </div>
                </motion.div>
              ) : (
                <motion.form
                  key="contact-form"
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  exit={{ opacity: 0 }}
                  onSubmit={handleSubmit}
                  noValidate
                  className="space-y-4"
                >
                  <input
                    type="checkbox"
                    name="botcheck"
                    checked={formData.botcheck}
                    onChange={(e) => setFormData((p) => ({ ...p, botcheck: e.target.checked }))}
                    className="hidden"
                    tabIndex={-1}
                    aria-hidden="true"
                  />

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div>
                      <label
                        htmlFor="contact-name"
                        className="block font-mono text-xs uppercase tracking-[0.12em] text-[#4E4D47] mb-1.5"
                      >
                        Name
                      </label>
                      <input
                        id="contact-name"
                        name="name"
                        type="text"
                        value={formData.name}
                        onChange={handleChange}
                        onBlur={handleBlur}
                        disabled={isSubmitting}
                        placeholder="Your full name"
                        aria-invalid={Boolean(touched.name && errors.name)}
                        aria-describedby={errors.name ? 'error-name' : undefined}
                        className={`w-full rounded-xl border bg-[#F6F4EF]/65 px-4 py-2.5 text-sm text-[#141413] placeholder:text-[#706E65] transition-colors focus:bg-[#FFFFFF] focus:outline-none ${
                          touched.name && errors.name
                            ? 'border-[#B8502B]'
                            : 'border-[#DCD6C8] focus:border-[#141413]'
                        }`}
                      />
                      {touched.name && errors.name && (
                        <p id="error-name" className="mt-1.5 flex items-center gap-1 text-xs text-[#B8502B]">
                          <AlertCircle className="h-3.5 w-3.5" aria-hidden="true" />
                          {errors.name}
                        </p>
                      )}
                    </div>

                    <div>
                      <label
                        htmlFor="contact-email"
                        className="block font-mono text-xs uppercase tracking-[0.12em] text-[#4E4D47] mb-1.5"
                      >
                        Email
                      </label>
                      <input
                        id="contact-email"
                        name="email"
                        type="email"
                        value={formData.email}
                        onChange={handleChange}
                        onBlur={handleBlur}
                        disabled={isSubmitting}
                        placeholder="you@example.com"
                        aria-invalid={Boolean(touched.email && errors.email)}
                        aria-describedby={errors.email ? 'error-email' : undefined}
                        className={`w-full rounded-xl border bg-[#F6F4EF]/65 px-4 py-2.5 text-sm text-[#141413] placeholder:text-[#706E65] transition-colors focus:bg-[#FFFFFF] focus:outline-none ${
                          touched.email && errors.email
                            ? 'border-[#B8502B]'
                            : 'border-[#DCD6C8] focus:border-[#141413]'
                        }`}
                      />
                      {touched.email && errors.email && (
                        <p id="error-email" className="mt-1.5 flex items-center gap-1 text-xs text-[#B8502B]">
                          <AlertCircle className="h-3.5 w-3.5" aria-hidden="true" />
                          {errors.email}
                        </p>
                      )}
                    </div>
                  </div>

                  <div>
                    <label
                      htmlFor="contact-subject"
                      className="block font-mono text-xs uppercase tracking-[0.12em] text-[#4E4D47] mb-1.5"
                    >
                      Subject
                    </label>
                    <input
                      id="contact-subject"
                      name="subject"
                      type="text"
                      value={formData.subject}
                      onChange={handleChange}
                      onBlur={handleBlur}
                      disabled={isSubmitting}
                      placeholder="Job opportunity, project collaboration..."
                      aria-invalid={Boolean(touched.subject && errors.subject)}
                      aria-describedby={errors.subject ? 'error-subject' : undefined}
                      className={`w-full rounded-xl border bg-[#F6F4EF]/65 px-4 py-2.5 text-sm text-[#141413] placeholder:text-[#706E65] transition-colors focus:bg-[#FFFFFF] focus:outline-none ${
                        touched.subject && errors.subject
                          ? 'border-[#B8502B]'
                          : 'border-[#DCD6C8] focus:border-[#141413]'
                      }`}
                    />
                    {touched.subject && errors.subject && (
                      <p id="error-subject" className="mt-1.5 flex items-center gap-1 text-xs text-[#B8502B]">
                        <AlertCircle className="h-3.5 w-3.5" aria-hidden="true" />
                        {errors.subject}
                      </p>
                    )}
                  </div>

                  <div>
                    <label
                      htmlFor="contact-message"
                      className="block font-mono text-xs uppercase tracking-[0.12em] text-[#4E4D47] mb-1.5"
                    >
                      Message
                    </label>
                    <textarea
                      id="contact-message"
                      name="message"
                      rows={4}
                      value={formData.message}
                      onChange={handleChange}
                      onBlur={handleBlur}
                      disabled={isSubmitting}
                      placeholder="Tell me about the role, project, or conversation..."
                      aria-invalid={Boolean(touched.message && errors.message)}
                      aria-describedby={errors.message ? 'error-message' : undefined}
                      className={`w-full rounded-xl border bg-[#F6F4EF]/65 px-4 py-2.5 text-sm text-[#141413] placeholder:text-[#706E65] transition-colors focus:bg-[#FFFFFF] focus:outline-none resize-y ${
                        touched.message && errors.message
                          ? 'border-[#B8502B]'
                          : 'border-[#DCD6C8] focus:border-[#141413]'
                      }`}
                    />
                    {touched.message && errors.message && (
                      <p id="error-message" className="mt-1.5 flex items-center gap-1 text-xs text-[#B8502B]">
                        <AlertCircle className="h-3.5 w-3.5" aria-hidden="true" />
                        {errors.message}
                      </p>
                    )}
                  </div>

                  {submitState.status === 'error' && (
                    <div className="rounded-xl border border-[#B8502B]/40 bg-[#B8502B]/8 p-3.5 space-y-2.5">
                      <p className="flex items-start gap-2 text-xs text-[#B8502B]">
                        <AlertCircle className="h-4 w-4 shrink-0 mt-0.5" aria-hidden="true" />
                        <span>{submitState.errorMessage}</span>
                      </p>
                      <div className="flex flex-wrap gap-2">
                        <a
                          href={buildMailtoHref()}
                          className="inline-flex items-center gap-1.5 rounded-full bg-[#141413] px-3.5 py-1.5 text-xs font-semibold text-[#F6F4EF] hover:bg-[#B8502B]"
                        >
                          <Mail className="h-3.5 w-3.5" aria-hidden="true" />
                          <span>Send via Email App</span>
                        </a>
                        <button
                          type="button"
                          onClick={handleCopyFallbackMessage}
                          className="inline-flex items-center gap-1.5 rounded-full border border-[#DCD6C8] bg-[#FFFFFF] px-3.5 py-1.5 text-xs font-semibold text-[#141413] hover:border-[#141413]"
                        >
                          {copiedDraft ? (
                            <>
                              <Check className="h-3.5 w-3.5 text-[#245243]" aria-hidden="true" />
                              <span>Copied</span>
                            </>
                          ) : (
                            <>
                              <Copy className="h-3.5 w-3.5" aria-hidden="true" />
                              <span>Copy Message</span>
                            </>
                          )}
                        </button>
                      </div>
                    </div>
                  )}

                  <div className="flex flex-wrap items-center justify-between gap-4 pt-1">
                    <p className="text-xs text-[#706E65]">
                      {accessKey
                        ? `Delivers directly to ${PERSONAL_INFO.email}.`
                        : `Prepares email to ${PERSONAL_INFO.email}.`}
                    </p>
                    <button
                      type="submit"
                      disabled={isSubmitting}
                      data-cursor="SEND"
                      className="inline-flex items-center gap-2 rounded-full bg-[#141413] px-6 py-3 text-sm font-semibold text-[#F6F4EF] transition-colors hover:bg-[#B8502B] disabled:opacity-60"
                    >
                      {isSubmitting ? (
                        <>
                          <Loader2 className="h-4 w-4 animate-spin" aria-hidden="true" />
                          <span>Sending...</span>
                        </>
                      ) : (
                        <>
                          <span>Send Message</span>
                          <Send className="h-4 w-4" aria-hidden="true" />
                        </>
                      )}
                    </button>
                  </div>
                </motion.form>
              )}
            </AnimatePresence>
          </motion.div>
        </div>
      </div>
    </section>
  );
}

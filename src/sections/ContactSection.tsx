import { useState, type FormEvent } from 'react';
import {
  Mail,
  Github,
  Instagram,
  Copy,
  Check,
  Send,
  ExternalLink,
} from 'lucide-react';
import { motion } from 'motion/react';
import { profileData } from '../data/profile';
import { SectionHeader } from '../components/SectionHeader';

export function ContactSection() {
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [subject, setSubject] = useState('');
  const [message, setMessage] = useState('');
  const [errorMessage, setErrorMessage] = useState<string | null>(null);
  const [draftPrepared, setDraftPrepared] = useState(false);
  const [copiedEmail, setCopiedEmail] = useState(false);
  const [copiedDraft, setCopiedDraft] = useState(false);

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText(profileData.email);
      setCopiedEmail(true);
      setTimeout(() => setCopiedEmail(false), 2000);
    } catch {
      // Clipboard API may be restricted in some environments
    }
  };

  const buildMailtoHref = () => {
    const mailSubject = subject.trim() || `Portfolio Inquiry from ${name.trim()}`;
    const mailBody = [
      `Name: ${name.trim()}`,
      `Email: ${email.trim()}`,
      '',
      message.trim(),
    ].join('\n');

    return `mailto:${profileData.email}?subject=${encodeURIComponent(
      mailSubject
    )}&body=${encodeURIComponent(mailBody)}`;
  };

  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    setErrorMessage(null);

    if (!name.trim() || !email.trim() || !subject.trim() || !message.trim()) {
      setErrorMessage('Please fill in your name, email address, subject, and message.');
      return;
    }

    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(email.trim())) {
      setErrorMessage('Please enter a valid email address.');
      return;
    }

    setDraftPrepared(true);
    window.location.href = buildMailtoHref();
  };

  const handleCopyDraft = async () => {
    const text = `To: ${profileData.email}\nSubject: ${subject.trim()}\nFrom: ${name.trim()} (${email.trim()})\n\n${message.trim()}`;
    try {
      await navigator.clipboard.writeText(text);
      setCopiedDraft(true);
      setTimeout(() => setCopiedDraft(false), 2000);
    } catch {
      // Ignore clipboard failure
    }
  };

  return (
    <section id="contact" className="bg-white py-20 sm:py-24 dark:bg-[#0D0D0F]">
      <div className="mx-auto max-w-6xl px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.15 }}
          transition={{ duration: 0.4, ease: [0.16, 1, 0.3, 1] }}
        >
          <SectionHeader
            kicker="Contact"
            title="Let's connect."
            description="Open to software development internships, collaborative academic or technical projects, and entry-level developer opportunities."
          />

          <div className="mt-12 grid grid-cols-1 gap-10 lg:grid-cols-12 lg:gap-12">
            {/* Left Column: Direct Channels & Download CV */}
            <div className="space-y-6 lg:col-span-5">
              <div className="rounded-2xl border border-neutral-200 bg-[#FAFAFA] p-6 dark:border-neutral-800 dark:bg-[#161619]">
                <h3 className="font-display text-base font-semibold text-neutral-900 dark:text-white">
                  Direct Contact
                </h3>

                <div className="mt-5 divide-y divide-neutral-200/80 dark:divide-neutral-800">
                  {/* Email */}
                  <div className="flex items-center justify-between gap-3 pb-4">
                    <div className="min-w-0">
                      <p className="text-xs font-medium text-neutral-500 dark:text-neutral-400">
                        Email
                      </p>
                      <a
                        href={`mailto:${profileData.email}`}
                        className="mt-0.5 flex items-center gap-2 truncate text-sm font-medium text-neutral-900 hover:text-blue-600 dark:text-neutral-100 dark:hover:text-blue-400"
                      >
                        <Mail className="h-4 w-4 shrink-0 text-neutral-500 dark:text-neutral-400" />
                        <span className="truncate">{profileData.email}</span>
                      </a>
                    </div>
                    <button
                      type="button"
                      onClick={handleCopyEmail}
                      aria-label="Copy email address"
                      className="inline-flex h-9 items-center gap-1.5 rounded-lg border border-neutral-200 bg-white px-3 text-xs font-medium text-neutral-700 transition-colors hover:bg-neutral-100 dark:border-neutral-800 dark:bg-neutral-900 dark:text-neutral-300 dark:hover:bg-neutral-800 shrink-0"
                    >
                      {copiedEmail ? (
                        <>
                          <Check className="h-3.5 w-3.5 text-blue-600 dark:text-blue-400" />
                          <span>Copied</span>
                        </>
                      ) : (
                        <>
                          <Copy className="h-3.5 w-3.5" />
                          <span>Copy</span>
                        </>
                      )}
                    </button>
                  </div>

                  {/* GitHub */}
                  <div className="flex items-center justify-between gap-3 py-4">
                    <div className="min-w-0">
                      <p className="text-xs font-medium text-neutral-500 dark:text-neutral-400">
                        GitHub
                      </p>
                      <a
                        href={profileData.githubUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="mt-0.5 flex items-center gap-2 truncate text-sm font-medium text-neutral-900 hover:text-blue-600 dark:text-neutral-100 dark:hover:text-blue-400"
                      >
                        <Github className="h-4 w-4 shrink-0 text-neutral-500 dark:text-neutral-400" />
                        <span className="truncate">github.com/{profileData.githubHandle}</span>
                      </a>
                    </div>
                    <a
                      href={profileData.githubUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      aria-label="Open GitHub profile"
                      className="inline-flex h-9 w-9 items-center justify-center rounded-lg border border-neutral-200 bg-white text-neutral-600 transition-colors hover:bg-neutral-100 dark:border-neutral-800 dark:bg-neutral-900 dark:text-neutral-400 dark:hover:bg-neutral-800 shrink-0"
                    >
                      <ExternalLink className="h-3.5 w-3.5" />
                    </a>
                  </div>

                  {/* Instagram */}
                  <div className="flex items-center justify-between gap-3 pt-4">
                    <div className="min-w-0">
                      <p className="text-xs font-medium text-neutral-500 dark:text-neutral-400">
                        Instagram
                      </p>
                      <a
                        href={profileData.instagramUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="mt-0.5 flex items-center gap-2 truncate text-sm font-medium text-neutral-900 hover:text-blue-600 dark:text-neutral-100 dark:hover:text-blue-400"
                      >
                        <Instagram className="h-4 w-4 shrink-0 text-neutral-500 dark:text-neutral-400" />
                        <span className="truncate">@{profileData.instagramHandle}</span>
                      </a>
                    </div>
                    <a
                      href={profileData.instagramUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      aria-label="Open Instagram profile"
                      className="inline-flex h-9 w-9 items-center justify-center rounded-lg border border-neutral-200 bg-white text-neutral-600 transition-colors hover:bg-neutral-100 dark:border-neutral-800 dark:bg-neutral-900 dark:text-neutral-400 dark:hover:bg-neutral-800 shrink-0"
                    >
                      <ExternalLink className="h-3.5 w-3.5" />
                    </a>
                  </div>
                </div>
              </div>
            </div>

            {/* Right Column: Honest Client-Side Contact Form */}
            <div className="rounded-2xl border border-neutral-200 bg-[#FAFAFA] p-6 sm:p-8 dark:border-neutral-800 dark:bg-[#161619] lg:col-span-7">
              <h3 className="font-display text-lg font-semibold text-neutral-900 dark:text-white">
                Send a Message
              </h3>
              <p className="mt-1.5 text-sm text-neutral-600 dark:text-neutral-400">
                This portfolio runs as a static frontend. Submitting opens a pre-filled draft in your email app addressed to{' '}
                <span className="font-medium text-neutral-800 dark:text-neutral-200">
                  {profileData.email}
                </span>
                .
              </p>

              <form onSubmit={handleSubmit} noValidate className="mt-6 space-y-5">
                <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
                  <div>
                    <label
                      htmlFor="contact-name"
                      className="block text-xs font-medium text-neutral-700 dark:text-neutral-300"
                    >
                      Name
                    </label>
                    <input
                      id="contact-name"
                      type="text"
                      required
                      value={name}
                      onChange={(e) => setName(e.target.value)}
                      placeholder="Your name"
                      className="mt-1.5 w-full rounded-xl border border-neutral-200 bg-white px-3.5 py-2.5 text-sm text-neutral-900 placeholder:text-neutral-400 focus:border-blue-600 focus:outline-none focus:ring-2 focus:ring-blue-600/20 dark:border-neutral-800 dark:bg-neutral-900 dark:text-white dark:placeholder:text-neutral-500"
                    />
                  </div>

                  <div>
                    <label
                      htmlFor="contact-email"
                      className="block text-xs font-medium text-neutral-700 dark:text-neutral-300"
                    >
                      Email
                    </label>
                    <input
                      id="contact-email"
                      type="email"
                      required
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                      placeholder="you@example.com"
                      className="mt-1.5 w-full rounded-xl border border-neutral-200 bg-white px-3.5 py-2.5 text-sm text-neutral-900 placeholder:text-neutral-400 focus:border-blue-600 focus:outline-none focus:ring-2 focus:ring-blue-600/20 dark:border-neutral-800 dark:bg-neutral-900 dark:text-white dark:placeholder:text-neutral-500"
                    />
                  </div>
                </div>

                <div>
                  <label
                    htmlFor="contact-subject"
                    className="block text-xs font-medium text-neutral-700 dark:text-neutral-300"
                  >
                    Subject
                  </label>
                  <input
                    id="contact-subject"
                    type="text"
                    required
                    value={subject}
                    onChange={(e) => setSubject(e.target.value)}
                    placeholder="Internship inquiry or project collaboration"
                    className="mt-1.5 w-full rounded-xl border border-neutral-200 bg-white px-3.5 py-2.5 text-sm text-neutral-900 placeholder:text-neutral-400 focus:border-blue-600 focus:outline-none focus:ring-2 focus:ring-blue-600/20 dark:border-neutral-800 dark:bg-neutral-900 dark:text-white dark:placeholder:text-neutral-500"
                  />
                </div>

                <div>
                  <label
                    htmlFor="contact-message"
                    className="block text-xs font-medium text-neutral-700 dark:text-neutral-300"
                  >
                    Message
                  </label>
                  <textarea
                    id="contact-message"
                    rows={5}
                    required
                    value={message}
                    onChange={(e) => setMessage(e.target.value)}
                    placeholder="Write your message here..."
                    className="mt-1.5 w-full resize-y rounded-xl border border-neutral-200 bg-white px-3.5 py-2.5 text-sm text-neutral-900 placeholder:text-neutral-400 focus:border-blue-600 focus:outline-none focus:ring-2 focus:ring-blue-600/20 dark:border-neutral-800 dark:bg-neutral-900 dark:text-white dark:placeholder:text-neutral-500"
                  />
                </div>

                {errorMessage && (
                  <p role="alert" className="text-xs font-medium text-red-600 dark:text-red-400">
                    {errorMessage}
                  </p>
                )}

                {draftPrepared && (
                  <div
                    role="status"
                    className="flex flex-wrap items-center justify-between gap-3 rounded-xl border border-neutral-200 bg-white p-3.5 text-xs text-neutral-700 dark:border-neutral-800 dark:bg-neutral-900 dark:text-neutral-300"
                  >
                    <span>
                      Email draft prepared in your mail client. If it did not open, copy the draft or email directly.
                    </span>
                    <button
                      type="button"
                      onClick={handleCopyDraft}
                      className="inline-flex items-center gap-1.5 rounded-lg border border-neutral-200 px-2.5 py-1.5 text-xs font-medium text-neutral-800 hover:bg-neutral-100 dark:border-neutral-700 dark:text-neutral-200 dark:hover:bg-neutral-800"
                    >
                      {copiedDraft ? (
                        <>
                          <Check className="h-3.5 w-3.5 text-blue-600 dark:text-blue-400" />
                          <span>Copied Draft</span>
                        </>
                      ) : (
                        <>
                          <Copy className="h-3.5 w-3.5" />
                          <span>Copy Draft</span>
                        </>
                      )}
                    </button>
                  </div>
                )}

                <div className="flex items-center justify-end">
                  <button
                    type="submit"
                    className="inline-flex min-h-[44px] items-center gap-2 rounded-xl bg-blue-600 px-5 py-2.5 text-sm font-medium text-white transition-colors hover:bg-blue-700 dark:bg-blue-500 dark:hover:bg-blue-600 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-600"
                  >
                    <Send className="h-4 w-4" />
                    <span>Open Email Draft</span>
                  </button>
                </div>
              </form>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}

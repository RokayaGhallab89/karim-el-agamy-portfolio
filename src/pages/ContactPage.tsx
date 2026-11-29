import { FormEvent, useMemo, useState } from 'react';
import { ArrowUpRight, Check, CheckCircle2, Copy, Mail, MessageCircle } from 'lucide-react';
import { assets, profile, socialLinks } from '../data/portfolio';
import { PageShell } from '../components/PageShell';
import { ResilientImage } from '../components/ResilientImage';

interface FormErrors {
  name?: string;
  email?: string;
  projectType?: string;
  message?: string;
}

const projectTypes = [
  'Commercial',
  'BTS',
  'Reels',
  'Promo',
  'Branded Content',
  'Other Inquiry',
];

export function ContactPage() {
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [projectType, setProjectType] = useState(projectTypes[0]);
  const [message, setMessage] = useState('');
  const [errors, setErrors] = useState<FormErrors>({});
  const [lastMailtoHref, setLastMailtoHref] = useState<string | null>(null);
  const [submittedNote, setSubmittedNote] = useState<string | null>(null);
  const [copied, setCopied] = useState(false);

  const validate = (): FormErrors => {
    const next: FormErrors = {};
    if (!name.trim()) next.name = 'Please enter your name.';
    if (!email.trim() || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim())) {
      next.email = 'Please enter a valid email address.';
    }
    if (!projectType.trim()) next.projectType = 'Please choose a project type.';
    if (message.trim().length < 10) {
      next.message = 'Please share a brief overview (at least 10 characters).';
    }
    return next;
  };

  const buildInquiryText = () =>
    `Project Inquiry for ${profile.name}\nName: ${name.trim()}\nEmail: ${email.trim()}\nProject Type: ${projectType}\n\nMessage:\n${message.trim()}`;

  const whatsappHref = useMemo(() => {
    const cleanName = name.trim();
    const cleanMsg = message.trim();
    const lines = [
      `Hello Karim, I would like to discuss a ${projectType} editing project.`,
      cleanName ? `Name: ${cleanName}` : null,
      email.trim() ? `Email: ${email.trim()}` : null,
      cleanMsg ? `Brief: ${cleanMsg}` : null,
    ].filter(Boolean);
    return `${profile.whatsappBaseUrl}?text=${encodeURIComponent(lines.join('\n'))}`;
  }, [email, message, name, projectType]);

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    const validation = validate();
    setErrors(validation);
    if (Object.keys(validation).length > 0) return;

    const subject = encodeURIComponent(`[Portfolio Inquiry] ${projectType} — ${name.trim()}`);
    const body = encodeURIComponent(buildInquiryText());
    const mailtoHref = `mailto:${profile.email}?subject=${subject}&body=${body}`;

    setLastMailtoHref(mailtoHref);
    setSubmittedNote(
      `Email draft prepared for ${profile.email} with your name, email, ${projectType} scope, and message.`
    );
    window.location.href = mailtoHref;
  };

  const handleCopy = async () => {
    const validation = validate();
    setErrors(validation);
    if (Object.keys(validation).length > 0) return;
    try {
      await navigator.clipboard.writeText(buildInquiryText());
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2500);
    } catch {
      setSubmittedNote('Clipboard access is unavailable in this browser.');
    }
  };

  return (
    <PageShell pageTitle="Contact">
      <section className="mx-auto max-w-[1440px] px-6 pb-24 pt-14 lg:px-12 lg:pt-20">
        <div className="mb-10 flex items-center justify-between border-b border-white/12 pb-6">
          <span className="font-mono text-xs tracking-[0.24em] text-[#D89B4E] tabular-nums">
            06 / CONTACT
          </span>
          <span className="text-xs text-[#B4AAA0]">{profile.location}</span>
        </div>

        <div className="flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between">
          <div className="max-w-3xl">
            <h1 className="font-display text-4xl font-semibold tracking-tight text-[#F4F0E9] sm:text-6xl lg:text-7xl">
              LET’S MAKE SOMETHING WORTH WATCHING.
            </h1>
            <p className="mt-5 text-lg text-[#B4AAA0]">
              Have a story to tell? Let’s bring it to life.
            </p>
            <div className="relative aspect-[3/4] min-h-[380px] overflow-hidden border border-white/12 bg-[#111215] lg:aspect-auto lg:flex-1">
              <ResilientImage
                src={assets.photos.doorContact}
                sizes="(min-width: 1024px) 40vw, 94vw"
                alt="Portrait of Karim El Agamy in a navy blazer over a light collared shirt with warm rim lighting"
                style={{
                  objectPosition: '54% 22%',
                  filter: 'saturate(0.96) contrast(1.04)',
                }}
                className="h-full w-full object-cover lg:absolute lg:inset-0"
              />
              <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#08090B]/60 via-transparent to-transparent"
              />
            </div>
          </div>

          <a
            href={profile.cvUrl}
            download={profile.cvFilename}
            className="inline-flex items-center gap-2 self-start border border-white/25 bg-[#111215] px-6 py-3.5 text-xs font-medium uppercase tracking-[0.18em] text-[#F4F0E9] whitespace-nowrap shrink-0 transition-colors hover:border-[#D89B4E]/60 hover:bg-[#191A1F] lg:self-end"
          >
            <span>DOWNLOAD CV ↓</span>
          </a>
        </div>

        <div className="mt-14 grid grid-cols-1 gap-12 lg:grid-cols-12">
          {/* Contact Form */}
          <div className="lg:col-span-7">
            <form
              noValidate
              onSubmit={handleSubmit}
              className="space-y-6 border border-white/12 bg-[#111215] p-6 sm:p-8"
            >
              <div className="grid grid-cols-1 gap-6 sm:grid-cols-2">
                <div>
                  <label
                    htmlFor="contact-name"
                    className="block text-xs font-medium uppercase tracking-[0.16em] text-[#B4AAA0]"
                  >
                    Name
                  </label>
                  <input
                    id="contact-name"
                    type="text"
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    placeholder="Your full name"
                    className="mt-2.5 w-full border border-white/15 bg-[#08090B] px-4 py-3 text-sm text-[#F4F0E9] placeholder:text-[#B4AAA0]/45 focus:border-[#F0BD75] focus:outline-none"
                  />
                  {errors.name && (
                    <p className="mt-1.5 text-xs text-red-400" role="alert">
                      {errors.name}
                    </p>
                  )}
                </div>

                <div>
                  <label
                    htmlFor="contact-email"
                    className="block text-xs font-medium uppercase tracking-[0.16em] text-[#B4AAA0]"
                  >
                    Email
                  </label>
                  <input
                    id="contact-email"
                    type="email"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    placeholder="you@studio.com"
                    className="mt-2.5 w-full border border-white/15 bg-[#08090B] px-4 py-3 text-sm text-[#F4F0E9] placeholder:text-[#B4AAA0]/45 focus:border-[#F0BD75] focus:outline-none"
                  />
                  {errors.email && (
                    <p className="mt-1.5 text-xs text-red-400" role="alert">
                      {errors.email}
                    </p>
                  )}
                </div>
              </div>

              <div>
                <label
                  htmlFor="contact-type"
                  className="block text-xs font-medium uppercase tracking-[0.16em] text-[#B4AAA0]"
                >
                  Project Type
                </label>
                <select
                  id="contact-type"
                  value={projectType}
                  onChange={(e) => setProjectType(e.target.value)}
                  className="mt-2.5 w-full border border-white/15 bg-[#08090B] px-4 py-3 text-sm text-[#F4F0E9] focus:border-[#F0BD75] focus:outline-none"
                >
                  {projectTypes.map((type) => (
                    <option key={type} value={type}>
                      {type}
                    </option>
                  ))}
                </select>
              </div>

              <div>
                <label
                  htmlFor="contact-message"
                  className="block text-xs font-medium uppercase tracking-[0.16em] text-[#B4AAA0]"
                >
                  Message
                </label>
                <textarea
                  id="contact-message"
                  rows={5}
                  value={message}
                  onChange={(e) => setMessage(e.target.value)}
                  placeholder="Share project scope, runtime, timeline, or deliverables..."
                  className="mt-2.5 w-full border border-white/15 bg-[#08090B] px-4 py-3 text-sm text-[#F4F0E9] placeholder:text-[#B4AAA0]/45 focus:border-[#F0BD75] focus:outline-none"
                />
                {errors.message && (
                  <p className="mt-1.5 text-xs text-red-400" role="alert">
                    {errors.message}
                  </p>
                )}
              </div>

              <div className="flex flex-wrap items-center gap-3 pt-2">
                <button
                  type="submit"
                  className="inline-flex items-center gap-2 bg-[#F0BD75] px-6 py-3.5 text-xs font-semibold uppercase tracking-[0.18em] text-[#08090B] whitespace-nowrap shrink-0 transition-opacity hover:opacity-90"
                >
                  <Mail className="h-3.5 w-3.5" aria-hidden="true" />
                  <span>Send via Email</span>
                </button>

                <a
                  href={whatsappHref}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 border border-[#D89B4E]/55 bg-[#191A1F] px-5 py-3.5 text-xs font-medium uppercase tracking-[0.16em] text-[#F0BD75] whitespace-nowrap shrink-0 transition-colors hover:border-[#F0BD75] hover:bg-[#1F2128]"
                >
                  <MessageCircle className="h-3.5 w-3.5" aria-hidden="true" />
                  <span>WhatsApp</span>
                </a>

                <button
                  type="button"
                  onClick={handleCopy}
                  className="inline-flex items-center gap-2 border border-white/20 bg-[#08090B] px-5 py-3.5 text-xs font-medium uppercase tracking-[0.16em] text-[#F4F0E9] whitespace-nowrap shrink-0 transition-colors hover:border-[#D89B4E]/60"
                >
                  {copied ? (
                    <>
                      <Check className="h-3.5 w-3.5 text-[#F0BD75]" aria-hidden="true" />
                      <span>Copied Summary</span>
                    </>
                  ) : (
                    <>
                      <Copy className="h-3.5 w-3.5" aria-hidden="true" />
                      <span>Copy Inquiry Summary</span>
                    </>
                  )}
                </button>
              </div>

              {submittedNote && (
                <div
                  role="status"
                  className="flex flex-col gap-2 border border-[#D89B4E]/50 bg-[#08090B] px-4 py-3.5 text-xs leading-relaxed text-[#F4F0E9]"
                >
                  <div className="flex items-center gap-2 font-medium text-[#F0BD75]">
                    <CheckCircle2 className="h-4 w-4 shrink-0" aria-hidden="true" />
                    <span>Email Ready</span>
                  </div>
                  <p className="text-[#B4AAA0]">{submittedNote}</p>
                  {lastMailtoHref && (
                    <a
                      href={lastMailtoHref}
                      className="inline-flex items-center gap-1.5 self-start text-[#F0BD75] hover:underline"
                    >
                      <span>Open mail client again</span>
                      <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
                    </a>
                  )}
                </div>
              )}
            </form>
          </div>

          {/* Direct Links & Professional Portrait */}
          <div className="flex flex-col justify-between gap-8 lg:col-span-5">
            <div className="border border-white/12 bg-[#111215] p-6 sm:p-8">
              <h2 className="text-xs font-medium uppercase tracking-[0.22em] text-[#D89B4E]">
                Direct Channels
              </h2>
              <dl className="mt-5 divide-y divide-white/10 border-t border-white/10">
                {socialLinks.map((item) => {
                  const isExternal = item.href?.startsWith('http');
                  return (
                    <div
                      key={item.label}
                      className="flex items-center justify-between gap-4 py-4 text-sm"
                    >
                      <dt className="text-[#B4AAA0]">{item.label}</dt>
                      <dd className="text-right">
                        {item.href ? (
                          <a
                            href={item.href}
                            target={isExternal ? '_blank' : undefined}
                            rel={isExternal ? 'noreferrer' : undefined}
                            className="inline-flex items-center gap-1.5 font-medium text-[#F4F0E9] hover:text-[#F0BD75] hover:underline"
                          >
                            <span>{item.value}</span>
                            {isExternal && (
                              <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
                            )}
                          </a>
                        ) : (
                          <span className="text-[#F4F0E9]">{item.value}</span>
                        )}
                      </dd>
                    </div>
                  );
                })}
              </dl>
            </div>

            <div className="relative min-h-[380px] flex-1 overflow-hidden border border-white/12 bg-[#111215]">
              <ResilientImage
                src={assets.photos.doorContact}
                sizes="(min-width: 1024px) 40vw, 94vw"
                alt="Portrait of Karim El Agamy in a navy dotted shirt seated at his desk"
                style={{
                  objectPosition: '46% 24%',
                  filter: 'saturate(0.95) contrast(1.04)',
                }}
                className="h-full w-full object-cover lg:absolute lg:inset-0"
              />
              <div
                aria-hidden="true"
                className="absolute inset-0 bg-gradient-to-t from-[#08090B]/60 via-transparent to-transparent"
              />
            </div>
          </div>
        </div>
      </section>
    </PageShell>
  );
}

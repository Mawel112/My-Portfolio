import { type FormEvent, useState } from 'react';
import {
  Check,
  Copy,
  Facebook,
  Github,
  Instagram,
  Linkedin,
  Mail,
  MapPin,
  MessageCircle,
  Send,
} from 'lucide-react';
import { PROFILE } from '../data/portfolioData';

export function Contact() {
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [subject, setSubject] = useState('');
  const [message, setMessage] = useState('');
  const [copied, setCopied] = useState(false);
  const [submittedChannel, setSubmittedChannel] = useState<'email' | 'whatsapp' | null>(null);
  const [error, setError] = useState('');

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText(PROFILE.email);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2200);
    } catch {
      setCopied(false);
    }
  };

  const buildMessageText = () => {
    return `Hello Suhaib,\n\nName: ${name.trim()}\nEmail: ${email.trim()}\nSubject: ${subject.trim() || 'Portfolio Inquiry'}\n\n${message.trim()}`;
  };

  const handleEmailSubmit = (e: FormEvent) => {
    e.preventDefault();
    if (!name.trim() || !email.trim() || !message.trim()) {
      setError('Please enter your name, email, and message before sending.');
      return;
    }
    setError('');
    const mailtoHref = `mailto:${PROFILE.email}?subject=${encodeURIComponent(
      subject.trim() || `Portfolio message from ${name.trim()}`,
    )}&body=${encodeURIComponent(buildMessageText())}`;
    const link = document.createElement('a');
    link.href = mailtoHref;
    link.click();
    setSubmittedChannel('email');
  };

  const handleWhatsAppSend = () => {
    if (!message.trim()) {
      setError('Please write a short message before opening WhatsApp.');
      return;
    }
    setError('');
    const waHref = `${PROFILE.whatsappUrl}?text=${encodeURIComponent(buildMessageText())}`;
    const link = document.createElement('a');
    link.href = waHref;
    link.target = '_blank';
    link.rel = 'noopener noreferrer';
    link.click();
    setSubmittedChannel('whatsapp');
  };

  const socials = [
    {
      name: 'GitHub',
      handle: PROFILE.githubHandle,
      href: PROFILE.githubUrl,
      icon: Github,
      iconBg: 'bg-violet-500',
    },
    {
      name: 'LinkedIn',
      handle: PROFILE.linkedinHandle,
      href: PROFILE.linkedinUrl,
      icon: Linkedin,
      iconBg: 'bg-sky-500',
    },
    {
      name: 'Facebook',
      handle: PROFILE.facebookHandle,
      href: PROFILE.facebookUrl,
      icon: Facebook,
      iconBg: 'bg-blue-600',
    },
    {
      name: 'Instagram',
      handle: PROFILE.instagramHandle,
      href: PROFILE.instagramUrl,
      icon: Instagram,
      iconBg: 'bg-pink-500',
    },
  ];

  return (
    <section id="contact" className="relative py-20 sm:py-24">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="text-center">
          <p className="inline-flex items-center gap-2 rounded-full border border-teal-500/35 bg-teal-500/10 px-4 py-1.5 text-xs font-medium text-teal-300">
            <MessageCircle className="h-3.5 w-3.5" aria-hidden="true" />
            <span>Let&apos;s Connect</span>
          </p>
          <h2 className="mt-4 text-balance text-3xl font-bold tracking-tight sm:text-4xl lg:text-5xl">
            <span className="bg-gradient-to-r from-emerald-400 via-cyan-400 to-violet-400 bg-clip-text text-transparent">
              Get In Touch
            </span>
          </h2>
          <p className="mx-auto mt-3 max-w-xl text-sm text-slate-400 sm:text-base">
            Have a project in mind or want to collaborate? I&apos;d love to hear from you!
          </p>
        </div>

        {/* Top 3 contact cards */}
        <div className="mt-12 grid gap-5 md:grid-cols-3">
          <div className="flex flex-col items-center rounded-2xl border border-slate-800/90 bg-[#0f172a]/85 px-6 py-7 text-center transition-colors hover:border-cyan-500/40">
            <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-cyan-500 text-slate-950">
              <Mail className="h-6 w-6" aria-hidden="true" />
            </div>
            <h3 className="mt-4 text-base font-bold text-white">Email</h3>
            <a
              href={`mailto:${PROFILE.email}`}
              className="mt-1 break-all text-sm font-medium text-teal-400 hover:text-teal-300"
            >
              {PROFILE.email}
            </a>
            <button
              type="button"
              onClick={handleCopyEmail}
              className="mt-3 inline-flex items-center gap-1.5 text-xs font-medium text-slate-400 transition-colors hover:text-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-teal-400 rounded"
            >
              {copied ? (
                <>
                  <Check className="h-3.5 w-3.5 text-emerald-400" aria-hidden="true" />
                  <span className="text-emerald-400">Email copied</span>
                </>
              ) : (
                <>
                  <Copy className="h-3.5 w-3.5" aria-hidden="true" />
                  <span>Copy email</span>
                </>
              )}
            </button>
          </div>

          <a
            href={PROFILE.whatsappUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="flex flex-col items-center rounded-2xl border border-slate-800/90 bg-[#0f172a]/85 px-6 py-7 text-center transition-colors hover:border-emerald-500/40 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-emerald-400"
          >
            <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-emerald-500 text-slate-950">
              <MessageCircle className="h-6 w-6" aria-hidden="true" />
            </div>
            <h3 className="mt-4 text-base font-bold text-white">WhatsApp / Phone</h3>
            <p className="mt-1 text-sm font-medium tabular-nums text-emerald-400">
              {PROFILE.phoneDisplay}
            </p>
            <p className="mt-3 text-xs text-slate-400">Chat on WhatsApp</p>
          </a>

          <div className="flex flex-col items-center rounded-2xl border border-slate-800/90 bg-[#0f172a]/85 px-6 py-7 text-center transition-colors hover:border-pink-500/40">
            <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-gradient-to-br from-fuchsia-500 to-pink-500 text-white">
              <MapPin className="h-6 w-6" aria-hidden="true" />
            </div>
            <h3 className="mt-4 text-base font-bold text-white">Location</h3>
            <p className="mt-1 text-sm font-medium text-teal-400">{PROFILE.location}</p>
            <p className="mt-3 text-xs text-slate-400">{PROFILE.education}</p>
          </div>
        </div>

        {/* Lower 2-column layout: Form + Socials/WhatsApp */}
        <div className="mt-8 grid gap-6 lg:grid-cols-12">
          {/* Contact Form */}
          <div className="rounded-2xl border border-slate-800/90 bg-[#0f172a]/85 p-6 sm:p-8 lg:col-span-6">
            <h3 className="text-xl font-bold text-white">Send a Message</h3>
            <p className="mt-1 text-xs text-slate-400">
              Fill out the form below to open your message in Email or WhatsApp.
            </p>

            <form onSubmit={handleEmailSubmit} className="mt-6 space-y-4" noValidate>
              <div>
                <label htmlFor="contact-name" className="sr-only">
                  Your Name
                </label>
                <input
                  id="contact-name"
                  type="text"
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  placeholder="Your Name"
                  required
                  className="w-full rounded-lg border border-slate-700/80 bg-[#0a1120] px-4 py-3 text-sm text-white placeholder-slate-500 transition-colors focus:border-teal-400 focus:outline-none focus:ring-1 focus:ring-teal-400"
                />
              </div>

              <div>
                <label htmlFor="contact-email" className="sr-only">
                  Your Email
                </label>
                <input
                  id="contact-email"
                  type="email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="Your Email"
                  required
                  className="w-full rounded-lg border border-slate-700/80 bg-[#0a1120] px-4 py-3 text-sm text-white placeholder-slate-500 transition-colors focus:border-teal-400 focus:outline-none focus:ring-1 focus:ring-teal-400"
                />
              </div>

              <div>
                <label htmlFor="contact-subject" className="sr-only">
                  Subject
                </label>
                <input
                  id="contact-subject"
                  type="text"
                  value={subject}
                  onChange={(e) => setSubject(e.target.value)}
                  placeholder="Subject"
                  className="w-full rounded-lg border border-slate-700/80 bg-[#0a1120] px-4 py-3 text-sm text-white placeholder-slate-500 transition-colors focus:border-teal-400 focus:outline-none focus:ring-1 focus:ring-teal-400"
                />
              </div>

              <div>
                <label htmlFor="contact-message" className="sr-only">
                  Your Message
                </label>
                <textarea
                  id="contact-message"
                  rows={5}
                  value={message}
                  onChange={(e) => setMessage(e.target.value)}
                  placeholder="Your Message"
                  required
                  className="w-full resize-none rounded-lg border border-slate-700/80 bg-[#0a1120] px-4 py-3 text-sm text-white placeholder-slate-500 transition-colors focus:border-teal-400 focus:outline-none focus:ring-1 focus:ring-teal-400"
                />
              </div>

              {error && (
                <p role="alert" className="text-xs font-medium text-rose-400">
                  {error}
                </p>
              )}

              {submittedChannel && !error && (
                <p role="status" className="text-xs font-medium text-emerald-400">
                  {submittedChannel === 'email'
                    ? 'Your email client has been opened with your message ready to send.'
                    : 'WhatsApp has been opened with your message ready to send.'}
                </p>
              )}

              <div className="flex flex-col gap-3 sm:flex-row">
                <button
                  type="submit"
                  className="inline-flex min-h-[46px] flex-1 items-center justify-center gap-2 whitespace-nowrap rounded-lg bg-gradient-to-r from-emerald-400 to-cyan-400 px-5 py-3 text-sm font-semibold text-slate-950 transition-opacity hover:opacity-95 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-cyan-300"
                >
                  <Send className="h-4 w-4" aria-hidden="true" />
                  <span>Send via Email</span>
                </button>
                <button
                  type="button"
                  onClick={handleWhatsAppSend}
                  className="inline-flex min-h-[46px] items-center justify-center gap-2 whitespace-nowrap rounded-lg border border-emerald-500/40 bg-emerald-500/10 px-5 py-3 text-sm font-semibold text-emerald-300 transition-colors hover:bg-emerald-500/20 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-emerald-400"
                >
                  <MessageCircle className="h-4 w-4" aria-hidden="true" />
                  <span>WhatsApp</span>
                </button>
              </div>
            </form>
          </div>

          {/* Right column: Socials grid + Instant messaging card */}
          <div className="flex flex-col gap-6 lg:col-span-6">
            <div className="rounded-2xl border border-slate-800/90 bg-[#0f172a]/85 p-6 sm:p-8">
              <h3 className="text-xl font-bold text-white">Connect on Social Media</h3>
              <div className="mt-5 grid grid-cols-2 gap-4">
                {socials.map(({ name: socialName, handle, href, icon: Icon, iconBg }) => (
                  <a
                    key={socialName}
                    href={href}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex flex-col items-center justify-center rounded-xl border border-slate-800 bg-[#131d33]/80 px-4 py-5 text-center transition-colors hover:border-teal-500/40 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-teal-400"
                  >
                    <div
                      className={`flex h-11 w-11 items-center justify-center rounded-full text-white ${iconBg}`}
                    >
                      <Icon className="h-5 w-5" aria-hidden="true" />
                    </div>
                    <span className="mt-3 text-sm font-semibold text-white">{socialName}</span>
                    <span className="mt-0.5 truncate max-w-full text-xs text-slate-400">
                      {handle}
                    </span>
                  </a>
                ))}
              </div>
            </div>

            <div className="rounded-2xl border border-emerald-500/30 bg-[#0c2329]/85 p-6 sm:p-7">
              <h3 className="text-lg font-bold text-white">Prefer instant messaging?</h3>
              <p className="mt-1.5 text-sm text-slate-300">
                Reach out directly via WhatsApp for a faster response!
              </p>
              <a
                href={PROFILE.whatsappUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="mt-5 inline-flex min-h-[46px] w-full items-center justify-center gap-2 whitespace-nowrap rounded-lg bg-emerald-500 px-5 py-3 text-sm font-semibold text-slate-950 transition-colors hover:bg-emerald-400 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-emerald-300"
              >
                <MessageCircle className="h-4 w-4" aria-hidden="true" />
                <span>Chat on WhatsApp</span>
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

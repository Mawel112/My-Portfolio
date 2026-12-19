import { ArrowUp, Github, Linkedin, Mail, MessageCircle } from 'lucide-react';
import { PROFILE } from '../data/portfolioData';
import { ConstellationBackdrop } from './ConstellationBackdrop';

export function Footer() {
  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <footer className="relative overflow-hidden border-t border-slate-800/80 bg-[#070d18]">
      <ConstellationBackdrop className="opacity-30" />

      <div className="relative mx-auto max-w-6xl px-4 py-10 sm:px-6 lg:px-8">
        <div className="flex flex-col items-center justify-between gap-6 sm:flex-row">
          <div className="text-center sm:text-left">
            <p className="font-display text-lg font-bold tracking-tight">
              <span className="text-teal-400">{PROFILE.brandFirst}</span>{' '}
              <span className="text-white">{PROFILE.brandLast}</span>
            </p>
            <p className="mt-1 text-xs text-slate-400 sm:text-sm">
              {PROFILE.certification} · {PROFILE.education} · {PROFILE.location}
            </p>
          </div>

          <div className="flex items-center gap-4 text-slate-400">
            <a
              href={PROFILE.githubUrl}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="GitHub"
              className="transition-colors hover:text-teal-300"
            >
              <Github className="h-5 w-5" />
            </a>
            <a
              href={PROFILE.linkedinUrl}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="LinkedIn"
              className="transition-colors hover:text-cyan-300"
            >
              <Linkedin className="h-5 w-5" />
            </a>
            <a
              href={`mailto:${PROFILE.email}`}
              aria-label="Email"
              className="transition-colors hover:text-emerald-300"
            >
              <Mail className="h-5 w-5" />
            </a>
            <a
              href={PROFILE.whatsappUrl}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="WhatsApp"
              className="transition-colors hover:text-emerald-400"
            >
              <MessageCircle className="h-5 w-5" />
            </a>
          </div>
        </div>

        <div className="mt-8 flex flex-col items-center gap-4 border-t border-slate-800/80 pt-6">
          <button
            type="button"
            onClick={scrollToTop}
            aria-label="Back to top"
            className="inline-flex h-11 w-11 items-center justify-center rounded-full bg-teal-500 text-slate-950 shadow-lg shadow-teal-500/25 transition-transform duration-150 hover:scale-105 hover:bg-teal-400 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-teal-300"
          >
            <ArrowUp className="h-5 w-5" />
          </button>
          <p className="text-xs text-slate-500">
            © {new Date().getFullYear()} {PROFILE.fullName}. All rights reserved.
          </p>
        </div>
      </div>

      {/* Subtle floating WhatsApp button matching the reference screenshot */}
      <a
        href={PROFILE.whatsappUrl}
        target="_blank"
        rel="noopener noreferrer"
        aria-label="Chat on WhatsApp"
        className="fixed bottom-5 right-5 z-40 inline-flex h-12 w-12 items-center justify-center rounded-full bg-teal-500 text-slate-950 shadow-lg shadow-teal-500/30 transition-transform duration-150 hover:scale-105 hover:bg-teal-400 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-teal-300"
      >
        <MessageCircle className="h-6 w-6" />
      </a>
    </footer>
  );
}

import {
  ArrowDown,
  Award,
  Code2,
  Database,
  Github,
  Instagram,
  Layers,
  Linkedin,
  Mail,
  Smartphone,
  Sparkles,
} from 'lucide-react';
import { HERO_STATS, PROFILE } from '../data/portfolioData';

const STAT_ICONS = {
  code: Code2,
  award: Award,
  layers: Layers,
  smartphone: Smartphone,
};

export function Hero() {
  const scrollTo = (id: string) => {
    const el = document.getElementById(id);
    if (el) {
      el.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  return (
    <section
      id="home"
      className="relative flex min-h-screen flex-col justify-center overflow-hidden bg-[#060c18] pt-24 pb-10 sm:pt-28"
    >
      {/* Subtle ambient deep-navy radial lighting matching the screenshot */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0"
        style={{
          background:
            'radial-gradient(circle at 72% 48%, rgba(20, 184, 166, 0.08) 0%, rgba(56, 189, 248, 0.03) 32%, transparent 60%), radial-gradient(circle at 18% 22%, rgba(16, 185, 129, 0.05) 0%, transparent 45%)',
        }}
      />

      <div className="relative mx-auto w-full max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="grid items-center gap-12 lg:grid-cols-12 lg:gap-8">
          {/* Left column — includes stat cards right underneath social icons */}
          <div className="lg:col-span-6">
            <p className="mb-5 inline-flex items-center gap-2 rounded-full border border-emerald-500/35 bg-emerald-500/10 px-4 py-1.5 font-serif text-xs font-medium text-emerald-400">
              <Sparkles className="h-3.5 w-3.5" aria-hidden="true" />
              <span>{PROFILE.availability}</span>
            </p>

            <h1 className="font-serif text-[clamp(2.85rem,5.2vw,4.35rem)] font-bold leading-[1.06] tracking-tight text-slate-100">
              <span className="block">Hi, I&apos;m</span>
              <span className="mt-1 block bg-gradient-to-r from-emerald-400 via-teal-400 to-cyan-400 bg-clip-text text-transparent">
                {PROFILE.fullName}
              </span>
            </h1>

            <p className="mt-4 font-serif text-[clamp(1.25rem,2.1vw,1.6rem)] font-bold leading-snug text-slate-100">
              {PROFILE.title} &amp; {PROFILE.subtitle}
            </p>

            <p className="mt-4 max-w-md font-serif text-[15px] leading-relaxed text-slate-400">
              {PROFILE.heroSummary}
            </p>

            {/* Primary CTA buttons */}
            <div className="mt-7 flex flex-wrap items-center gap-3.5">
              <button
                type="button"
                onClick={() => scrollTo('projects')}
                className="inline-flex min-h-[44px] items-center gap-2 whitespace-nowrap rounded-lg bg-gradient-to-r from-emerald-400 to-cyan-400 px-6 py-2.5 font-serif text-sm font-bold text-slate-950 transition-transform duration-150 hover:scale-[1.02] hover:brightness-110 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-cyan-300"
              >
                <span>View My Work</span>
                <ArrowDown className="h-4 w-4" aria-hidden="true" />
              </button>

              <button
                type="button"
                onClick={() => scrollTo('contact')}
                className="inline-flex min-h-[44px] items-center gap-2 whitespace-nowrap rounded-lg border border-emerald-500/40 bg-emerald-500/6 px-6 py-2.5 font-serif text-sm font-semibold text-emerald-400 transition-colors duration-150 hover:border-emerald-400 hover:bg-emerald-500/14 hover:text-emerald-300 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-emerald-400"
              >
                <Mail className="h-4 w-4" aria-hidden="true" />
                <span>Get In Touch</span>
              </button>
            </div>

            {/* Social icon circles */}
            <div className="mt-7 flex items-center gap-3">
              <a
                href={PROFILE.githubUrl}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="GitHub profile"
                className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-slate-700/80 bg-[#0d1626] text-slate-300 transition-colors hover:border-emerald-400/60 hover:text-emerald-300 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-emerald-400"
              >
                <Github className="h-4 w-4" />
              </a>
              <a
                href={PROFILE.linkedinUrl}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="LinkedIn profile"
                className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-slate-700/80 bg-[#0d1626] text-slate-300 transition-colors hover:border-cyan-400/60 hover:text-cyan-300 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-cyan-400"
              >
                <Linkedin className="h-4 w-4" />
              </a>
              <a
                href={PROFILE.instagramUrl}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Instagram profile"
                className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-slate-700/80 bg-[#0d1626] text-slate-300 transition-colors hover:border-violet-400/60 hover:text-violet-300 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-violet-400"
              >
                <Instagram className="h-4 w-4" />
              </a>
              <a
                href={`mailto:${PROFILE.email}`}
                aria-label="Send email"
                className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-slate-700/80 bg-[#0d1626] text-slate-300 transition-colors hover:border-teal-400/60 hover:text-teal-300 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-teal-400"
              >
                <Mail className="h-4 w-4" />
              </a>
            </div>

            {/* 3 compact stat cards inside left column matching reference screenshot */}
            <div className="mt-8 grid max-w-lg grid-cols-3 gap-3.5">
              {HERO_STATS.map((stat) => {
                const Icon = STAT_ICONS[stat.icon];
                return (
                  <div
                    key={stat.label}
                    className="flex flex-col items-center justify-center rounded-xl border border-slate-800/90 bg-[#0d1525]/90 px-3 py-4 text-center transition-colors hover:border-slate-700"
                  >
                    <Icon className={`mb-1.5 h-5 w-5 ${stat.accent}`} aria-hidden="true" />
                    <p
                      className={`font-serif tabular-nums text-xl font-bold sm:text-2xl ${stat.accent}`}
                    >
                      {stat.value}
                    </p>
                    <p className="mt-1 font-serif text-[11px] leading-tight text-slate-400 sm:text-xs">
                      {stat.label}
                    </p>
                  </div>
                );
              })}
            </div>
          </div>

          {/* Right column: Glowing ring separated by a dark gap from the circular portrait */}
          <div className="flex justify-center lg:col-span-6 lg:justify-center">
            <div className="relative flex h-[320px] w-[320px] items-center justify-center sm:h-[390px] sm:w-[390px] lg:h-[430px] lg:w-[430px]">
              {/* Soft wide ambient glow */}
              <div
                aria-hidden="true"
                className="hero-ring-gradient absolute inset-0 rounded-full opacity-20 blur-2xl"
              />

              {/* Outer thin gradient ring with dark inner gap */}
              <div className="hero-ring-gradient relative h-full w-full rounded-full p-[3px]">
                <div className="flex h-full w-full items-center justify-center rounded-full bg-[#060c18] p-3.5 sm:p-4">
                  <div className="h-full w-full overflow-hidden rounded-full bg-[#0d1628] shadow-2xl shadow-black/50">
                    <img
                      src={PROFILE.portraitUrl}
                      alt={`Portrait of ${PROFILE.fullName}, Full-Stack Developer`}
                      referrerPolicy="no-referrer"
                      className="h-full w-full object-cover object-center"
                    />
                  </div>
                </div>
              </div>

              {/* Floating green code circle top-right */}
              <div
                aria-hidden="true"
                className="absolute -right-1 -top-1 flex h-12 w-12 items-center justify-center rounded-full bg-emerald-500 text-white shadow-lg shadow-emerald-500/35 sm:right-2 sm:top-0 sm:h-14 sm:w-14"
              >
                <Code2 className="h-6 w-6" />
              </div>

              {/* Floating cyan database circle bottom-left */}
              <div
                aria-hidden="true"
                className="absolute -bottom-1 -left-1 flex h-12 w-12 items-center justify-center rounded-full bg-cyan-400 text-white shadow-lg shadow-cyan-400/35 sm:bottom-2 sm:left-0 sm:h-14 sm:w-14"
              >
                <Database className="h-6 w-6" />
              </div>
            </div>
          </div>
        </div>

        {/* Bottom subtle scroll indicator arrow matching the screenshot */}
        <div className="mt-8 flex justify-center lg:mt-4 lg:pr-24">
          <button
            type="button"
            onClick={() => scrollTo('about')}
            aria-label="Scroll to About section"
            className="inline-flex h-9 w-9 items-center justify-center rounded-full text-slate-400 transition-colors hover:text-emerald-400 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-emerald-400"
          >
            <ArrowDown className="h-5 w-5" />
          </button>
        </div>
      </div>
    </section>
  );
}

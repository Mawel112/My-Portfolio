import {
  Award,
  Code2,
  Database,
  GitBranch,
  GraduationCap,
  Layout,
  Lightbulb,
  MapPin,
  Rocket,
  Sparkles,
  Target,
  Trophy,
  Users,
  Layers,
} from 'lucide-react';
import {
  ABOUT_HIGHLIGHTS,
  CORE_VALUES,
  PROFESSIONAL_GOALS,
  PROFILE,
} from '../data/portfolioData';

const HIGHLIGHT_ICONS = {
  award: Award,
  code: Code2,
  graduation: GraduationCap,
  database: Database,
  git: GitBranch,
};

const GOAL_ICONS = {
  rocket: Rocket,
  layers: Layers,
  lightbulb: Lightbulb,
  users: Users,
};

const VALUE_ICONS = {
  layout: Layout,
  sparkles: Sparkles,
  target: Target,
};

export function About() {
  return (
    <section id="about" className="relative py-20 sm:py-24">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        {/* Section header */}
        <div className="text-center">
          <p className="inline-flex items-center gap-2 rounded-full border border-teal-500/35 bg-teal-500/10 px-4 py-1.5 text-xs font-medium text-teal-300">
            <Sparkles className="h-3.5 w-3.5" aria-hidden="true" />
            <span>Get to Know Me</span>
          </p>
          <h2 className="mt-4 text-balance text-3xl font-bold tracking-tight sm:text-4xl lg:text-5xl">
            <span className="bg-gradient-to-r from-emerald-400 via-cyan-400 to-violet-400 bg-clip-text text-transparent">
              About Me
            </span>
          </h2>
          <p className="mx-auto mt-3 max-w-2xl text-sm text-slate-400 sm:text-base">
            Turning ideas into practical, user-friendly digital solutions from {PROFILE.location}
          </p>
        </div>

        {/* Main bio container */}
        <div className="mt-12 rounded-2xl border border-slate-800/90 bg-[#0f172a]/80 p-6 sm:p-10">
          <div className="space-y-4 text-[15px] leading-relaxed text-slate-300 sm:text-base">
            <p>
              Hello! I&apos;m{' '}
              <span className="font-semibold text-emerald-400">{PROFILE.fullName}</span>, a{' '}
              <span className="font-semibold text-cyan-400">{PROFILE.certification}</span> and a
              graduate of <span className="font-semibold text-emerald-400">Telesom Academy</span>,
              based in <span className="font-semibold text-slate-100">{PROFILE.location}</span>. I
              specialize in developing modern, responsive, and user-friendly web applications, with
              an interest in both frontend and backend development.
            </p>
            <p>
              I enjoy transforming ideas into practical digital solutions by combining creativity,
              logical thinking, and technical skills. I am passionate about building websites and
              applications that solve real-world problems, improve user experiences, and support
              business growth.
            </p>
            <p>
              My development journey has equipped me with practical knowledge of modern web
              technologies, including{' '}
              <span className="font-semibold text-cyan-400">
                HTML, CSS, JavaScript, and React
              </span>
              , along with backend proficiency in{' '}
              <span className="font-semibold text-emerald-400">
                Node.js, Express.js, and MongoDB
              </span>
              . I also have experience working with{' '}
              <span className="font-semibold text-violet-400">Git and GitHub</span> for version
              control and project collaboration.
            </p>
            <p className="text-slate-400">
              <span className="font-semibold text-slate-200">My Goal:</span> {PROFILE.goal}
            </p>
          </div>

          {/* 4 highlight cards */}
          <div className="mt-8 grid gap-4 sm:grid-cols-2">
            {ABOUT_HIGHLIGHTS.map((item) => {
              const Icon = HIGHLIGHT_ICONS[item.icon];
              return (
                <div
                  key={item.title}
                  className="flex items-center gap-4 rounded-xl border border-slate-800 bg-[#131d33]/80 p-4 transition-colors hover:border-slate-700"
                >
                  <div
                    className={`flex h-11 w-11 shrink-0 items-center justify-center rounded-lg ${item.color}`}
                  >
                    <Icon className="h-5 w-5" aria-hidden="true" />
                  </div>
                  <div>
                    <h3 className="text-sm font-semibold text-white">{item.title}</h3>
                    <p className="mt-0.5 text-xs text-slate-400">{item.description}</p>
                  </div>
                </div>
              );
            })}
          </div>

          {/* Professional Goals (matching Achievements & Highlights layout) */}
          <div className="mt-8 rounded-xl border border-slate-800 bg-[#111a2e]/85 p-6">
            <h3 className="flex items-center gap-2 text-lg font-semibold text-emerald-400">
              <Trophy className="h-5 w-5" aria-hidden="true" />
              <span>Professional Goals</span>
            </h3>
            <div className="mt-5 grid gap-4 sm:grid-cols-2">
              {PROFESSIONAL_GOALS.map((goal) => {
                const Icon = GOAL_ICONS[goal.icon];
                return (
                  <div key={goal.title} className="flex items-center gap-3">
                    <div
                      className={`flex h-9 w-9 shrink-0 items-center justify-center rounded-lg text-white ${goal.badgeBg}`}
                    >
                      <Icon className="h-4 w-4" aria-hidden="true" />
                    </div>
                    <p className="text-sm text-slate-200">{goal.title}</p>
                  </div>
                );
              })}
            </div>
          </div>

          {/* Core Values */}
          <div className="mt-8">
            <h3 className="text-xl font-semibold text-emerald-400">My Core Values</h3>
            <div className="mt-4 grid gap-4 md:grid-cols-3">
              {CORE_VALUES.map((value) => {
                const Icon = VALUE_ICONS[value.icon];
                return (
                  <div
                    key={value.title}
                    className="flex flex-col items-center rounded-xl border border-slate-800 bg-[#131d33]/75 px-5 py-6 text-center transition-colors hover:border-teal-500/40"
                  >
                    <div className="flex h-12 w-12 items-center justify-center rounded-full bg-teal-500 text-slate-950">
                      <Icon className="h-5 w-5" aria-hidden="true" />
                    </div>
                    <h4 className="mt-4 text-base font-semibold text-white">{value.title}</h4>
                    <p className="mt-2 text-xs leading-relaxed text-slate-400 sm:text-sm">
                      {value.description}
                    </p>
                  </div>
                );
              })}
            </div>
          </div>
        </div>

        {/* Bottom location note pill matching the reference Fun Fact pill */}
        <div className="mt-8 flex justify-center">
          <p className="inline-flex items-center gap-2 rounded-full border border-violet-500/35 bg-violet-500/10 px-5 py-2 text-xs text-slate-300 sm:text-sm">
            <MapPin className="h-4 w-4 text-violet-400" aria-hidden="true" />
            <span className="font-semibold text-violet-300">Location &amp; Focus:</span>
            <span>Coding modern web apps from {PROFILE.location}</span>
          </p>
        </div>
      </div>
    </section>
  );
}

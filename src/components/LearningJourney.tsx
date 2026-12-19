import { Award, Code2, GraduationCap, Server, Target } from 'lucide-react';
import { LEARNING_JOURNEY } from '../data/portfolioData';
import { ConstellationBackdrop } from './ConstellationBackdrop';

const JOURNEY_ICONS = {
  award: Award,
  graduation: GraduationCap,
  code: Code2,
  server: Server,
  target: Target,
};

export function LearningJourney() {
  return (
    <section id="journey" className="relative overflow-hidden py-20 sm:py-24">
      <ConstellationBackdrop />

      <div className="relative mx-auto max-w-4xl px-4 sm:px-6 lg:px-8">
        <div className="text-center">
          <h2 className="text-balance text-3xl font-bold tracking-tight text-slate-200 sm:text-4xl">
            Certifications &amp; Learning Journey
          </h2>
          <p className="mt-2 text-sm text-slate-400 sm:text-base">
            My Meta certification, Telesom Academy education, and continuous growth as a Full-Stack
            Developer
          </p>
        </div>

        <div className="mt-12 space-y-5">
          {LEARNING_JOURNEY.map((item) => {
            const Icon = JOURNEY_ICONS[item.icon];
            return (
              <div
                key={item.id}
                className="rounded-2xl border border-slate-800/90 bg-[#0f172a]/90 p-6 transition-colors hover:border-teal-500/35 sm:p-7"
              >
                <div className="flex flex-wrap items-start justify-between gap-3">
                  <div className="flex items-start gap-3">
                    <Icon
                      className={`mt-1 h-5 w-5 shrink-0 ${item.iconColor}`}
                      aria-hidden="true"
                    />
                    <div>
                      <h3 className="text-lg font-bold text-white sm:text-xl">{item.title}</h3>
                      <p className="mt-0.5 text-sm font-medium text-slate-400">
                        {item.organization}
                      </p>
                    </div>
                  </div>

                  <span className="whitespace-nowrap rounded-md bg-slate-100 px-3 py-1 text-xs font-semibold text-slate-900">
                    {item.period}
                  </span>
                </div>

                <p className="mt-4 text-sm leading-relaxed text-slate-300">{item.description}</p>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}

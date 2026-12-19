import { Code2, Database, GitBranch, Globe, Server, Wrench, Zap } from 'lucide-react';
import { SKILL_CATEGORIES } from '../data/portfolioData';

const CATEGORY_ICONS = {
  frontend: Globe,
  backend: Server,
  tools: Wrench,
};

function getSkillIcon(name: string) {
  if (name.includes('Mongo')) return Database;
  if (name.includes('Git')) return GitBranch;
  if (name.includes('Node') || name.includes('Express') || name.includes('API')) return Server;
  return Code2;
}

export function Skills() {
  return (
    <section id="skills" className="relative py-20 sm:py-24">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="text-center">
          <p className="inline-flex items-center gap-2 rounded-full border border-violet-500/35 bg-violet-500/10 px-4 py-1.5 text-xs font-medium text-violet-300">
            <Zap className="h-3.5 w-3.5" aria-hidden="true" />
            <span>My Expertise</span>
          </p>
          <h2 className="mt-4 text-balance text-3xl font-bold tracking-tight sm:text-4xl lg:text-5xl">
            <span className="bg-gradient-to-r from-emerald-400 via-cyan-400 to-violet-400 bg-clip-text text-transparent">
              Technical Skills
            </span>
          </h2>
          <p className="mx-auto mt-3 max-w-2xl text-sm text-slate-400 sm:text-base">
            Focused on the practical technologies I use to build responsive frontend interfaces and
            reliable backend services.
          </p>
        </div>

        <div className="mt-12 grid gap-6 lg:grid-cols-2">
          {SKILL_CATEGORIES.map((category, index) => {
            const Icon =
              CATEGORY_ICONS[category.id as keyof typeof CATEGORY_ICONS] ?? Code2;
            const spanFull = index === SKILL_CATEGORIES.length - 1 && SKILL_CATEGORIES.length % 2 === 1;

            return (
              <div
                key={category.id}
                className={`rounded-2xl border border-slate-800/90 bg-[#0f172a]/85 p-6 sm:p-7 ${
                  spanFull ? 'lg:col-span-2 lg:mx-auto lg:w-full lg:max-w-2xl' : ''
                }`}
              >
                <div className="mb-6 flex items-center gap-3">
                  <div
                    className={`flex h-10 w-10 shrink-0 items-center justify-center rounded-lg text-white ${category.iconBg}`}
                  >
                    <Icon className="h-5 w-5" aria-hidden="true" />
                  </div>
                  <h3 className="text-xl font-bold text-white">{category.title}</h3>
                </div>

                <div className="space-y-4">
                  {category.skills.map((skill) => {
                    const SkillIcon = getSkillIcon(skill.name);
                    return (
                      <div key={skill.name}>
                        <div className="mb-1.5 flex items-center justify-between gap-3">
                          <span className="inline-flex items-center gap-2 text-sm font-medium text-slate-200">
                            <SkillIcon
                              className="h-3.5 w-3.5 text-slate-400"
                              aria-hidden="true"
                            />
                            {skill.name}
                          </span>
                          <span className="text-xs font-medium text-slate-400">{skill.level}</span>
                        </div>
                        <div
                          className="h-2 w-full overflow-hidden rounded-full bg-slate-800"
                          role="progressbar"
                          aria-label={`${skill.name} proficiency`}
                          aria-valuenow={skill.percent}
                          aria-valuemin={0}
                          aria-valuemax={100}
                        >
                          <div
                            className={`h-full rounded-full bg-gradient-to-r ${category.barGradient}`}
                            style={{ width: `${skill.percent}%` }}
                          />
                        </div>
                      </div>
                    );
                  })}
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}

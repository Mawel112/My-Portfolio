import { useEffect, useState } from 'react';
import { Code2, ExternalLink, Eye, Github, X } from 'lucide-react';
import { PROFILE, PROJECTS, type ProjectItem } from '../data/portfolioData';

const FILTERS = ['All', 'Full-Stack', 'Frontend', 'Backend'] as const;
type FilterOption = (typeof FILTERS)[number];

export function Projects() {
  const [activeFilter, setActiveFilter] = useState<FilterOption>('All');
  const [selectedProject, setSelectedProject] = useState<ProjectItem | null>(null);

  useEffect(() => {
    if (!selectedProject) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setSelectedProject(null);
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [selectedProject]);

  const filtered =
    activeFilter === 'All'
      ? PROJECTS
      : PROJECTS.filter((project) => project.category === activeFilter);

  return (
    <section id="projects" className="relative py-20 sm:py-24">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="text-center">
          <p className="inline-flex items-center gap-2 rounded-full border border-cyan-500/35 bg-cyan-500/10 px-4 py-1.5 text-xs font-medium text-cyan-300">
            <Code2 className="h-3.5 w-3.5" aria-hidden="true" />
            <span>Featured Work</span>
          </p>
          <h2 className="mt-4 text-balance text-3xl font-bold tracking-tight sm:text-4xl lg:text-5xl">
            <span className="bg-gradient-to-r from-emerald-400 via-cyan-400 to-violet-400 bg-clip-text text-transparent">
              Projects
            </span>
          </h2>
          <p className="mx-auto mt-3 max-w-2xl text-sm text-slate-400 sm:text-base">
            Representative web application architectures aligned with my full-stack toolkit.
            Explore my latest repositories directly on GitHub ({PROFILE.githubHandle}).
          </p>

          {/* Interactive filter tabs */}
          <div className="mt-8 inline-flex flex-wrap items-center justify-center gap-1 rounded-xl border border-slate-800 bg-[#0f172a] p-1">
            {FILTERS.map((filter) => {
              const isActive = activeFilter === filter;
              return (
                <button
                  key={filter}
                  type="button"
                  onClick={() => setActiveFilter(filter)}
                  className={`whitespace-nowrap rounded-lg px-4 py-2 text-xs font-semibold transition-colors sm:text-sm focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-teal-400 ${
                    isActive
                      ? 'bg-teal-500 text-slate-950'
                      : 'text-slate-300 hover:bg-slate-800 hover:text-white'
                  }`}
                >
                  {filter}
                </button>
              );
            })}
          </div>
        </div>

        {/* Project cards grid */}
        <div className="mt-10 grid gap-6 md:grid-cols-2">
          {filtered.map((project) => (
            <article
              key={project.id}
              className="group flex flex-col overflow-hidden rounded-2xl border border-slate-800/90 bg-[#0f172a]/85 transition-colors hover:border-teal-500/40"
            >
              <div className="relative aspect-[16/10] w-full overflow-hidden bg-gradient-to-br from-slate-800 to-slate-900">
                <img
                  src={project.image}
                  alt={project.title}
                  referrerPolicy="no-referrer"
                  className="h-full w-full object-cover transition-transform duration-300 group-hover:scale-[1.03]"
                />
                <div
                  aria-hidden="true"
                  className="absolute inset-0 bg-gradient-to-t from-[#0f172a] via-transparent to-transparent opacity-80"
                />
              </div>

              <div className="flex flex-1 flex-col p-6">
                <div className="flex items-center justify-between gap-2 text-xs text-slate-400">
                  <span className="font-medium text-teal-400">{project.category}</span>
                  <span>{project.year}</span>
                </div>

                <h3 className="mt-2 text-xl font-bold text-white">{project.title}</h3>
                <p className="mt-2 text-sm leading-relaxed text-slate-400">{project.summary}</p>

                <div className="mt-4 flex flex-wrap items-center gap-x-2 gap-y-1 text-xs font-medium text-slate-300">
                  {project.tech.map((item, idx) => (
                    <span key={item} className="inline-flex items-center gap-2">
                      <span>{item}</span>
                      {idx < project.tech.length - 1 && (
                        <span aria-hidden="true" className="text-slate-600">
                          ·
                        </span>
                      )}
                    </span>
                  ))}
                </div>

                <div className="mt-6 flex items-center gap-3 pt-2">
                  <button
                    type="button"
                    onClick={() => setSelectedProject(project)}
                    className="inline-flex flex-1 min-h-[42px] items-center justify-center gap-2 whitespace-nowrap rounded-lg bg-gradient-to-r from-emerald-400 to-teal-500 px-4 py-2 text-sm font-semibold text-slate-950 transition-opacity hover:opacity-95 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-teal-300"
                  >
                    <Eye className="h-4 w-4" aria-hidden="true" />
                    <span>{project.demoLabel}</span>
                  </button>

                  <a
                    href={project.repoUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex flex-1 min-h-[42px] items-center justify-center gap-2 whitespace-nowrap rounded-lg border border-slate-700 bg-slate-800/70 px-4 py-2 text-sm font-semibold text-teal-300 transition-colors hover:border-teal-400/50 hover:bg-slate-800 hover:text-teal-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-teal-400"
                  >
                    <Github className="h-4 w-4" aria-hidden="true" />
                    <span>GitHub</span>
                  </a>
                </div>
              </div>
            </article>
          ))}
        </div>

        <div className="mt-10 flex justify-center">
          <a
            href={PROFILE.githubUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex min-h-[44px] items-center gap-2 whitespace-nowrap rounded-lg border border-teal-500/40 bg-teal-500/10 px-6 py-2.5 text-sm font-semibold text-teal-300 transition-colors hover:border-teal-400 hover:bg-teal-500/15 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-teal-400"
          >
            <Github className="h-4 w-4" aria-hidden="true" />
            <span>Explore All Repositories on GitHub</span>
            <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
          </a>
        </div>
      </div>

      {/* Project detail modal */}
      {selectedProject && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-slate-950/80 p-4 backdrop-blur-sm"
          role="dialog"
          aria-modal="true"
          aria-labelledby="project-modal-title"
          onClick={() => setSelectedProject(null)}
        >
          <div
            className="relative w-full max-w-2xl overflow-hidden rounded-2xl border border-slate-700 bg-[#0f172a] shadow-2xl"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="relative aspect-[16/9] w-full overflow-hidden bg-slate-900">
              <img
                src={selectedProject.image}
                alt={selectedProject.title}
                referrerPolicy="no-referrer"
                className="h-full w-full object-cover"
              />
              <button
                type="button"
                onClick={() => setSelectedProject(null)}
                aria-label="Close project details"
                className="absolute right-4 top-4 inline-flex h-10 w-10 items-center justify-center rounded-full bg-slate-950/80 text-white transition-colors hover:bg-slate-800 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-teal-400"
              >
                <X className="h-5 w-5" />
              </button>
            </div>

            <div className="p-6 sm:p-8">
              <div className="flex items-center gap-2 text-xs text-slate-400">
                <span className="font-semibold text-teal-400">{selectedProject.category}</span>
                <span aria-hidden="true">·</span>
                <span>{selectedProject.year}</span>
              </div>

              <h3 id="project-modal-title" className="mt-2 text-2xl font-bold text-white">
                {selectedProject.title}
              </h3>

              <p className="mt-3 text-sm leading-relaxed text-slate-300">
                {selectedProject.details}
              </p>

              <div className="mt-5">
                <h4 className="text-xs font-semibold tracking-wide text-slate-400 uppercase">
                  Key Capabilities
                </h4>
                <ul className="mt-2 space-y-1.5 text-sm text-slate-300">
                  {selectedProject.features.map((feature) => (
                    <li key={feature} className="flex items-start gap-2">
                      <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-teal-400" />
                      <span>{feature}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="mt-6 flex flex-wrap items-center justify-between gap-4 border-t border-slate-800 pt-5">
                <div className="flex flex-wrap items-center gap-x-2 gap-y-1 text-xs font-medium text-cyan-300">
                  {selectedProject.tech.map((item, idx) => (
                    <span key={item} className="inline-flex items-center gap-2">
                      <span>{item}</span>
                      {idx < selectedProject.tech.length - 1 && (
                        <span aria-hidden="true" className="text-slate-600">
                          ·
                        </span>
                      )}
                    </span>
                  ))}
                </div>

                <a
                  href={selectedProject.repoUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex min-h-[40px] items-center gap-2 whitespace-nowrap rounded-lg bg-teal-500 px-4 py-2 text-sm font-semibold text-slate-950 transition-colors hover:bg-teal-400"
                >
                  <Github className="h-4 w-4" aria-hidden="true" />
                  <span>Open GitHub</span>
                </a>
              </div>
            </div>
          </div>
        </div>
      )}
    </section>
  );
}

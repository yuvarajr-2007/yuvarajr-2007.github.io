import { useEffect, useState } from 'react';
import {
  ArrowUpRight,
  Eye,
  X,
  Github,
  Globe,
  CheckCircle2,
  FolderGit2,
} from 'lucide-react';
import { AnimatePresence, motion } from 'framer-motion';
import {
  PROJECT_CATEGORIES,
  PROJECTS,
  MORE_REPOS,
} from '../data/portfolioData';
import { ProjectArchitectureDiagram } from './ArchitectureVisuals';

export default function ProjectsSection() {
  const [activeCategory, setActiveCategory] = useState('All');
  const [selectedProject, setSelectedProject] = useState(null);

  useEffect(() => {
    if (!selectedProject) return undefined;
    const onKeyDown = (e) => {
      if (e.key === 'Escape') setSelectedProject(null);
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [selectedProject]);

  const visibleProjects =
    activeCategory === 'All'
      ? PROJECTS
      : PROJECTS.filter((p) => p.category === activeCategory);

  return (
    <section id="projects" className="relative py-20 sm:py-28 px-5 sm:px-8">
      <div className="mx-auto max-w-6xl">
        {/* Centered Header matching reference style */}
        <div className="text-center max-w-2xl mx-auto">
          <span className="font-mono text-[11px] font-semibold tracking-[0.22em] text-red-400 uppercase">
            CURATED ENGINEERING WORK
          </span>
          <h2 className="mt-2 font-display text-4xl sm:text-5xl font-extrabold tracking-tight gradient-title">
            Featured Projects
          </h2>
          <div className="mx-auto mt-3 h-[3px] w-16 rounded-full bg-gradient-to-r from-red-600 to-orange-500" />
          <p className="mt-4 text-sm sm:text-base text-zinc-400">
            Selected from <span className="text-zinc-200">github.com/yuvarajr-2007</span> &amp;{' '}
            <span className="text-zinc-200">github.com/YUVARAJRAMESH2007</span> — covering 3D
            geospatial, multi-layer Agentic AI, and enterprise database systems.
          </p>
        </div>

        {/* Category Filter */}
        <div className="mt-10 flex flex-wrap items-center justify-center gap-2">
          {PROJECT_CATEGORIES.map((category) => {
            const active = activeCategory === category;
            return (
              <button
                key={category}
                type="button"
                onClick={() => setActiveCategory(category)}
                className={`rounded-full px-4 py-1.5 text-xs sm:text-sm font-medium transition-all cursor-pointer ${
                  active
                    ? 'bg-gradient-to-r from-red-600 to-rose-600 text-white shadow-[0_6px_22px_-6px_rgba(220,38,38,0.85)]'
                    : 'border border-white/10 bg-[#0d0d12]/80 text-zinc-400 hover:border-red-500/40 hover:text-white'
                }`}
              >
                {category}
              </button>
            );
          })}
        </div>

        {/* 2-Column Project Grid */}
        <div className="mt-10 grid grid-cols-1 gap-6 md:grid-cols-2">
          {visibleProjects.map((project, idx) => (
            <motion.article
              key={project.id}
              initial={{ opacity: 0, y: 18 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.05 }}
              transition={{ duration: 0.4, delay: (idx % 2) * 0.08 }}
              className="group glass-panel glass-panel-hover flex flex-col overflow-hidden rounded-2xl"
            >
              {/* Architecture Thumbnail + Gradient Scrim */}
              <div className="relative border-b border-white/[0.07]">
                <ProjectArchitectureDiagram diagram={project.diagram} compact />
                <div className="pointer-events-none absolute inset-x-0 bottom-0 h-12 bg-gradient-to-t from-[#0b0b0f] to-transparent" />
                <div className="absolute top-3.5 right-3.5 z-20 flex items-center gap-1.5">
                  {project.liveUrl && (
                    <span className="rounded-full border border-emerald-500/40 bg-emerald-950/70 px-2.5 py-0.5 font-mono text-[10px] font-medium text-emerald-300 backdrop-blur-md">
                      LIVE DEMO
                    </span>
                  )}
                  <span className="rounded-full border border-white/15 bg-black/75 px-2.5 py-0.5 font-mono text-[10px] text-zinc-300 backdrop-blur-md">
                    @{project.account}
                  </span>
                </div>
              </div>

              {/* Card Body */}
              <div className="flex flex-1 flex-col justify-between p-6">
                <div>
                  <div className="flex items-center justify-between gap-2 mb-2">
                    <span className="font-mono text-[11px] font-semibold uppercase tracking-wider text-red-400">
                      {project.category}
                    </span>
                    <span className="font-mono text-[11px] text-zinc-500">
                      {project.timeline}
                    </span>
                  </div>
                  <h3 className="font-display text-xl font-bold text-white group-hover:text-red-100 transition-colors">
                    {project.title}
                  </h3>
                  <p className="mt-2 text-sm text-zinc-400 leading-relaxed line-clamp-3">
                    {project.summary}
                  </p>

                  {/* Tech badges */}
                  <div className="mt-4 flex flex-wrap gap-1.5">
                    {project.stack.slice(0, 6).map((tech) => (
                      <span
                        key={tech}
                        className="rounded-md border border-white/[0.08] bg-white/[0.03] px-2 py-0.5 font-mono text-[11px] text-zinc-300"
                      >
                        {tech}
                      </span>
                    ))}
                    {project.stack.length > 6 && (
                      <span className="rounded-md border border-white/[0.08] bg-white/[0.02] px-2 py-0.5 font-mono text-[11px] text-zinc-500">
                        +{project.stack.length - 6} more
                      </span>
                    )}
                  </div>
                </div>

                {/* Actions */}
                <div className="mt-6 flex flex-wrap items-center gap-3 pt-4 border-t border-white/[0.06]">
                  <button
                    type="button"
                    onClick={() => setSelectedProject(project)}
                    className="inline-flex items-center gap-1.5 rounded-full border border-white/15 bg-white/[0.04] px-4 py-2 text-xs font-semibold text-zinc-200 hover:border-white/30 hover:bg-white/[0.09] transition-all cursor-pointer"
                  >
                    <Eye className="h-3.5 w-3.5 text-red-400" />
                    Details
                  </button>

                  <a
                    href={project.repoUrl}
                    target="_blank"
                    rel="noreferrer"
                    className="inline-flex items-center gap-1.5 rounded-full bg-gradient-to-r from-red-600 to-rose-600 px-4 py-2 text-xs font-semibold text-white shadow-[0_6px_18px_-6px_rgba(220,38,38,0.85)] hover:from-red-500 hover:to-orange-500 transition-all"
                  >
                    View Project
                    <ArrowUpRight className="h-3.5 w-3.5" />
                  </a>

                  {project.liveUrl && (
                    <a
                      href={project.liveUrl}
                      target="_blank"
                      rel="noreferrer"
                      className="ml-auto inline-flex items-center gap-1 text-xs font-medium text-emerald-400 hover:text-emerald-300"
                    >
                      <Globe className="h-3.5 w-3.5" />
                      Vercel Live
                    </a>
                  )}
                </div>
              </div>
            </motion.article>
          ))}
        </div>

        {/* Additional Repositories & DSA Strip */}
        <div className="mt-10 glass-panel rounded-2xl p-6">
          <div className="flex flex-wrap items-center justify-between gap-2 mb-4">
            <div className="flex items-center gap-2">
              <FolderGit2 className="h-4 w-4 text-red-400" />
              <h3 className="font-display text-base font-bold text-white">
                More Engineering &amp; DSA Repositories
              </h3>
            </div>
            <span className="font-mono text-[11px] text-zinc-500">
              Additional open-source &amp; coursework
            </span>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3">
            {MORE_REPOS.map((repo) => (
              <a
                key={repo.name}
                href={repo.url}
                target="_blank"
                rel="noreferrer"
                className="group rounded-xl border border-white/[0.08] bg-[#0b0b10]/80 p-3.5 hover:border-red-500/45 transition-all"
              >
                <div className="flex items-center justify-between gap-2">
                  <span className="font-mono text-xs font-semibold text-white group-hover:text-red-300 truncate">
                    {repo.name}
                  </span>
                  <ArrowUpRight className="h-3.5 w-3.5 shrink-0 text-zinc-500 group-hover:text-red-400" />
                </div>
                <p className="mt-1.5 text-[11px] text-zinc-400 line-clamp-2">
                  {repo.note}
                </p>
                <div className="mt-2.5 flex items-center justify-between font-mono text-[10px] text-zinc-500">
                  <span>{repo.lang}</span>
                  <span>@{repo.account}</span>
                </div>
              </a>
            ))}
          </div>
        </div>
      </div>

      {/* Project Architecture Details Modal */}
      <AnimatePresence>
        {selectedProject && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setSelectedProject(null)}
            className="fixed inset-0 z-50 flex items-center justify-center bg-black/80 p-4 backdrop-blur-md"
          >
            <motion.div
              role="dialog"
              aria-modal="true"
              aria-label={`${selectedProject.title} details`}
              initial={{ opacity: 0, scale: 0.96, y: 12 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.96, y: 12 }}
              onClick={(e) => e.stopPropagation()}
              className="relative max-h-[90vh] w-full max-w-2xl overflow-y-auto rounded-2xl border border-white/15 bg-[#0c0c11] p-6 sm:p-8 shadow-[0_30px_80px_-20px_rgba(220,38,38,0.45)]"
            >
              <button
                type="button"
                aria-label="Close modal"
                onClick={() => setSelectedProject(null)}
                className="absolute right-5 top-5 inline-flex h-9 w-9 items-center justify-center rounded-full border border-white/15 bg-white/[0.05] text-zinc-300 hover:border-red-500/60 hover:text-white transition-colors cursor-pointer"
              >
                <X className="h-4 w-4" />
              </button>

              <div className="mb-5 pr-10">
                <span className="font-mono text-[11px] font-semibold tracking-[0.2em] text-red-400 uppercase">
                  PROJECT DETAILS · @{selectedProject.account}
                </span>
                <h3 className="mt-1.5 font-display text-2xl sm:text-3xl font-extrabold text-white">
                  {selectedProject.title}
                </h3>
                <p className="mt-1 text-sm text-zinc-400">{selectedProject.tagline}</p>
              </div>

              <ProjectArchitectureDiagram diagram={selectedProject.diagram} />

              <div className="mt-6 space-y-5">
                <div>
                  <h4 className="font-mono text-[11px] uppercase tracking-wider text-zinc-400 mb-2">
                    Overview
                  </h4>
                  <p className="text-sm leading-relaxed text-zinc-300">
                    {selectedProject.summary}
                  </p>
                </div>

                <div>
                  <h4 className="font-mono text-[11px] uppercase tracking-wider text-zinc-400 mb-2.5">
                    Key Engineering Highlights
                  </h4>
                  <ul className="space-y-2">
                    {selectedProject.highlights.map((item) => (
                      <li
                        key={item}
                        className="flex items-start gap-2.5 text-sm text-zinc-300"
                      >
                        <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-red-400" />
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <div>
                  <h4 className="font-mono text-[11px] uppercase tracking-wider text-zinc-400 mb-2">
                    Complete Stack
                  </h4>
                  <div className="flex flex-wrap gap-2">
                    {selectedProject.stack.map((tech) => (
                      <span
                        key={tech}
                        className="rounded-lg border border-white/10 bg-white/[0.04] px-2.5 py-1 font-mono text-xs text-zinc-200"
                      >
                        {tech}
                      </span>
                    ))}
                  </div>
                </div>
              </div>

              <div className="mt-8 flex flex-wrap items-center gap-3 border-t border-white/10 pt-5">
                <a
                  href={selectedProject.repoUrl}
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex items-center gap-2 rounded-full bg-gradient-to-r from-red-600 to-rose-600 px-6 py-2.5 text-sm font-semibold text-white hover:from-red-500 hover:to-orange-500 transition-all"
                >
                  <Github className="h-4 w-4" />
                  View on GitHub
                  <ArrowUpRight className="h-4 w-4" />
                </a>
                {selectedProject.liveUrl && (
                  <a
                    href={selectedProject.liveUrl}
                    target="_blank"
                    rel="noreferrer"
                    className="inline-flex items-center gap-2 rounded-full border border-emerald-500/40 bg-emerald-500/10 px-5 py-2.5 text-sm font-semibold text-emerald-300 hover:bg-emerald-500/20 transition-all"
                  >
                    <Globe className="h-4 w-4" />
                    Open Live Demo
                  </a>
                )}
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}

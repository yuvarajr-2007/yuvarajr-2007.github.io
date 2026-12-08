import { BookOpen, Calendar, MapPin } from 'lucide-react';
import { motion } from 'framer-motion';
import { PAPER_PRESENTATIONS } from '../data/portfolioData';

export default function PresentationsSection() {
  return (
    <section id="presentations" className="relative py-20 sm:py-24 px-5 sm:px-8">
      <div className="mx-auto max-w-6xl">
        <div className="text-center max-w-xl mx-auto">
          <span className="font-mono text-[11px] font-semibold tracking-[0.22em] text-red-400 uppercase">
            ACADEMIC SYMPOSIUMS
          </span>
          <h2 className="mt-2 font-display text-4xl sm:text-5xl font-extrabold tracking-tight gradient-title">
            Paper Presentations
          </h2>
          <div className="mx-auto mt-3 h-[3px] w-16 rounded-full bg-gradient-to-r from-red-600 to-orange-500" />
          <p className="mt-4 text-sm sm:text-base text-zinc-400">
            Technical research &amp; engineering papers presented at inter-collegiate symposiums.
          </p>
        </div>

        <div className="mt-12 grid grid-cols-1 gap-6 md:grid-cols-2">
          {PAPER_PRESENTATIONS.map((paper, idx) => (
            <motion.div
              key={paper.id}
              initial={{ opacity: 0, y: 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: 0.45, delay: idx * 0.1 }}
              className="glass-panel glass-panel-hover flex gap-5 rounded-2xl p-6"
            >
              <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl border border-red-500/30 bg-red-950/30 text-red-400">
                <BookOpen className="h-5 w-5" />
              </div>

              <div className="flex-1">
                <span className="font-mono text-[11px] uppercase tracking-wider text-red-400">
                  {paper.domain}
                </span>
                <h3 className="mt-1 font-display text-xl font-bold text-white">
                  {paper.title}
                </h3>

                <div className="mt-2 flex flex-wrap items-center gap-x-4 gap-y-1 text-xs text-zinc-400">
                  <span className="inline-flex items-center gap-1.5">
                    <MapPin className="h-3.5 w-3.5 text-red-400" />
                    {paper.venue}
                  </span>
                  <span className="inline-flex items-center gap-1.5 font-mono">
                    <Calendar className="h-3.5 w-3.5 text-red-400" />
                    {paper.date}
                  </span>
                </div>

                <p className="mt-3 text-sm leading-relaxed text-zinc-400">
                  {paper.summary}
                </p>

                <div className="mt-4 flex flex-wrap gap-1.5">
                  {paper.tags.map((tag) => (
                    <span
                      key={tag}
                      className="rounded-md border border-white/[0.08] bg-white/[0.03] px-2.5 py-0.5 font-mono text-[11px] text-zinc-300"
                    >
                      {tag}
                    </span>
                  ))}
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}

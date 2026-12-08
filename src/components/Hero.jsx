import { useEffect, useState } from 'react';
import { FileText, MessageSquare, ArrowDown } from 'lucide-react';
import { AnimatePresence, motion } from 'framer-motion';
import { PROFILE } from '../data/portfolioData';

export default function Hero({ onOpenResume }) {
  const [roleIndex, setRoleIndex] = useState(0);

  useEffect(() => {
    const interval = setInterval(() => {
      setRoleIndex((prev) => (prev + 1) % PROFILE.rotatingRoles.length);
    }, 2600);
    return () => clearInterval(interval);
  }, []);

  return (
    <section
      id="home"
      className="relative flex min-h-[calc(100vh-72px)] flex-col items-center justify-center px-5 pt-10 pb-16 sm:px-8"
    >
      <div className="mx-auto flex w-full max-w-4xl flex-col items-center text-center">
        {/* Eyebrow pill */}
        <motion.div
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
          className="mb-6 inline-flex items-center gap-2.5 rounded-full border border-red-500/25 bg-red-950/20 px-4 py-1.5 backdrop-blur-md"
        >
          <span className="h-1.5 w-1.5 rounded-full bg-red-500 animate-pulse" />
          <span className="font-mono text-[11px] font-semibold tracking-[0.22em] text-zinc-300 uppercase">
            HI THERE, I&apos;M
          </span>
        </motion.div>

        {/* Main display name */}
        <motion.h1
          initial={{ opacity: 0, y: 18 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.08 }}
          className="font-display text-5xl font-extrabold tracking-tight sm:text-7xl md:text-8xl gradient-title drop-shadow-[0_10px_40px_rgba(220,38,38,0.22)]"
        >
          {PROFILE.name}
        </motion.h1>

        {/* Rotating Role Subtitle */}
        <motion.div
          initial={{ opacity: 0, y: 14 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.16 }}
          className="relative mt-4 h-9 w-full flex items-center justify-center overflow-hidden"
        >
          <AnimatePresence initial={false}>
            <motion.p
              key={PROFILE.rotatingRoles[roleIndex]}
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -10 }}
              transition={{ duration: 0.25 }}
              className="absolute text-lg sm:text-2xl font-medium tracking-wide text-zinc-200 whitespace-nowrap"
            >
              {PROFILE.rotatingRoles[roleIndex]}
            </motion.p>
          </AnimatePresence>
        </motion.div>

        <motion.p
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.6, delay: 0.24 }}
          className="mt-3 max-w-xl text-sm sm:text-base text-zinc-400 leading-relaxed"
        >
          {PROFILE.degree} at{' '}
          <span className="text-zinc-200 font-medium">{PROFILE.college}</span> — building
          resilient full-stack systems, Agentic AI pipelines &amp; 3D geospatial platforms.
        </motion.p>

        {/* Dual CTAs */}
        <motion.div
          initial={{ opacity: 0, y: 14 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.3 }}
          className="mt-8 flex flex-wrap items-center justify-center gap-4"
        >
          <button
            type="button"
            onClick={onOpenResume}
            className="inline-flex items-center gap-2 rounded-full bg-gradient-to-r from-red-600 to-rose-600 px-7 py-3 text-sm font-semibold text-white shadow-[0_10px_30px_-8px_rgba(220,38,38,0.8)] hover:from-red-500 hover:to-orange-500 transition-all cursor-pointer"
          >
            <FileText className="h-4 w-4" />
            View Resume
          </button>
          <a
            href="#contact"
            className="inline-flex items-center gap-2 rounded-full border border-white/15 bg-white/[0.04] px-7 py-3 text-sm font-semibold text-zinc-100 backdrop-blur-md hover:border-red-500/50 hover:bg-white/[0.08] transition-all"
          >
            <MessageSquare className="h-4 w-4 text-red-400" />
            Let&apos;s Talk
          </a>
        </motion.div>

        {/* 4-column stats row */}
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.38 }}
          className="mt-14 grid w-full max-w-3xl grid-cols-2 gap-4 sm:grid-cols-4 sm:gap-6 rounded-2xl border border-white/[0.07] bg-[#0b0b0f]/70 px-6 py-5 backdrop-blur-md"
        >
          {PROFILE.stats.map((stat) => (
            <div key={stat.label} className="flex flex-col items-center">
              <span className="font-display text-2xl sm:text-3xl font-extrabold gradient-crimson">
                {stat.value}
              </span>
              <span className="mt-1 font-mono text-[10px] sm:text-[11px] tracking-[0.16em] text-zinc-400 uppercase">
                {stat.label}
              </span>
            </div>
          ))}
        </motion.div>
      </div>

      {/* Bottom scroll cue */}
      <a
        href="#about"
        className="mt-12 inline-flex flex-col items-center gap-2 text-zinc-500 hover:text-red-400 transition-colors"
      >
        <span className="font-mono text-[10px] tracking-[0.28em] uppercase">SCROLL</span>
        <span className="h-8 w-[1.5px] bg-gradient-to-b from-red-500 to-transparent" />
        <ArrowDown className="h-3.5 w-3.5 text-red-500 -mt-1.5 animate-bounce" />
      </a>
    </section>
  );
}

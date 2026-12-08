import { useState } from 'react';
import {
  ChevronLeft,
  ChevronRight,
  ArrowUpRight,
  Layers,
  Cpu,
  Database,
  Sparkles,
  Code2,
  Award,
} from 'lucide-react';
import { ENGINEERING_CAROUSEL } from '../data/portfolioData';

const GLYPH_MAP = {
  layers: Layers,
  cpu: Cpu,
  database: Database,
  sparkles: Sparkles,
  code: Code2,
  award: Award,
};

export default function HighlightsCarousel() {
  const [activeIndex, setActiveIndex] = useState(0);
  const total = ENGINEERING_CAROUSEL.length;

  const prev = () => setActiveIndex((i) => (i - 1 + total) % total);
  const next = () => setActiveIndex((i) => (i + 1) % total);

  const getOffset = (index) => {
    let diff = index - activeIndex;
    if (diff > total / 2) diff -= total;
    if (diff < -total / 2) diff += total;
    return diff;
  };

  return (
    <section id="highlights" className="relative py-20 sm:py-28 px-5 sm:px-8 overflow-hidden">
      <div className="mx-auto max-w-6xl">
        {/* Header matching reference style */}
        <div className="flex flex-col items-center text-center">
          <span className="font-mono text-[11px] font-semibold tracking-[0.22em] text-red-400 uppercase">
            Engineering Highlights / 2024 – 2026
          </span>
          <h2 className="mt-2 font-display text-4xl sm:text-5xl font-extrabold tracking-tight text-white">
            Work that <span className="gradient-crimson">shaped me.</span>
          </h2>
          <p className="mt-3 text-sm sm:text-base text-zinc-400">
            6 technical milestones spanning 3D geospatial, Agentic AI, Oracle DB &amp; competitive DSA.
          </p>
        </div>

        {/* 3D Perspective Coverflow Stage */}
        <div className="relative mt-12 min-h-[360px] sm:h-[390px] flex items-center justify-center [perspective:1200px]">
          {ENGINEERING_CAROUSEL.map((item, idx) => {
            const offset = getOffset(idx);
            const absOffset = Math.abs(offset);
            const isActive = offset === 0;
            const isVisible = absOffset <= 2;

            if (!isVisible) return null;

            const Icon = GLYPH_MAP[item.glyph] || Layers;
            const translateX = offset * 280;
            const translateZ = isActive ? 0 : -150 * absOffset;
            const rotateY = offset * -24;
            const scale = isActive ? 1 : 0.86;
            const opacity = isActive ? 1 : absOffset === 1 ? 0.55 : 0.2;

            return (
              <div
                key={item.id}
                onClick={() => !isActive && setActiveIndex(idx)}
                style={{
                  transform: `translateX(${translateX}px) translateZ(${translateZ}px) rotateY(${rotateY}deg) scale(${scale})`,
                  opacity,
                  zIndex: 20 - absOffset,
                }}
                className={`absolute w-full max-w-[calc(100%-0.5rem)] sm:max-w-[540px] rounded-2xl p-5 sm:p-8 transition-all duration-500 ease-out backdrop-blur-xl ${
                  isActive
                    ? 'border border-red-500/50 bg-[#0d0d13]/92 shadow-[0_24px_70px_-20px_rgba(220,38,38,0.5)] cursor-default'
                    : 'border border-white/10 bg-[#0a0a0e]/80 cursor-pointer hover:opacity-80'
                }`}
              >
                {/* Top row: Badge + Period */}
                <div className="flex items-center justify-between gap-2">
                  <span className="inline-flex items-center gap-2 rounded-lg border border-red-500/30 bg-red-950/35 px-3 py-1 font-mono text-[11px] font-semibold tracking-wider text-red-300">
                    <Icon className="h-3.5 w-3.5 text-red-400" />
                    {item.badge}
                  </span>
                  <span className="font-mono text-[11px] tracking-widest text-zinc-400 uppercase">
                    {item.period}
                  </span>
                </div>

                {/* Content + Right decorative crimson glyph */}
                <div className="mt-7 grid grid-cols-1 sm:grid-cols-12 gap-4 items-center">
                  <div className="sm:col-span-8">
                    <h3 className="font-display text-2xl sm:text-3xl font-extrabold text-white">
                      {item.title}
                    </h3>
                    <p className="mt-1 font-mono text-[11px] font-semibold tracking-[0.18em] text-red-400 uppercase">
                      {item.subtitle}
                    </p>
                    <p className="mt-4 text-sm leading-relaxed text-zinc-300">
                      {item.description}
                    </p>
                    <p className="mt-4 font-mono text-xs text-zinc-400">
                      {item.stack}
                    </p>
                    <a
                      href={item.link}
                      target={item.link.startsWith('#') ? undefined : '_blank'}
                      rel={item.link.startsWith('#') ? undefined : 'noreferrer'}
                      className="mt-5 inline-flex items-center gap-1.5 text-xs font-semibold text-red-400 hover:text-red-300 transition-colors"
                    >
                      {item.linkLabel}
                      <ArrowUpRight className="h-3.5 w-3.5" />
                    </a>
                  </div>

                  <div className="hidden sm:flex sm:col-span-4 flex-col items-center justify-center">
                    <div className="flex h-28 w-28 items-center justify-center rounded-2xl border border-red-500/25 bg-gradient-to-br from-red-950/40 to-black shadow-[inset_0_0_30px_rgba(220,38,38,0.18)]">
                      <Icon className="h-12 w-12 text-red-500/85" strokeWidth={1.5} />
                    </div>
                    <span className="mt-2.5 font-mono text-[9px] tracking-[0.2em] text-zinc-500 uppercase text-center">
                      {item.subtitle}
                    </span>
                  </div>
                </div>
              </div>
            );
          })}

          {/* Left / Right Circular Controls (desktop/tablet sides) */}
          <button
            type="button"
            aria-label="Previous highlight"
            onClick={prev}
            className="hidden sm:flex absolute left-4 z-30 h-11 w-11 items-center justify-center rounded-full border border-white/15 bg-black/75 text-zinc-200 backdrop-blur-md hover:border-red-500/60 hover:text-white transition-all cursor-pointer"
          >
            <ChevronLeft className="h-5 w-5" />
          </button>
          <button
            type="button"
            aria-label="Next highlight"
            onClick={next}
            className="hidden sm:flex absolute right-4 z-30 h-11 w-11 items-center justify-center rounded-full border border-white/15 bg-black/75 text-zinc-200 backdrop-blur-md hover:border-red-500/60 hover:text-white transition-all cursor-pointer"
          >
            <ChevronRight className="h-5 w-5" />
          </button>
        </div>

        {/* Dots, Mobile Prev/Next Controls & Monospace Counter */}
        <div className="mt-6 flex flex-col items-center gap-3">
          <div className="flex items-center gap-3">
            <button
              type="button"
              aria-label="Previous highlight mobile"
              onClick={prev}
              className="flex sm:hidden h-9 w-9 items-center justify-center rounded-full border border-white/15 bg-black/75 text-zinc-200 hover:border-red-500/60 hover:text-white transition-all cursor-pointer"
            >
              <ChevronLeft className="h-4 w-4" />
            </button>

            <div className="flex items-center gap-2.5">
              {ENGINEERING_CAROUSEL.map((item, idx) => {
                const active = idx === activeIndex;
                return (
                  <button
                    key={item.id}
                    type="button"
                    aria-label={`Go to slide ${idx + 1}`}
                    onClick={() => setActiveIndex(idx)}
                    className={`h-2.5 rounded-full transition-all cursor-pointer ${
                      active
                        ? 'w-7 bg-red-500 shadow-[0_0_12px_rgba(239,68,68,0.9)]'
                        : 'w-2.5 border border-white/25 bg-transparent hover:border-red-400'
                    }`}
                  />
                );
              })}
            </div>

            <button
              type="button"
              aria-label="Next highlight mobile"
              onClick={next}
              className="flex sm:hidden h-9 w-9 items-center justify-center rounded-full border border-white/15 bg-black/75 text-zinc-200 hover:border-red-500/60 hover:text-white transition-all cursor-pointer"
            >
              <ChevronRight className="h-4 w-4" />
            </button>
          </div>
          <span className="font-mono text-xs tracking-widest text-zinc-400">
            <span className="font-semibold text-white">
              0{activeIndex + 1}
            </span>{' '}
            / 0{total}
          </span>
        </div>
      </div>
    </section>
  );
}

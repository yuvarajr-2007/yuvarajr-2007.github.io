import { useState } from 'react';
import { Code2, GraduationCap, MapPin, Sparkles, ExternalLink } from 'lucide-react';
import { motion } from 'framer-motion';
import {
  PROFILE,
  SKILL_CATEGORIES,
  SKILLS,
  CURRENTLY_LEARNING,
  EDUCATION,
  COORDINATES,
} from '../data/portfolioData';
import { AboutArchitectureIllustration } from './ArchitectureVisuals';

const TABS = [
  { id: 'skills', label: 'Skills', icon: Code2 },
  { id: 'education', label: 'Education', icon: GraduationCap },
  { id: 'coordinates', label: 'Coordinates', icon: MapPin },
];

export default function AboutSection() {
  const [activeTab, setActiveTab] = useState('skills');
  const [skillFilter, setSkillFilter] = useState('All');
  const [selectedEduIdx, setSelectedEduIdx] = useState(0);
  const [selectedCoordId, setSelectedCoordId] = useState(COORDINATES[0].id);

  const filteredSkills =
    skillFilter === 'All'
      ? SKILLS
      : SKILLS.filter((group) => group.category === skillFilter);

  const selectedCoord =
    COORDINATES.find((c) => c.id === selectedCoordId) || COORDINATES[0];

  return (
    <section id="about" className="relative py-20 sm:py-28 px-5 sm:px-8">
      <div className="mx-auto max-w-6xl">
        <div className="grid grid-cols-1 gap-8 lg:grid-cols-12 lg:items-start">
          {/* Left column: Headline, Architecture card, Bio */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.5 }}
            className="lg:col-span-5 space-y-6"
          >
            <div>
              <div className="inline-flex items-center gap-2 font-mono text-[11px] font-semibold tracking-[0.22em] text-red-400 uppercase">
                <span className="h-1.5 w-1.5 rounded-full bg-red-500" />
                BEHIND THE WORK
              </div>
              <h2 className="mt-2 font-display text-4xl sm:text-5xl font-extrabold tracking-tight text-white">
                About <span className="gradient-crimson">Me.</span>
              </h2>
            </div>

            <AboutArchitectureIllustration />

            <div className="glass-panel rounded-2xl p-6">
              <div className="flex items-center justify-between mb-3">
                <h3 className="font-display text-lg font-bold text-white">
                  {PROFILE.bioHeadline}
                </h3>
                <span className="rounded-full border border-red-500/30 bg-red-500/10 px-2.5 py-0.5 font-mono text-[10px] text-red-300">
                  CGPA {PROFILE.cgpa}
                </span>
              </div>
              <p className="text-sm leading-relaxed text-zinc-400">{PROFILE.bio}</p>
            </div>
          </motion.div>

          {/* Right column: Interactive 3-tab widget */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.5, delay: 0.1 }}
            className="lg:col-span-7 glass-panel rounded-2xl overflow-hidden"
          >
            {/* Header & Tabs */}
            <div className="border-b border-white/[0.07] px-6 pt-5">
              <div className="flex items-center justify-between mb-4">
                <span className="font-mono text-[11px] tracking-[0.18em] text-zinc-400 uppercase">
                  Explore about me
                </span>
                <span className="font-mono text-[11px] text-red-400">
                  {activeTab === 'skills'
                    ? '01 / The toolkit'
                    : activeTab === 'education'
                    ? '02 / The journey'
                    : '03 / My coordinates'}
                </span>
              </div>

              <div className="grid grid-cols-3 gap-2">
                {TABS.map((tab) => {
                  const Icon = tab.icon;
                  const isActive = activeTab === tab.id;
                  return (
                    <button
                      key={tab.id}
                      type="button"
                      onClick={() => setActiveTab(tab.id)}
                      className={`relative flex items-center justify-center gap-2 py-3 text-xs sm:text-sm font-medium transition-colors cursor-pointer ${
                        isActive ? 'text-white' : 'text-zinc-400 hover:text-zinc-200'
                      }`}
                    >
                      <Icon
                        className={`h-4 w-4 ${
                          isActive ? 'text-red-400' : 'text-zinc-500'
                        }`}
                      />
                      <span>{tab.label}</span>
                      {isActive && (
                        <span className="absolute bottom-0 left-3 right-3 h-[2px] rounded-full bg-gradient-to-r from-red-500 to-orange-500 shadow-[0_0_10px_rgba(239,68,68,0.85)]" />
                      )}
                    </button>
                  );
                })}
              </div>
            </div>

            {/* Tab Body */}
            <div className="p-6">
              {activeTab === 'skills' && (
                <div className="space-y-5">
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <h3 className="font-display text-xl font-bold text-white">
                      Built on fundamentals.
                    </h3>
                    <span className="font-mono text-[11px] text-zinc-500">
                      Filter skills
                    </span>
                  </div>

                  {/* Filter pills */}
                  <div className="flex flex-wrap gap-2">
                    {SKILL_CATEGORIES.map((category) => {
                      const active = skillFilter === category;
                      return (
                        <button
                          key={category}
                          type="button"
                          onClick={() => setSkillFilter(category)}
                          className={`rounded-full px-3 py-1 text-xs font-medium transition-all cursor-pointer ${
                            active
                              ? 'bg-red-600 text-white shadow-[0_4px_16px_-4px_rgba(220,38,38,0.75)]'
                              : 'border border-white/10 bg-white/[0.03] text-zinc-400 hover:border-white/25 hover:text-white'
                          }`}
                        >
                          {category}
                        </button>
                      );
                    })}
                  </div>

                  {/* Grouped skill badges */}
                  <div className="space-y-4">
                    {filteredSkills.map((group) => (
                      <div key={group.category}>
                        <h4 className="mb-2 font-mono text-[11px] uppercase tracking-wider text-zinc-400">
                          {group.category}
                        </h4>
                        <div className="flex flex-wrap gap-2">
                          {group.items.map((skill) => (
                            <span
                              key={skill}
                              className="rounded-lg border border-white/[0.08] bg-[#13131a]/80 px-3 py-1.5 text-xs font-medium text-zinc-200 hover:border-red-500/40 hover:text-white transition-colors"
                            >
                              {skill}
                            </span>
                          ))}
                        </div>
                      </div>
                    ))}
                  </div>

                  {/* Currently Exploring */}
                  <div className="rounded-xl border border-red-500/20 bg-red-950/15 p-4">
                    <div className="flex items-center justify-between mb-2.5">
                      <span className="inline-flex items-center gap-1.5 text-xs font-semibold text-zinc-200">
                        <Sparkles className="h-3.5 w-3.5 text-red-400" />
                        Currently Exploring
                      </span>
                      <span className="font-mono text-[10px] uppercase tracking-widest text-red-400">
                        in progress
                      </span>
                    </div>
                    <div className="flex flex-wrap gap-2">
                      {CURRENTLY_LEARNING.map((item) => (
                        <span
                          key={item}
                          className="rounded-full border border-red-500/25 bg-black/40 px-2.5 py-1 text-[11px] text-zinc-300"
                        >
                          {item}
                        </span>
                      ))}
                    </div>
                  </div>
                </div>
              )}

              {activeTab === 'education' && (
                <div className="space-y-6">
                  <div>
                    <h3 className="font-display text-xl font-bold text-white">
                      Always moving forward.
                    </h3>
                    <p className="mt-1 text-xs text-zinc-400">
                      Select a milestone to inspect academic details.
                    </p>
                  </div>

                  {/* Interactive timeline selector */}
                  <div className="relative grid grid-cols-1 sm:grid-cols-2 gap-3">
                    {EDUCATION.map((edu, idx) => {
                      const active = selectedEduIdx === idx;
                      return (
                        <button
                          key={edu.degree}
                          type="button"
                          onClick={() => setSelectedEduIdx(idx)}
                          className={`text-left rounded-xl border p-4 transition-all cursor-pointer ${
                            active
                              ? 'border-red-500/60 bg-red-950/20 shadow-[0_0_24px_-10px_rgba(239,68,68,0.65)]'
                              : 'border-white/10 bg-white/[0.02] hover:border-white/25'
                          }`}
                        >
                          <div className="flex items-center justify-between">
                            <span className="font-mono text-[11px] text-red-400">
                              {edu.period}
                            </span>
                            <span className="font-mono text-xs font-semibold text-white">
                              {edu.metricValue}
                            </span>
                          </div>
                          <p className="mt-2 font-display text-sm font-bold text-white">
                            {edu.degree}
                          </p>
                          <p className="text-xs text-zinc-400 mt-0.5">{edu.institution}</p>
                        </button>
                      );
                    })}
                  </div>

                  {/* Selected Milestone Details */}
                  <div className="rounded-xl border border-white/[0.08] bg-[#0d0d12]/90 p-5">
                    <div className="flex flex-wrap items-start justify-between gap-3">
                      <div>
                        <span className="font-mono text-[11px] text-red-400 uppercase tracking-wider">
                          {EDUCATION[selectedEduIdx].period}
                        </span>
                        <h4 className="mt-1 font-display text-lg font-bold text-white">
                          {EDUCATION[selectedEduIdx].degree} —{' '}
                          <span className="text-zinc-300">
                            {EDUCATION[selectedEduIdx].field}
                          </span>
                        </h4>
                        <p className="text-sm text-zinc-400 mt-0.5">
                          {EDUCATION[selectedEduIdx].institution} ·{' '}
                          {EDUCATION[selectedEduIdx].location}
                        </p>
                      </div>
                      <div className="rounded-xl border border-red-500/30 bg-red-500/10 px-3.5 py-2 text-right">
                        <div className="font-mono text-[10px] uppercase text-red-300">
                          {EDUCATION[selectedEduIdx].metricLabel}
                        </div>
                        <div className="font-display text-lg font-extrabold text-white">
                          {EDUCATION[selectedEduIdx].metricValue}
                        </div>
                      </div>
                    </div>
                    <ul className="mt-4 space-y-2">
                      {EDUCATION[selectedEduIdx].highlights.map((item) => (
                        <li
                          key={item}
                          className="flex items-start gap-2.5 text-xs sm:text-sm text-zinc-300"
                        >
                          <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-red-500" />
                          <span>{item}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>
              )}

              {activeTab === 'coordinates' && (
                <div className="space-y-5">
                  <div>
                    <h3 className="font-display text-xl font-bold text-white">
                      Rooted in Tamil Nadu, building globally.
                    </h3>
                    <p className="mt-1 text-xs text-zinc-400">
                      INDIA / SOUTH · Academic &amp; engineering footprint
                    </p>
                  </div>

                  {/* Stylized 3D coordinate grid map */}
                  <div className="space-y-3">
                    <div className="relative h-48 overflow-hidden rounded-xl border border-white/[0.08] bg-[#08080c] p-4">
                      <div
                        className="absolute inset-0 opacity-35"
                        style={{
                          backgroundImage:
                            'linear-gradient(to right, rgba(239,68,68,0.12) 1px, transparent 1px), linear-gradient(to bottom, rgba(239,68,68,0.12) 1px, transparent 1px)',
                          backgroundSize: '28px 28px',
                          transform: 'perspective(500px) rotateX(28deg) scale(1.15)',
                        }}
                      />

                      {/* Dashed route arcs */}
                      <svg
                        viewBox="0 0 100 100"
                        preserveAspectRatio="none"
                        className="absolute inset-0 h-full w-full pointer-events-none"
                      >
                        <path
                          d="M 24 62 Q 33 48 42 44 T 78 26"
                          fill="none"
                          stroke="rgba(239,68,68,0.55)"
                          strokeWidth="0.7"
                          strokeDasharray="2 2"
                        />
                      </svg>

                      {COORDINATES.map((coord) => {
                        const active = coord.id === selectedCoord.id;
                        return (
                          <button
                            key={coord.id}
                            type="button"
                            onClick={() => setSelectedCoordId(coord.id)}
                            style={{ left: `${coord.x}%`, top: `${coord.y}%` }}
                            className="absolute -translate-x-1/2 -translate-y-1/2 group cursor-pointer z-10"
                          >
                            <span
                              className={`mx-auto flex h-4 w-4 items-center justify-center rounded-full border transition-transform ${
                                active
                                  ? 'scale-125 border-red-400 bg-red-600 shadow-[0_0_18px_rgba(239,68,68,0.95)]'
                                  : 'border-red-500/60 bg-black/80 group-hover:scale-110'
                              }`}
                            >
                              <span className="h-1.5 w-1.5 rounded-full bg-white" />
                            </span>
                            <span
                              className={`mt-1 block whitespace-nowrap rounded px-1.5 py-0.5 font-mono text-[10px] ${
                                active
                                  ? 'bg-red-600/90 text-white'
                                  : 'bg-black/75 text-zinc-300'
                              }`}
                            >
                              {coord.city}
                            </span>
                          </button>
                        );
                      })}
                    </div>

                    <div className="flex flex-wrap items-center justify-between gap-2 rounded-xl border border-white/10 bg-[#0b0b10]/90 px-4 py-3">
                      <div>
                        <span className="font-mono text-[10px] text-red-400 uppercase">
                          {selectedCoord.tag} · {selectedCoord.coords}
                        </span>
                        <p className="text-xs font-medium text-white mt-0.5">
                          {selectedCoord.detail}
                        </p>
                      </div>
                      <a
                        href={PROFILE.links.linkedin}
                        target="_blank"
                        rel="noreferrer"
                        className="inline-flex items-center gap-1 text-[11px] font-medium text-red-400 hover:text-red-300"
                      >
                        LinkedIn <ExternalLink className="h-3 w-3" />
                      </a>
                    </div>
                  </div>

                  {/* City buttons */}
                  <div className="grid grid-cols-1 sm:grid-cols-3 gap-2.5">
                    {COORDINATES.map((coord) => {
                      const active = coord.id === selectedCoord.id;
                      return (
                        <button
                          key={coord.id}
                          type="button"
                          onClick={() => setSelectedCoordId(coord.id)}
                          className={`rounded-xl border px-3.5 py-2.5 text-left transition-all cursor-pointer ${
                            active
                              ? 'border-red-500/60 bg-red-950/20'
                              : 'border-white/10 bg-white/[0.02] hover:border-white/25'
                          }`}
                        >
                          <div className="text-xs font-semibold text-white">
                            {coord.city}
                          </div>
                          <div className="text-[11px] text-zinc-400">{coord.state}</div>
                        </button>
                      );
                    })}
                  </div>
                </div>
              )}
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}

import { useState } from 'react';
import { Github, Code2, Linkedin, ArrowUpRight, GitCommitHorizontal } from 'lucide-react';
import { GITHUB_ACCOUNTS, PROFILE } from '../data/portfolioData';

export default function ProfilesSection() {
  const [selectedId, setSelectedId] = useState(GITHUB_ACCOUNTS[0].id);
  const selectedAccount =
    GITHUB_ACCOUNTS.find((acc) => acc.id === selectedId) || GITHUB_ACCOUNTS[0];

  return (
    <section id="profiles" className="relative py-20 sm:py-24 px-5 sm:px-8">
      <div className="mx-auto max-w-6xl">
        <div className="text-center max-w-xl mx-auto">
          <span className="font-mono text-[11px] font-semibold tracking-[0.22em] text-red-400 uppercase">
            DEVELOPER PROFILES
          </span>
          <h2 className="mt-2 font-display text-4xl sm:text-5xl font-extrabold tracking-tight gradient-title">
            Code &amp; Contributions
          </h2>
          <div className="mx-auto mt-3 h-[3px] w-16 rounded-full bg-gradient-to-r from-red-600 to-orange-500" />
          <p className="mt-4 text-sm sm:text-base text-zinc-400">
            Switch between both GitHub accounts or explore problem-solving stats on LeetCode.
          </p>
        </div>

        {/* 2x2 Selector for GitHub Accounts */}
        <div className="mt-10 grid grid-cols-1 gap-6 lg:grid-cols-12">
          <div className="lg:col-span-7 glass-panel rounded-2xl p-5 sm:p-6 min-w-0 overflow-hidden">
            <div className="flex flex-wrap items-center justify-between gap-3 mb-5">
              <div className="flex items-center gap-2">
                <Github className="h-5 w-5 text-red-400" />
                <h3 className="font-display text-lg font-bold text-white">
                  Dual-GitHub Ecosystem
                </h3>
              </div>
              <div className="inline-flex max-w-full overflow-x-auto rounded-full border border-white/10 bg-black/50 p-1">
                {GITHUB_ACCOUNTS.map((acc) => {
                  const active = acc.id === selectedId;
                  return (
                    <button
                      key={acc.id}
                      type="button"
                      onClick={() => setSelectedId(acc.id)}
                      className={`whitespace-nowrap rounded-full px-2.5 sm:px-3.5 py-1 font-mono text-[11px] sm:text-xs transition-all cursor-pointer ${
                        active
                          ? 'bg-red-600 text-white shadow'
                          : 'text-zinc-400 hover:text-white'
                      }`}
                    >
                      @{acc.handle}
                    </button>
                  );
                })}
              </div>
            </div>

            <div className="rounded-xl border border-red-500/25 bg-[#0b0b10]/90 p-4 sm:p-5 min-w-0">
              <div className="flex flex-wrap items-start justify-between gap-3 min-w-0">
                <div className="min-w-0 flex-1">
                  <span className="inline-flex items-center gap-1.5 rounded-full border border-red-500/30 bg-red-500/10 px-2.5 py-0.5 font-mono text-[10px] text-red-300">
                    {selectedAccount.badge}
                  </span>
                  <h4 className="mt-2 font-display text-lg sm:text-2xl font-extrabold text-white break-all">
                    github.com/{selectedAccount.handle}
                  </h4>
                  <p className="mt-1 text-sm text-zinc-400 break-words">
                    {selectedAccount.focus}
                  </p>
                </div>

                <a
                  href={selectedAccount.url}
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex items-center gap-1.5 rounded-full bg-gradient-to-r from-red-600 to-rose-600 px-4 py-2 text-xs font-semibold text-white hover:from-red-500 hover:to-orange-500 transition-all"
                >
                  Open Profile
                  <ArrowUpRight className="h-3.5 w-3.5" />
                </a>
              </div>

              <div className="mt-5 grid grid-cols-2 gap-3">
                <div className="rounded-xl border border-white/[0.08] bg-white/[0.02] p-3.5">
                  <div className="font-mono text-[10px] uppercase tracking-wider text-zinc-500">
                    Public Repositories
                  </div>
                  <div className="mt-1 font-display text-2xl font-extrabold text-white">
                    {selectedAccount.reposCount}
                  </div>
                </div>
                <div className="rounded-xl border border-white/[0.08] bg-white/[0.02] p-3.5">
                  <div className="font-mono text-[10px] uppercase tracking-wider text-zinc-500">
                    Activity Metric
                  </div>
                  <div className="mt-1 flex items-center gap-1.5 text-sm font-semibold text-red-300">
                    <GitCommitHorizontal className="h-4 w-4 text-red-400 shrink-0" />
                    <span>{selectedAccount.yearlyCommits}</span>
                  </div>
                </div>
              </div>

              <div className="mt-5">
                <div className="font-mono text-[10px] uppercase tracking-wider text-zinc-500 mb-2">
                  Notable Repositories
                </div>
                <div className="flex flex-wrap gap-2">
                  {selectedAccount.highlights.map((repo) => (
                    <span
                      key={repo}
                      className="rounded-lg border border-white/[0.08] bg-black/50 px-2.5 py-1 font-mono text-xs text-zinc-200"
                    >
                      {repo}
                    </span>
                  ))}
                </div>
              </div>
            </div>
          </div>

          {/* Right column: LeetCode & LinkedIn */}
          <div className="lg:col-span-5 flex flex-col gap-6">
            <a
              href={PROFILE.links.leetcode}
              target="_blank"
              rel="noreferrer"
              className="group glass-panel glass-panel-hover flex-1 rounded-2xl p-6 flex flex-col justify-between"
            >
              <div className="flex items-start justify-between">
                <div className="flex h-11 w-11 items-center justify-center rounded-xl border border-red-500/30 bg-red-950/30 text-red-400">
                  <Code2 className="h-5 w-5" />
                </div>
                <ArrowUpRight className="h-4 w-4 text-zinc-500 group-hover:text-red-400 transition-colors" />
              </div>
              <div className="mt-5">
                <span className="font-mono text-[11px] uppercase tracking-wider text-red-400">
                  DSA &amp; COMPETITIVE CODING
                </span>
                <h3 className="mt-1 font-display text-xl font-bold text-white">
                  LeetCode · @YuvarajRamesh
                </h3>
                <p className="mt-1.5 text-sm text-zinc-400">
                  Practicing core algorithms, dynamic programming, and clean Java implementations paired with the <span className="font-mono text-zinc-200">leetcode_solution</span> repository.
                </p>
              </div>
            </a>

            <a
              href={PROFILE.links.linkedin}
              target="_blank"
              rel="noreferrer"
              className="group glass-panel glass-panel-hover flex-1 rounded-2xl p-6 flex flex-col justify-between"
            >
              <div className="flex items-start justify-between">
                <div className="flex h-11 w-11 items-center justify-center rounded-xl border border-red-500/30 bg-red-950/30 text-red-400">
                  <Linkedin className="h-5 w-5" />
                </div>
                <ArrowUpRight className="h-4 w-4 text-zinc-500 group-hover:text-red-400 transition-colors" />
              </div>
              <div className="mt-5">
                <span className="font-mono text-[11px] uppercase tracking-wider text-red-400">
                  PROFESSIONAL NETWORK
                </span>
                <h3 className="mt-1 font-display text-xl font-bold text-white">
                  LinkedIn · /in/yuvaraj-r
                </h3>
                <p className="mt-1.5 text-sm text-zinc-400">
                  Connect regarding software engineering internships, full-stack collaboration, and research updates.
                </p>
              </div>
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}

import { Github, Linkedin, Mail, Code2 } from 'lucide-react';
import { PROFILE } from '../data/portfolioData';

export default function Footer() {
  return (
    <footer className="border-t border-white/[0.07] bg-[#050507]/85 backdrop-blur-md">
      <div className="mx-auto flex max-w-6xl flex-col items-center justify-between gap-5 px-5 py-8 sm:flex-row sm:px-8">
        <div className="flex items-center gap-2.5 text-sm">
          <span className="gradient-crimson font-display font-extrabold text-base">
            {PROFILE.monogram}
          </span>
          <span className="text-zinc-400">
            Designed &amp; Built for{' '}
            <span className="text-zinc-200 font-medium">{PROFILE.name}</span>
          </span>
        </div>

        <div className="flex items-center gap-3">
          <a
            href={PROFILE.links.githubPrimary}
            target="_blank"
            rel="noreferrer"
            aria-label="GitHub Primary"
            className="flex h-9 w-9 items-center justify-center rounded-full border border-white/10 bg-white/[0.03] text-zinc-400 hover:border-red-500/50 hover:text-white transition-colors"
          >
            <Github className="h-4 w-4" />
          </a>
          <a
            href={PROFILE.links.linkedin}
            target="_blank"
            rel="noreferrer"
            aria-label="LinkedIn"
            className="flex h-9 w-9 items-center justify-center rounded-full border border-white/10 bg-white/[0.03] text-zinc-400 hover:border-red-500/50 hover:text-white transition-colors"
          >
            <Linkedin className="h-4 w-4" />
          </a>
          <a
            href={PROFILE.links.leetcode}
            target="_blank"
            rel="noreferrer"
            aria-label="LeetCode"
            className="flex h-9 w-9 items-center justify-center rounded-full border border-white/10 bg-white/[0.03] text-zinc-400 hover:border-red-500/50 hover:text-white transition-colors"
          >
            <Code2 className="h-4 w-4" />
          </a>
          <a
            href={`mailto:${PROFILE.email}`}
            aria-label="Email"
            className="flex h-9 w-9 items-center justify-center rounded-full border border-white/10 bg-white/[0.03] text-zinc-400 hover:border-red-500/50 hover:text-white transition-colors"
          >
            <Mail className="h-4 w-4" />
          </a>
        </div>

        <p className="font-mono text-xs text-zinc-500">
          © 2026 {PROFILE.name} · All rights reserved
        </p>
      </div>
    </footer>
  );
}

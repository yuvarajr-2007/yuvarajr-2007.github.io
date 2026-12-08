import { useState } from 'react';
import { Menu, X, FileText, ArrowUpRight } from 'lucide-react';
import { AnimatePresence, motion } from 'framer-motion';
import { PROFILE } from '../data/portfolioData';

const NAV_LINKS = [
  { label: 'Home', href: '#home' },
  { label: 'About', href: '#about' },
  { label: 'Projects', href: '#projects' },
  { label: 'Presentations', href: '#presentations' },
  { label: 'Highlights', href: '#highlights' },
  { label: 'GitHub', href: '#profiles' },
  { label: 'Contact', href: '#contact' },
];

export default function Navbar({ onOpenResume }) {
  const [drawerOpen, setDrawerOpen] = useState(false);

  const handleLinkClick = () => {
    setDrawerOpen(false);
  };

  return (
    <header className="sticky top-0 z-40 border-b border-white/[0.06] bg-[#050507]/75 backdrop-blur-xl">
      <div className="mx-auto flex h-[72px] max-w-6xl items-center justify-between px-5 sm:px-8">
        {/* Brand */}
        <a
          href="#home"
          className="group flex items-center gap-1.5 text-lg font-bold tracking-tight"
        >
          <span className="gradient-crimson font-display">{PROFILE.monogram}</span>
          <span className="text-white/95 group-hover:text-white transition-colors">
            Portfolio
          </span>
        </a>

        {/* Desktop subtle inline links */}
        <nav className="hidden lg:flex items-center gap-6 text-sm text-zinc-400">
          {NAV_LINKS.map((item) => (
            <a
              key={item.href}
              href={item.href}
              className="hover:text-white transition-colors relative py-1 after:absolute after:bottom-0 after:left-0 after:h-[1.5px] after:w-0 after:bg-gradient-to-r after:from-red-500 after:to-orange-500 hover:after:w-full after:transition-all after:duration-200"
            >
              {item.label}
            </a>
          ))}
        </nav>

        {/* Actions */}
        <div className="flex items-center gap-3">
          <button
            type="button"
            onClick={onOpenResume}
            className="hidden sm:inline-flex items-center gap-1.5 rounded-full border border-white/10 bg-white/[0.03] px-3.5 py-1.5 text-xs font-medium text-zinc-300 hover:border-white/25 hover:text-white transition-colors cursor-pointer"
          >
            <FileText className="h-3.5 w-3.5 text-red-400" />
            Resume
          </button>

          <a
            href="#contact"
            className="inline-flex items-center gap-1 rounded-full border border-red-500/70 bg-red-500/5 px-4 py-1.5 text-xs sm:text-sm font-semibold text-red-400 shadow-[0_0_20px_-6px_rgba(239,68,68,0.65)] hover:bg-red-600 hover:text-white hover:border-red-500 transition-all"
          >
            Hire Me
          </a>

          <button
            type="button"
            aria-label="Toggle menu"
            aria-expanded={drawerOpen}
            onClick={() => setDrawerOpen((prev) => !prev)}
            className="inline-flex h-9 w-9 items-center justify-center rounded-full border border-white/10 bg-white/[0.04] text-zinc-200 hover:border-red-500/50 hover:text-white transition-colors cursor-pointer"
          >
            {drawerOpen ? <X className="h-4 w-4" /> : <Menu className="h-4 w-4" />}
          </button>
        </div>
      </div>

      {/* Full-width glass drawer */}
      <AnimatePresence>
        {drawerOpen && (
          <motion.div
            initial={{ opacity: 0, y: -8 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -8 }}
            transition={{ duration: 0.2 }}
            className="border-t border-white/[0.07] bg-[#08080c]/95 backdrop-blur-2xl"
          >
            <div className="mx-auto max-w-6xl px-5 py-6 sm:px-8">
              <div className="grid grid-cols-2 sm:grid-cols-4 gap-2.5 mb-5">
                {NAV_LINKS.map((item, idx) => (
                  <a
                    key={item.href}
                    href={item.href}
                    onClick={handleLinkClick}
                    className="flex items-center justify-between rounded-xl border border-white/[0.07] bg-white/[0.02] px-4 py-3 text-sm font-medium text-zinc-200 hover:border-red-500/45 hover:bg-red-500/5 hover:text-white transition-all"
                  >
                    <span>
                      <span className="mr-2 font-mono text-[11px] text-red-400/80">
                        0{idx + 1}
                      </span>
                      {item.label}
                    </span>
                    <ArrowUpRight className="h-3.5 w-3.5 text-zinc-500" />
                  </a>
                ))}
              </div>
              <div className="flex flex-col sm:flex-row gap-3">
                <button
                  type="button"
                  onClick={() => {
                    setDrawerOpen(false);
                    onOpenResume();
                  }}
                  className="flex-1 inline-flex items-center justify-center gap-2 rounded-full border border-white/15 bg-white/[0.04] py-2.5 text-sm font-medium text-zinc-200 hover:border-white/30 hover:text-white transition-colors cursor-pointer"
                >
                  <FileText className="h-4 w-4 text-red-400" />
                  View Resume
                </button>
                <a
                  href="#contact"
                  onClick={handleLinkClick}
                  className="flex-1 inline-flex items-center justify-center rounded-full border border-red-500/70 bg-red-600/15 py-2.5 text-sm font-semibold text-red-300 hover:bg-red-600 hover:text-white transition-all"
                >
                  Hire Me
                </a>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}

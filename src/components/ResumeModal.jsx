import { useEffect } from 'react';
import { X, Printer, Mail, Phone, Github, Linkedin, Code2 } from 'lucide-react';
import { AnimatePresence, motion } from 'framer-motion';
import { PROFILE, PAPER_PRESENTATIONS } from '../data/portfolioData';

export default function ResumeModal({ open, onClose }) {
  useEffect(() => {
    if (!open) return undefined;
    const onKeyDown = (e) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [open, onClose]);

  return (
    <AnimatePresence>
      {open && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          onClick={onClose}
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/85 p-4 backdrop-blur-md"
        >
          <motion.div
            role="dialog"
            aria-modal="true"
            aria-label="Resume curriculum vitae"
            initial={{ opacity: 0, scale: 0.96, y: 12 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.96, y: 12 }}
            onClick={(e) => e.stopPropagation()}
            className="relative max-h-[90vh] w-full max-w-3xl overflow-y-auto rounded-2xl border border-white/15 bg-[#0c0c11] p-6 sm:p-8 shadow-[0_30px_90px_-20px_rgba(220,38,38,0.5)]"
          >
            {/* Modal Controls */}
            <div className="flex items-center justify-between gap-3 border-b border-white/10 pb-4 mb-6">
              <div>
                <span className="font-mono text-[10px] tracking-[0.2em] text-red-400 uppercase">
                  CURRICULUM VITAE
                </span>
                <h3 className="font-display text-xl font-bold text-white">
                  {PROFILE.fullName} — Resume
                </h3>
              </div>
              <div className="flex items-center gap-2">
                <button
                  type="button"
                  onClick={() => window.print()}
                  className="inline-flex items-center gap-1.5 rounded-full bg-red-600 px-4 py-1.5 text-xs font-semibold text-white hover:bg-red-500 transition-colors cursor-pointer"
                >
                  <Printer className="h-3.5 w-3.5" />
                  Print / Save PDF
                </button>
                <button
                  type="button"
                  aria-label="Close resume modal"
                  onClick={onClose}
                  className="inline-flex h-8 w-8 items-center justify-center rounded-full border border-white/15 bg-white/[0.04] text-zinc-300 hover:border-red-500/60 hover:text-white cursor-pointer"
                >
                  <X className="h-4 w-4" />
                </button>
              </div>
            </div>

            {/* Resume Content matching attached PDF */}
            <div className="space-y-6 text-sm text-zinc-300">
              <div className="text-center border-b border-white/10 pb-5">
                <h4 className="font-display text-2xl font-extrabold text-white tracking-tight">
                  {PROFILE.fullName}
                </h4>
                <p className="text-xs italic text-zinc-400 mt-0.5">B.E Undergraduate</p>
                <div className="mt-3 flex flex-wrap items-center justify-center gap-x-4 gap-y-1.5 text-xs text-zinc-300">
                  <span className="inline-flex items-center gap-1">
                    <Mail className="h-3 w-3 text-red-400" /> {PROFILE.email}
                  </span>
                  <span className="inline-flex items-center gap-1">
                    <Phone className="h-3 w-3 text-red-400" /> {PROFILE.phoneRaw}
                  </span>
                  <a
                    href={PROFILE.links.linkedin}
                    target="_blank"
                    rel="noreferrer"
                    className="inline-flex items-center gap-1 hover:text-red-300"
                  >
                    <Linkedin className="h-3 w-3 text-red-400" /> linkedin.com/in/yuvaraj-r/
                  </a>
                  <a
                    href={PROFILE.links.githubSecondary}
                    target="_blank"
                    rel="noreferrer"
                    className="inline-flex items-center gap-1 hover:text-red-300"
                  >
                    <Github className="h-3 w-3 text-red-400" /> github.com/YUVARAJRAMESH2007
                  </a>
                  <a
                    href={PROFILE.links.leetcode}
                    target="_blank"
                    rel="noreferrer"
                    className="inline-flex items-center gap-1 hover:text-red-300"
                  >
                    <Code2 className="h-3 w-3 text-red-400" /> leetcode.com/u/YuvarajRamesh
                  </a>
                </div>
              </div>

              <div>
                <h5 className="font-mono text-xs font-bold uppercase tracking-wider text-red-400 border-b border-white/10 pb-1 mb-2">
                  About Me
                </h5>
                <p className="text-xs sm:text-sm leading-relaxed text-zinc-300">
                  A passionate Computer Science student with strong problem-solving and DSA fundamentals, hands-on experience in Full-Stack Development, Database Architecture, and Software Engineering, seeking to contribute to enterprise-scale software development and build scalable, efficient solutions.
                </p>
              </div>

              <div>
                <h5 className="font-mono text-xs font-bold uppercase tracking-wider text-red-400 border-b border-white/10 pb-1 mb-2.5">
                  Education
                </h5>
                <div className="space-y-3">
                  <div className="flex flex-wrap justify-between gap-2">
                    <div>
                      <p className="font-semibold text-white">
                        B.E. in Computer Science and Engineering
                      </p>
                      <p className="text-xs italic text-zinc-400">
                        Kongu Engineering College · Current CGPA: 8.01 / 10.0
                      </p>
                    </div>
                    <span className="font-mono text-xs text-zinc-400">2024 – Present</span>
                  </div>
                  <div className="flex flex-wrap justify-between gap-2">
                    <div>
                      <p className="font-semibold text-white">
                        Higher Secondary Certificate (12th Grade)
                      </p>
                      <p className="text-xs italic text-zinc-400">
                        St. Andrews Matric Hr Sec School · Completed with 87%
                      </p>
                    </div>
                    <span className="font-mono text-xs text-zinc-400">2022 – 2024</span>
                  </div>
                </div>
              </div>

              <div>
                <h5 className="font-mono text-xs font-bold uppercase tracking-wider text-red-400 border-b border-white/10 pb-1 mb-2.5">
                  Skills &amp; Areas of Interest
                </h5>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 text-xs">
                  <div>
                    <span className="font-semibold text-white">Foundational Languages:</span>{' '}
                    Python, Java, C
                  </div>
                  <div>
                    <span className="font-semibold text-white">Web Frameworks:</span>{' '}
                    React.js, Express, Django, Flask, Streamlit
                  </div>
                  <div>
                    <span className="font-semibold text-white">Databases:</span>{' '}
                    MongoDB, Oracle, MySQL
                  </div>
                  <div>
                    <span className="font-semibold text-white">Tools &amp; DevOps:</span>{' '}
                    Git, GitHub, Postman
                  </div>
                </div>
              </div>

              <div>
                <h5 className="font-mono text-xs font-bold uppercase tracking-wider text-red-400 border-b border-white/10 pb-1 mb-2.5">
                  Key Academic Projects
                </h5>
                <div className="space-y-3 text-xs sm:text-sm">
                  <div>
                    <div className="flex flex-wrap justify-between gap-1">
                      <span className="font-semibold text-white">
                        Student Placement Management System | React.js, Node.js, Express.js, OracleDB
                      </span>
                      <span className="font-mono text-xs text-zinc-400">01/2026 – 04/2026</span>
                    </div>
                    <p className="text-zinc-400 mt-1">
                      Full-stack college recruitment portal backed by Oracle DB with password-hashed authentication.
                    </p>
                  </div>
                  <div>
                    <div className="flex flex-wrap justify-between gap-1">
                      <span className="font-semibold text-white">
                        Scholarship Management System | React.js, Python (Django), MySQL
                      </span>
                      <span className="font-mono text-xs text-zinc-400">08/2025 – 11/2025</span>
                    </div>
                    <p className="text-zinc-400 mt-1">
                      Role-separated student/admin portal with automated PDF &amp; CSV financial summary exports.
                    </p>
                  </div>
                  <div>
                    <div className="flex flex-wrap justify-between gap-1">
                      <span className="font-semibold text-white">
                        QuarryDepthFinder (QuarryVol 3D) | Python, Flask/FastAPI, Rasterio, Docker
                      </span>
                      <span className="font-mono text-xs text-zinc-400">08/2025 – 11/2025</span>
                    </div>
                    <p className="text-zinc-400 mt-1">
                      Automated quarry depth, slope, and volume calculation from elevation models with interactive 3D terrain visualization.
                    </p>
                  </div>
                </div>
              </div>

              <div>
                <h5 className="font-mono text-xs font-bold uppercase tracking-wider text-red-400 border-b border-white/10 pb-1 mb-2.5">
                  Paper Presentations
                </h5>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 text-xs">
                  {PAPER_PRESENTATIONS.map((p) => (
                    <div key={p.id} className="rounded-lg border border-white/10 bg-white/[0.02] p-3">
                      <p className="font-semibold text-white">{p.title}</p>
                      <p className="italic text-zinc-400 mt-0.5">
                        {p.venue} · {p.date}
                      </p>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}

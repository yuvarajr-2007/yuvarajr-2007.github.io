import { useState } from 'react';
import {
  Mail,
  Phone,
  ArrowUpRight,
  Send,
  Check,
  Copy,
  Github,
  Linkedin,
  Code2,
} from 'lucide-react';
import { PROFILE } from '../data/portfolioData';
import { ContactEnvelopeIllustration } from './ArchitectureVisuals';

export default function ContactSection() {
  const [formData, setFormData] = useState({ name: '', email: '', message: '' });
  const [submitted, setSubmitted] = useState(false);
  const [copied, setCopied] = useState(false);

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText(PROFILE.email);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      setCopied(false);
    }
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!formData.name.trim() || !formData.email.trim() || !formData.message.trim()) {
      return;
    }
    const subject = encodeURIComponent(`Portfolio Inquiry from ${formData.name}`);
    const body = encodeURIComponent(
      `Name: ${formData.name}\nEmail: ${formData.email}\n\n${formData.message}`
    );
    setSubmitted(true);
    window.location.href = `mailto:${PROFILE.email}?subject=${subject}&body=${body}`;
  };

  return (
    <section id="contact" className="relative py-20 sm:py-28 px-5 sm:px-8">
      <div className="mx-auto max-w-6xl">
        <div className="grid grid-cols-1 gap-10 lg:grid-cols-12 lg:items-start">
          {/* Left column */}
          <div className="lg:col-span-5 space-y-6">
            <div>
              <span className="font-mono text-[11px] font-semibold tracking-[0.22em] text-red-400 uppercase">
                Contact me
              </span>
              <h2 className="mt-2 font-display text-4xl sm:text-5xl font-extrabold tracking-tight text-white leading-[1.1]">
                Let&apos;s build{' '}
                <span className="gradient-crimson">something great.</span>
              </h2>
              <div className="mt-4 inline-flex items-center gap-2 rounded-full border border-red-500/30 bg-red-950/25 px-3.5 py-1.5 text-xs font-medium text-red-200">
                <span className="h-2 w-2 rounded-full bg-red-500 animate-pulse" />
                Open to internships &amp; engineering roles
              </div>
              <p className="mt-4 text-sm text-zinc-400 leading-relaxed">
                Looking for a passionate CSE builder for full-stack development, database engineering, or Agentic AI projects? Reach out directly.
              </p>
            </div>

            <ContactEnvelopeIllustration />

            {/* Direct contact info */}
            <div className="space-y-3">
              <div className="flex items-center justify-between rounded-xl border border-white/[0.08] bg-[#0b0b10]/85 px-4 py-3">
                <a
                  href={`mailto:${PROFILE.email}`}
                  className="flex items-center gap-3 text-sm text-zinc-200 hover:text-white truncate"
                >
                  <Mail className="h-4 w-4 shrink-0 text-red-400" />
                  <span className="truncate">{PROFILE.email}</span>
                  <ArrowUpRight className="h-3.5 w-3.5 shrink-0 text-zinc-500" />
                </a>
                <button
                  type="button"
                  onClick={handleCopyEmail}
                  aria-label="Copy email address"
                  className="ml-2 inline-flex items-center gap-1 rounded-lg border border-white/10 bg-white/[0.04] px-2.5 py-1 text-[11px] text-zinc-300 hover:border-red-500/40 hover:text-white transition-colors cursor-pointer"
                >
                  {copied ? (
                    <>
                      <Check className="h-3 w-3 text-emerald-400" />
                      Copied
                    </>
                  ) : (
                    <>
                      <Copy className="h-3 w-3" />
                      Copy
                    </>
                  )}
                </button>
              </div>

              <a
                href={`tel:+91${PROFILE.phoneRaw}`}
                className="flex items-center justify-between rounded-xl border border-white/[0.08] bg-[#0b0b10]/85 px-4 py-3 text-sm text-zinc-200 hover:border-red-500/40 hover:text-white transition-colors"
              >
                <span className="flex items-center gap-3">
                  <Phone className="h-4 w-4 text-red-400" />
                  <span>{PROFILE.phone}</span>
                </span>
                <ArrowUpRight className="h-3.5 w-3.5 text-zinc-500" />
              </a>
            </div>

            {/* Social quick buttons */}
            <div className="grid grid-cols-2 gap-2.5">
              <a
                href={PROFILE.links.githubPrimary}
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center justify-center gap-2 rounded-xl border border-white/10 bg-white/[0.03] px-3 py-2.5 text-xs font-medium text-zinc-200 hover:border-red-500/45 hover:text-white transition-all"
              >
                <Github className="h-3.5 w-3.5 text-red-400" />
                GitHub (Main)
                <ArrowUpRight className="h-3 w-3 text-zinc-500" />
              </a>
              <a
                href={PROFILE.links.githubSecondary}
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center justify-center gap-2 rounded-xl border border-white/10 bg-white/[0.03] px-3 py-2.5 text-xs font-medium text-zinc-200 hover:border-red-500/45 hover:text-white transition-all"
              >
                <Github className="h-3.5 w-3.5 text-red-400" />
                GitHub (Academic)
                <ArrowUpRight className="h-3 w-3 text-zinc-500" />
              </a>
              <a
                href={PROFILE.links.linkedin}
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center justify-center gap-2 rounded-xl border border-white/10 bg-white/[0.03] px-3 py-2.5 text-xs font-medium text-zinc-200 hover:border-red-500/45 hover:text-white transition-all"
              >
                <Linkedin className="h-3.5 w-3.5 text-red-400" />
                LinkedIn
                <ArrowUpRight className="h-3 w-3 text-zinc-500" />
              </a>
              <a
                href={PROFILE.links.leetcode}
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center justify-center gap-2 rounded-xl border border-white/10 bg-white/[0.03] px-3 py-2.5 text-xs font-medium text-zinc-200 hover:border-red-500/45 hover:text-white transition-all"
              >
                <Code2 className="h-3.5 w-3.5 text-red-400" />
                LeetCode
                <ArrowUpRight className="h-3 w-3 text-zinc-500" />
              </a>
            </div>
          </div>

          {/* Right column: Interactive Message Card */}
          <div className="lg:col-span-7 glass-panel rounded-2xl p-6 sm:p-8">
            <div className="mb-6">
              <h3 className="font-display text-2xl font-bold text-white">
                Send a message
              </h3>
              <p className="mt-1 text-sm text-zinc-400">
                Tell me what you&apos;re working on or what role you&apos;re hiring for.
              </p>
            </div>

            <form onSubmit={handleSubmit} className="space-y-5">
              <div>
                <label
                  htmlFor="contact-name"
                  className="block font-mono text-[11px] uppercase tracking-wider text-zinc-400 mb-2"
                >
                  Your name
                </label>
                <input
                  id="contact-name"
                  type="text"
                  required
                  value={formData.name}
                  onChange={(e) =>
                    setFormData((prev) => ({ ...prev, name: e.target.value }))
                  }
                  placeholder="Enter your name"
                  className="w-full rounded-xl border border-white/10 bg-[#08080c]/90 px-4 py-3 text-sm text-white placeholder-zinc-600 focus:border-red-500 focus:outline-none transition-colors"
                />
              </div>

              <div>
                <label
                  htmlFor="contact-email"
                  className="block font-mono text-[11px] uppercase tracking-wider text-zinc-400 mb-2"
                >
                  Email address
                </label>
                <input
                  id="contact-email"
                  type="email"
                  required
                  value={formData.email}
                  onChange={(e) =>
                    setFormData((prev) => ({ ...prev, email: e.target.value }))
                  }
                  placeholder="you@example.com"
                  className="w-full rounded-xl border border-white/10 bg-[#08080c]/90 px-4 py-3 text-sm text-white placeholder-zinc-600 focus:border-red-500 focus:outline-none transition-colors"
                />
              </div>

              <div>
                <label
                  htmlFor="contact-message"
                  className="block font-mono text-[11px] uppercase tracking-wider text-zinc-400 mb-2"
                >
                  Your message
                </label>
                <textarea
                  id="contact-message"
                  rows={5}
                  required
                  value={formData.message}
                  onChange={(e) =>
                    setFormData((prev) => ({ ...prev, message: e.target.value }))
                  }
                  placeholder="A little about your project, team, or opportunity..."
                  className="w-full rounded-xl border border-white/10 bg-[#08080c]/90 px-4 py-3 text-sm text-white placeholder-zinc-600 focus:border-red-500 focus:outline-none transition-colors resize-none"
                />
              </div>

              <button
                type="submit"
                className="w-full inline-flex items-center justify-center gap-2 rounded-full bg-gradient-to-r from-red-600 to-rose-600 px-6 py-3.5 text-sm font-semibold text-white shadow-[0_10px_28px_-8px_rgba(220,38,38,0.85)] hover:from-red-500 hover:to-orange-500 transition-all cursor-pointer"
              >
                <Send className="h-4 w-4" />
                Send message
              </button>

              {submitted ? (
                <div className="rounded-xl border border-emerald-500/30 bg-emerald-950/25 px-4 py-3 text-xs text-emerald-300">
                  Opening your default email client addressed to{' '}
                  <span className="font-mono font-semibold">{PROFILE.email}</span>. You
                  can also copy the address on the left anytime.
                </div>
              ) : (
                <p className="text-center font-mono text-[11px] text-zinc-500">
                  Launches a pre-filled email draft directly to {PROFILE.email}.
                </p>
              )}
            </form>
          </div>
        </div>
      </div>
    </section>
  );
}

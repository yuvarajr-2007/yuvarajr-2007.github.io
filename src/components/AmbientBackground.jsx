import { useEffect, useState } from 'react';

export default function AmbientBackground() {
  const [scrollProgress, setScrollProgress] = useState(0);

  useEffect(() => {
    const onScroll = () => {
      const scrollTop = window.scrollY;
      const docHeight = document.documentElement.scrollHeight - window.innerHeight;
      const progress = docHeight > 0 ? Math.min(100, Math.max(0, (scrollTop / docHeight) * 100)) : 0;
      setScrollProgress(progress);
    };
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  return (
    <>
      {/* Top sticky scroll progress bar */}
      <div className="fixed top-0 left-0 right-0 z-50 h-[2.5px] bg-white/5 pointer-events-none">
        <div
          className="h-full bg-gradient-to-r from-red-600 via-rose-500 to-orange-500 transition-[width] duration-75 shadow-[0_0_12px_rgba(239,68,68,0.85)]"
          style={{ width: `${scrollProgress}%` }}
        />
      </div>

      {/* Fixed obsidian backdrop */}
      <div className="fixed inset-0 z-0 pointer-events-none overflow-hidden bg-[#050507]">
        <img
          src="/images/hero-backdrop.jpg"
          alt="Minimalist developer workspace"
          className="h-full w-full object-cover object-center opacity-45 scale-[1.02]"
        />
        <div className="absolute inset-0 bg-gradient-to-b from-[#050507]/60 via-[#050507]/50 to-[#050507]/90" />
        <div
          className="absolute inset-0"
          style={{
            background:
              'radial-gradient(circle at 50% 25%, rgba(220,38,38,0.1) 0%, rgba(5,5,7,0.35) 55%, #050507 100%)',
          }}
        />
      </div>

      {/* Floating crimson wireframe ellipses & subtle star particles */}
      <div className="fixed inset-0 z-0 pointer-events-none overflow-hidden" aria-hidden="true">
        <div
          className="absolute inset-0 opacity-30"
          style={{
            backgroundImage:
              'radial-gradient(rgba(255,255,255,0.45) 1px, transparent 1px), radial-gradient(rgba(248,113,113,0.35) 1px, transparent 1px)',
            backgroundSize: '90px 90px, 140px 140px',
            backgroundPosition: '0 0, 45px 70px',
          }}
        />
        <svg
          className="absolute -top-28 -left-40 w-[680px] h-[420px] opacity-30 animate-orbit-slow"
          viewBox="0 0 680 420"
          fill="none"
        >
          <ellipse
            cx="340"
            cy="210"
            rx="290"
            ry="135"
            transform="rotate(-14 340 210)"
            stroke="url(#crimsonWire1)"
            strokeWidth="1.2"
          />
          <defs>
            <linearGradient id="crimsonWire1" x1="0%" y1="0%" x2="100%" y2="100%">
              <stop offset="0%" stopColor="#DC2626" stopOpacity="0.65" />
              <stop offset="50%" stopColor="#F97316" stopOpacity="0.25" />
              <stop offset="100%" stopColor="#DC2626" stopOpacity="0.05" />
            </linearGradient>
          </defs>
        </svg>

        <svg
          className="absolute bottom-[-120px] right-[-180px] w-[760px] h-[460px] opacity-25 animate-orbit-reverse"
          viewBox="0 0 760 460"
          fill="none"
        >
          <ellipse
            cx="380"
            cy="230"
            rx="320"
            ry="140"
            transform="rotate(18 380 230)"
            stroke="url(#crimsonWire2)"
            strokeWidth="1.2"
          />
          <defs>
            <linearGradient id="crimsonWire2" x1="0%" y1="0%" x2="100%" y2="0%">
              <stop offset="0%" stopColor="#EF4444" stopOpacity="0.1" />
              <stop offset="50%" stopColor="#EF4444" stopOpacity="0.55" />
              <stop offset="100%" stopColor="#F97316" stopOpacity="0.2" />
            </linearGradient>
          </defs>
        </svg>
      </div>
    </>
  );
}

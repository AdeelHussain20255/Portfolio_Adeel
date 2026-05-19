'use client';

import MagneticButton from './MagneticButton';

export default function Footer() {
  const handleScrollToTop = (e: React.MouseEvent) => {
    e.preventDefault();
    const globalWindow = window as unknown as { lenis?: { scrollTo: (target: number) => void } };
    if (globalWindow.lenis) {
      globalWindow.lenis.scrollTo(0);
    } else {
      window.scrollTo({ top: 0, behavior: 'smooth' });
    }
  };

  return (
    <footer className="relative bg-bg/50 border-t border-surface-light/35 py-12 px-6 md:px-12 z-10 select-none">
      <div className="max-w-7xl mx-auto flex flex-col md:flex-row items-center justify-between gap-8">
        {/* Left Column: Copyright & Info */}
        <div className="flex flex-col gap-2 text-center md:text-left">
          <p className="font-display font-black text-lg tracking-tight text-text-main">
            ADEEL HUSSAIN<span className="text-accent">.</span>
          </p>
          <p className="font-mono text-[10px] text-text-muted tracking-wider uppercase">
            © {new Date().getFullYear()} ALL RIGHTS RESERVED.
          </p>
        </div>

        {/* Middle Column: Social Links */}
        <div className="flex flex-wrap justify-center gap-6 font-mono text-xs uppercase tracking-wider">
          <a
            href="https://github.com/AdeelHussain20255"
            target="_blank"
            rel="noopener noreferrer"
            className="text-text-muted hover:text-accent transition-colors duration-200"
          >
            GitHub
          </a>
          <a
            href="https://linkedin.com/in/adeel-hussain-dev"
            target="_blank"
            rel="noopener noreferrer"
            className="text-text-muted hover:text-accent transition-colors duration-200"
          >
            LinkedIn
          </a>
          <a
            href="https://www.facebook.com/profile.php?id=100068665982886"
            target="_blank"
            rel="noopener noreferrer"
            className="text-text-muted hover:text-accent transition-colors duration-200"
          >
            Facebook
          </a>
          <a
            href="mailto:adeelhussain20255@gmail.com"
            className="text-text-muted hover:text-accent transition-colors duration-200"
          >
            Email
          </a>
        </div>

        {/* Right Column: Back to Top */}
        <div>
          <MagneticButton>
            <a
              href="#"
              onClick={handleScrollToTop}
              className="group flex items-center gap-2 px-5 py-2.5 rounded-full border border-surface-light hover:border-accent bg-surface/50 text-xs font-mono text-text-muted hover:text-text-main transition-colors duration-300"
            >
              <span>Back to Top</span>
              <span className="text-accent group-hover:-translate-y-1 transition-transform duration-300">
                ↑
              </span>
            </a>
          </MagneticButton>
        </div>
      </div>
    </footer>
  );
}

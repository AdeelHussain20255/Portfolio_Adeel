'use client';

import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import MagneticButton from './MagneticButton';

export default function Navbar() {
  const [isOpen, setIsOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  const navLinks = [
    { name: 'About', href: '#about' },
    { name: 'Experience', href: '#experience' },
    { name: 'Projects', href: '#projects' },
    { name: 'Skills', href: '#skills' },
    { name: 'Contact', href: '#contact' },
  ];

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 50);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const handleLinkClick = (e: React.MouseEvent<HTMLAnchorElement>, href: string) => {
    e.preventDefault();
    setIsOpen(false);
    const target = document.querySelector(href);
    const globalWindow = window as unknown as { lenis?: { scrollTo: (target: Element | string, options?: object) => void } };
    if (target && globalWindow.lenis) {
      globalWindow.lenis.scrollTo(target, { offset: -80 });
    } else if (target) {
      target.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <>
      <motion.nav
        className={`fixed top-0 left-0 w-full z-50 transition-all duration-300 ${
          scrolled ? 'bg-bg/85 backdrop-blur-md border-b border-surface-light/80 py-4' : 'bg-transparent py-6'
        }`}
        initial={{ y: -100, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
      >
        <div className="max-w-7xl mx-auto px-6 md:px-12 flex items-center justify-between">
          {/* Logo */}
          <a
            href="#"
            onClick={(e) => handleLinkClick(e, '#')}
            className="font-display font-black text-2xl tracking-tighter text-text-main flex items-center gap-2 group"
          >
            <span>ADEEL</span>
            <span className="text-accent transition-transform duration-300 group-hover:scale-125 inline-block">.</span>
          </a>

          {/* Desktop Nav Links */}
          <div className="hidden md:flex items-center gap-8">
            {navLinks.map((link) => (
              <a
                key={link.name}
                href={link.href}
                onClick={(e) => handleLinkClick(e, link.href)}
                className="text-text-main/80 hover:text-accent text-sm font-semibold tracking-wider uppercase transition-colors duration-200"
              >
                {link.name}
              </a>
            ))}
          </div>

          {/* Action Buttons */}
          <div className="hidden md:flex items-center gap-4">
            <MagneticButton>
              <a
                href="/Adeel_Hussain_Resume.pdf"
                target="_blank"
                rel="noopener noreferrer"
                download
                className="px-6 py-2.5 rounded-full border border-text-main/20 hover:border-accent hover:bg-accent/10 text-text-main font-semibold text-sm tracking-wider uppercase transition-all duration-300"
              >
                Download CV
              </a>
            </MagneticButton>
            <MagneticButton>
              <a
                href="#contact"
                onClick={(e) => handleLinkClick(e, '#contact')}
                className="px-6 py-2.5 rounded-full bg-accent text-text-main font-semibold text-sm tracking-wider uppercase transition-all duration-300 shadow-[0_0_20px_rgba(247,78,9,0.2)] hover:shadow-[0_0_30px_rgba(247,78,9,0.5)] border border-accent/20"
              >
                Let&apos;s Talk
              </a>
            </MagneticButton>
          </div>

          {/* Mobile Menu Toggle */}
          <button
            onClick={() => setIsOpen(!isOpen)}
            className="md:hidden flex flex-col justify-between w-6 h-4 z-50 focus:outline-none"
            aria-label="Toggle Menu"
          >
            <span
              className={`w-full h-0.5 bg-text-main transition-transform duration-300 origin-left ${
                isOpen ? 'rotate-45 translate-y-[2px]' : ''
              }`}
            />
            <span
              className={`w-full h-0.5 bg-text-main transition-opacity duration-300 ${
                isOpen ? 'opacity-0' : ''
              }`}
            />
            <span
              className={`w-full h-0.5 bg-text-main transition-transform duration-300 origin-left ${
                isOpen ? '-rotate-45 -translate-y-[2px]' : ''
              }`}
            />
          </button>
        </div>
      </motion.nav>

      {/* Mobile Drawer Menu */}
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0, y: '-100%' }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: '-100%' }}
            transition={{ duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
            className="fixed inset-0 w-full h-screen bg-bg/95 backdrop-blur-lg z-40 flex flex-col items-center justify-center gap-8 md:hidden"
          >
            {navLinks.map((link, idx) => (
              <motion.a
                key={link.name}
                href={link.href}
                onClick={(e) => handleLinkClick(e, link.href)}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: idx * 0.1, duration: 0.5 }}
                className="text-text-main hover:text-accent text-3xl font-display font-bold uppercase tracking-wide"
              >
                {link.name}
              </motion.a>
            ))}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: navLinks.length * 0.1, duration: 0.5 }}
              className="mt-6 flex flex-col gap-4 items-center"
            >
              <a
                href="/Adeel_Hussain_Resume.pdf"
                target="_blank"
                rel="noopener noreferrer"
                download
                className="px-8 py-3 rounded-full border border-text-main/20 hover:border-accent hover:bg-accent/10 text-text-main font-semibold text-lg tracking-wider uppercase inline-block text-center transition-all duration-300 w-48"
              >
                Download CV
              </a>
              <a
                href="#contact"
                onClick={(e) => handleLinkClick(e, '#contact')}
                className="px-8 py-3 rounded-full bg-accent text-text-main font-semibold text-lg tracking-wider uppercase inline-block text-center border border-accent/20 w-48"
              >
                Let&apos;s Talk
              </a>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}

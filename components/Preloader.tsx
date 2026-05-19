'use client';

import { useEffect, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';

interface PreloaderProps {
  onComplete: () => void;
}

export default function Preloader({ onComplete }: PreloaderProps) {
  const [count, setCount] = useState(0);
  const [isLoaded, setIsLoaded] = useState(false);

  useEffect(() => {
    let current = 0;
    
    // Custom easing increment
    const interval = setInterval(() => {
      // Slower near the end for dramatic effect
      let increment = 1;
      if (current < 30) {
        increment = Math.floor(Math.random() * 8) + 4;
      } else if (current < 70) {
        increment = Math.floor(Math.random() * 5) + 2;
      } else if (current < 90) {
        increment = Math.floor(Math.random() * 3) + 1;
      } else {
        increment = 1;
      }

      current = Math.min(current + increment, 100);
      setCount(current);

      if (current >= 100) {
        clearInterval(interval);
        setTimeout(() => {
          setIsLoaded(true);
        }, 600); // Hold at 100% for a moment
      }
    }, 30);

    return () => clearInterval(interval);
  }, []);

  return (
    <AnimatePresence onExitComplete={onComplete}>
      {!isLoaded && (
        <motion.div
          key="preloader"
          className="fixed inset-0 z-[999999] flex flex-col items-center justify-center bg-bg select-none"
          initial={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.8, ease: [0.76, 0, 0.24, 1], delay: 0.2 }}
        >
          {/* Top Panel */}
          <motion.div
            className="absolute top-0 left-0 w-full h-[50.5vh] bg-[#050505] border-b border-surface-light origin-top z-0"
            exit={{ scaleY: 0 }}
            transition={{ duration: 0.8, ease: [0.76, 0, 0.24, 1] }}
          />

          {/* Bottom Panel */}
          <motion.div
            className="absolute bottom-0 left-0 w-full h-[50.5vh] bg-[#050505] border-t border-surface-light origin-bottom z-0"
            exit={{ scaleY: 0 }}
            transition={{ duration: 0.8, ease: [0.76, 0, 0.24, 1] }}
          />

          {/* Center counter & progress info */}
          <div className="relative z-10 flex flex-col items-center text-center font-display">
            <motion.div
              initial={{ y: 20, opacity: 0 }}
              animate={{ y: 0, opacity: 1 }}
              transition={{ duration: 0.6 }}
              className="text-text-muted text-xs md:text-sm tracking-[0.3em] uppercase mb-4"
            >
              Adeel Hussain
            </motion.div>
            <motion.div
              className="text-8xl md:text-[11rem] font-bold text-accent tracking-tighter"
              initial={{ scale: 0.85, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              transition={{ duration: 0.6, delay: 0.15 }}
            >
              {count}
            </motion.div>
            <motion.div
              initial={{ y: -10, opacity: 0 }}
              animate={{ y: 0, opacity: 1 }}
              transition={{ duration: 0.6, delay: 0.3 }}
              className="text-text-muted text-xs tracking-[0.15em] mt-3"
            >
              LOADING CREATIVE ARCHITECTURE
            </motion.div>

            {/* Subtle Progress Bar */}
            <div className="w-48 md:w-64 h-[2px] bg-surface-light rounded-full mt-6 overflow-hidden">
              <motion.div
                className="h-full bg-accent"
                initial={{ width: '0%' }}
                animate={{ width: `${count}%` }}
                transition={{ duration: 0.05 }}
              />
            </div>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}

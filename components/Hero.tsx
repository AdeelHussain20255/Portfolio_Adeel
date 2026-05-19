'use client';

import { useState, useEffect } from 'react';
import { motion, useScroll } from 'framer-motion';
import dynamic from 'next/dynamic';

// Custom hook for scrambled text effect
function useScrambleText(targetText: string, duration = 2.0, delay = 0) {
  const [displayText, setDisplayText] = useState('');
  const chars = '!@#$%^&*()_+~`|}{[]:;?><,./-=abcdefghijklmnopqrstuvwxyz';

  useEffect(() => {
    let isMounted = true;
    let intervalId: NodeJS.Timeout;

    const startScramble = () => {
      let iteration = 0;
      const totalSteps = 40;
      const stepDuration = (duration * 1000) / totalSteps;

      intervalId = setInterval(() => {
        if (!isMounted) return;

        const currentProgress = iteration / totalSteps;
        const resolvedLength = Math.floor(targetText.length * currentProgress);

        const scrambled = targetText
          .split('')
          .map((char, index) => {
            if (index < resolvedLength) {
              return targetText[index];
            }
            if (char === ' ') return ' ';
            return chars[Math.floor(Math.random() * chars.length)];
          })
          .join('');

        setDisplayText(scrambled);
        iteration++;

        if (iteration > totalSteps) {
          setDisplayText(targetText);
          clearInterval(intervalId);
        }
      }, stepDuration);
    };

    const timeoutId = setTimeout(startScramble, delay * 1000);

    return () => {
      isMounted = false;
      clearTimeout(timeoutId);
      if (intervalId) clearInterval(intervalId);
    };
  }, [targetText, duration, delay]);

  return displayText;
}

// Dynamically import Scene3D with SSR disabled
const Scene3D = dynamic(() => import('./Scene3D'), { ssr: false });

export default function Hero() {
  const { scrollYProgress } = useScroll();

  // Scramble the sub-headline after the preloader exits
  const scrambledRole = useScrambleText(
    'BSCS STUDENT · DUET \'29 · AI & GenAI ENTHUSIAST · ASPIRING AI ENGINEER',
    2.5,
    2.8
  );

  const nameAdeel = 'ADEEL'.split('');
  const nameHussain = 'HUSSAIN'.split('');

  const containerVariants = {
    hidden: {},
    visible: {
      transition: {
        staggerChildren: 0.05,
        delayChildren: 2.2, // Begins right after Preloader exits
      },
    },
  };

  const letterVariants = {
    hidden: { y: 100, opacity: 0 },
    visible: {
      y: 0,
      opacity: 1,
      transition: {
        type: 'spring' as const,
        damping: 14,
        stiffness: 100,
      },
    },
  };

  return (
    <section className="relative w-full h-screen flex items-center justify-center overflow-hidden z-10 select-none">
      {/* 3D Scene Background Container */}
      <div className="absolute inset-0 w-full h-full z-0">
        <Scene3D scrollProgress={scrollYProgress} />
      </div>

      {/* Cinematic Gradient Overlays */}
      <div className="absolute inset-0 bg-gradient-to-b from-[#050505]/40 via-transparent to-[#050505] z-10 pointer-events-none" />

      {/* AI Glow - Absolute pulsing glow behind text */}
      <motion.div
        className="absolute w-[45vw] h-[45vw] rounded-full z-10 pointer-events-none"
        style={{
          background: 'radial-gradient(circle, rgba(247,78,9,0.15) 0%, rgba(247,78,9,0) 70%)',
          filter: 'blur(40px)',
          top: '30%',
          left: '27%',
        }}
        animate={{
          scale: [1, 1.15, 0.95, 1],
          opacity: [0.8, 1, 0.7, 0.8],
        }}
        transition={{
          duration: 6,
          repeat: Infinity,
          ease: 'easeInOut',
        }}
      />

      {/* Hero Content */}
      <div className="relative z-20 text-center px-6 max-w-6xl mx-auto flex flex-col items-center pointer-events-none">
        {/* Name Display */}
        <motion.h1
          variants={containerVariants}
          initial="hidden"
          animate="visible"
          className="font-display font-black text-6xl md:text-[8rem] lg:text-[11rem] leading-none tracking-tighter flex flex-wrap justify-center mb-6"
        >
          {/* ADEEL */}
          <span className="flex mr-4 md:mr-8 text-text-main">
            {nameAdeel.map((letter, idx) => (
              <motion.span
                key={`adeel-${idx}`}
                variants={letterVariants}
                className="inline-block"
              >
                {letter}
              </motion.span>
            ))}
          </span>
          {/* HUSSAIN */}
          <span className="flex text-accent text-shadow-glow">
            {nameHussain.map((letter, idx) => (
              <motion.span
                key={`hussain-${idx}`}
                variants={letterVariants}
                className="inline-block"
              >
                {letter}
              </motion.span>
            ))}
          </span>
        </motion.h1>

        {/* Scrambled Role Text */}
        <div className="h-10 md:h-12 flex items-center justify-center">
          <p className="font-mono text-text-main font-semibold text-xs md:text-sm tracking-[0.25em] max-w-2xl text-center leading-relaxed">
            {scrambledRole}
          </p>
        </div>

        {/* Dynamic scroll indicator */}
        <motion.div
          className="absolute bottom-10 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2 pointer-events-auto"
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 4.5, duration: 0.8 }}
        >
          <span className="text-[10px] tracking-[0.3em] font-mono text-text-main font-bold uppercase">SCROLL</span>
          <div className="w-5 h-8 border border-text-main/40 rounded-full p-1 flex justify-center">
            <motion.div
              className="w-1.5 h-1.5 bg-accent rounded-full"
              animate={{
                y: [0, 12, 0],
              }}
              transition={{
                duration: 1.5,
                repeat: Infinity,
                ease: 'easeInOut',
              }}
            />
          </div>
        </motion.div>
      </div>
    </section>
  );
}

'use client';

import { useEffect, useState, useRef } from 'react';
import { motion, useInView } from 'framer-motion';
import KineticSection from './KineticSection';
import AnimatedText from './AnimatedText';

interface StatCounterProps {
  targetValue: number;
  duration?: number;
  suffix?: string;
}

function StatCounter({ targetValue, duration = 1500, suffix = '' }: StatCounterProps) {
  const [count, setCount] = useState(0);
  const ref = useRef<HTMLDivElement>(null);
  const isInView = useInView(ref, { once: true, amount: 0.5 });
  const hasStarted = useRef(false);

  useEffect(() => {
    if (!isInView || hasStarted.current) return;
    hasStarted.current = true;

    let startTime: number | null = null;

    const runCounter = (timestamp: number) => {
      if (!startTime) startTime = timestamp;
      const elapsed = timestamp - startTime;
      const progress = Math.min(elapsed / duration, 1);
      
      // Easing function (easeOutQuad)
      const easeProgress = progress * (2 - progress);
      
      setCount(Math.floor(easeProgress * targetValue));

      if (progress < 1) {
        requestAnimationFrame(runCounter);
      } else {
        setCount(targetValue);
      }
    };

    requestAnimationFrame(runCounter);
  }, [isInView, targetValue, duration]);

  return (
    <div ref={ref} className="text-4xl md:text-6xl font-display font-black text-accent tracking-tighter text-shadow-glow">
      {count}{suffix}
    </div>
  );
}

export default function About() {
  const sectionRef = useRef<HTMLElement>(null);
  const isInView = useInView(sectionRef, { once: true, amount: 0.15 });

  const paragraphLines = [
    "I'm a 2nd semester BSCS student at Dawood University of Engineering and Technology, driven by a simple belief: if I put enough time and focus into something, I will figure it out.",
    "Right now, that focus is on Artificial Intelligence. I recently completed an intensive, 6-month Generative AI & Chatbot program at S.M.I.T, mastering production-grade AI tools like Dialogflow ES and Kommunicate.ai.",
    "Alongside backend architectures using Python, FastAPI, and Next.js, I build scalable systems that connect data and models. Always learning. Always building.",
  ];

  return (
    <KineticSection>
      <section
        id="about"
        ref={sectionRef}
        className="relative min-h-screen py-24 md:py-36 px-6 md:px-12 max-w-7xl mx-auto flex flex-col justify-center border-t border-surface-light/35 bg-bg/20"
      >
        {/* Section Header */}
        <div className="mb-16 md:mb-24">
          <span className="text-accent font-mono text-xs md:text-sm tracking-[0.3em] uppercase block mb-3">
            01 / Profile
          </span>
          <h2 className="text-4xl md:text-7xl font-display font-bold text-text-main tracking-tight uppercase">
            <AnimatedText text="ABOUT ME" type="letters" />
          </h2>
        </div>

        {/* 2-Column Grid with Image */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-center">
          
          {/* Left: Profile Image */}
          <div className="lg:col-span-5 relative group">
            <div className="absolute -inset-1 bg-gradient-to-tr from-accent to-accent/20 rounded-2xl blur-xl opacity-30 group-hover:opacity-50 transition duration-1000 group-hover:duration-200" />
            <div className="relative aspect-square md:aspect-[4/5] rounded-2xl overflow-hidden border border-surface-light shadow-[0_8px_30px_rgba(0,0,0,0.5)]">
              <img 
                src="/adeel-profile.jpg" 
                alt="Adeel Hussain" 
                className="w-full h-full object-cover object-center filter hover:scale-105 transition-transform duration-700 ease-out"
              />
            </div>
          </div>

          {/* Right: Narrative & Stats */}
          <div className="lg:col-span-7 flex flex-col gap-10">
            {/* Narrative Paragraphs */}
            <div className="flex flex-col gap-6 text-base md:text-xl text-text-muted leading-relaxed font-sans">
              {paragraphLines.map((line, idx) => (
                <motion.p
                  key={idx}
                  initial={{ opacity: 0, y: 30 }}
                  animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 30 }}
                  transition={{ duration: 0.8, delay: idx * 0.25, ease: [0.16, 1, 0.3, 1] }}
                  className="relative"
                >
                  {line}
                </motion.p>
              ))}
            </div>

            {/* Stats Grid */}
            <div className="grid grid-cols-2 gap-6 md:gap-8 bg-surface/50 border border-surface-light p-6 md:p-8 rounded-2xl backdrop-blur-sm shadow-[0_4px_30px_rgba(0,0,0,0.4)]">
              <div className="flex flex-col gap-2">
                <StatCounter targetValue={6} suffix="+" />
                <span className="text-xs md:text-sm text-text-muted tracking-wider uppercase font-mono">
                  Certifications
                </span>
              </div>
              
              <div className="flex flex-col gap-2">
                <StatCounter targetValue={2} suffix="nd" />
                <span className="text-xs md:text-sm text-text-muted tracking-wider uppercase font-mono">
                  Semester BSCS
                </span>
              </div>

              <div className="flex flex-col gap-2">
                <StatCounter targetValue={100} suffix="%" />
                <span className="text-xs md:text-sm text-text-muted tracking-wider uppercase font-mono">
                  Focus & Drive
                </span>
              </div>

              <div className="flex flex-col gap-2">
                <StatCounter targetValue={10} suffix="+" />
                <span className="text-xs md:text-sm text-text-muted tracking-wider uppercase font-mono">
                  Tech Stack Tools
                </span>
              </div>
            </div>
          </div>
        </div>
      </section>
    </KineticSection>
  );
}

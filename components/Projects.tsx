'use client';

import { useRef } from 'react';
import { motion, useScroll, useTransform } from 'framer-motion';
import KineticSection from './KineticSection';
import AnimatedText from './AnimatedText';

interface Project {
  title: string;
  category: string;
  desc: string;
  tech: string[];
}

export default function Projects() {
  const containerRef = useRef<HTMLDivElement>(null);

  // Track scroll of the container
  const { scrollYProgress } = useScroll({
    target: containerRef,
  });

  // Map vertical scroll progress to horizontal shift
  // From 0% to -50% (translating the horizontal track leftwards)
  const x = useTransform(scrollYProgress, [0, 1], ['0%', '-50%']);

  const projects: Project[] = [
    {
      title: 'Gemini Agent Orchestrator',
      category: 'Artificial Intelligence',
      desc: 'Autonomous multi-agent system built using Python, FastAPI, and n8n email agents to automate customer ticket sorting and resolution.',
      tech: ['Python', 'FastAPI', 'n8n', 'Gemini API'],
    },
    {
      title: 'SMIT Chatbot Hub',
      category: 'Conversational AI',
      desc: 'Production-grade enterprise customer support chatbot system integrated with Dialogflow ES and Kommunicate.ai platforms.',
      tech: ['Dialogflow ES', 'Kommunicate.ai', 'Next.js', 'Node.js'],
    },
    {
      title: 'Cinematic Portfolio V4',
      category: 'Creative Frontend',
      desc: 'A gorgeous dark-mode 3D developer portfolio implementing Next.js 15, Tailwind v4, React Three Fiber, and Framer Motion.',
      tech: ['React Three Fiber', 'Next.js 15', 'Framer Motion', 'Tailwind CSS v4'],
    },
    {
      title: 'Academic Analytics Engine',
      category: 'Data Analysis',
      desc: 'Data extraction and processing dashboard designed for university research metrics, featuring clean plots and predictive modelling.',
      tech: ['Python', 'Pandas', 'Matplotlib', 'Jupyter'],
    },
  ];

  return (
    <KineticSection>
      <div
        id="projects"
        ref={containerRef}
        className="relative h-[300vh] bg-bg/10 border-t border-surface-light/35"
      >
        {/* Sticky viewport */}
        <div className="sticky top-0 h-screen overflow-hidden flex flex-col justify-center">
          {/* Header */}
          <div className="px-6 md:px-12 max-w-7xl w-full mx-auto mb-10 md:mb-16">
            <span className="text-accent font-mono text-xs md:text-sm tracking-[0.3em] uppercase block mb-3">
              03 / Creative Works
            </span>
            <h2 className="text-4xl md:text-7xl font-display font-bold text-text-main tracking-tight uppercase">
              <AnimatedText text="PROJECTS" type="letters" />
            </h2>
          </div>

          {/* Horizontal Track Container */}
          <div className="relative w-full flex items-center">
            <motion.div
              style={{ x }}
              className="flex gap-6 md:gap-10 px-6 md:px-12 w-max"
            >
              {projects.map((proj, idx) => (
                <motion.div
                  key={idx}
                  whileHover={{ scale: 0.98 }}
                  transition={{ type: 'spring', stiffness: 200, damping: 18 }}
                  className="w-[80vw] md:w-[40vw] h-[50vh] flex-shrink-0 relative overflow-hidden rounded-2xl border border-surface-light bg-surface flex flex-col justify-end p-6 md:p-10 group shadow-[0_10px_40px_rgba(0,0,0,0.5)]"
                >
                  {/* Glowing background highlights */}
                  <div className="absolute inset-0 bg-gradient-to-t from-bg via-bg/60 to-transparent z-10" />
                  <div className="absolute inset-0 bg-accent/5 opacity-0 group-hover:opacity-100 transition-opacity duration-500 z-0" />

                  {/* Project Info */}
                  <div className="relative z-20 flex flex-col gap-3">
                    <span className="font-mono text-xs text-accent tracking-wider uppercase">
                      {proj.category}
                    </span>
                    <h3 className="text-2xl md:text-3xl font-display font-bold text-text-main group-hover:text-shadow-glow transition-all duration-300">
                      {proj.title}
                    </h3>
                    <p className="text-sm text-text-muted leading-relaxed max-w-md">
                      {proj.desc}
                    </p>

                    {/* Tech Badges */}
                    <div className="flex flex-wrap gap-2 mt-2">
                      {proj.tech.map((t) => (
                        <span
                          key={t}
                          className="text-[10px] font-mono px-2 py-1 rounded bg-bg border border-surface-light text-text-muted"
                        >
                          {t}
                        </span>
                      ))}
                    </div>
                  </div>
                </motion.div>
              ))}

              {/* End Card */}
              <div className="w-[40vw] md:w-[25vw] h-[50vh] flex-shrink-0 relative overflow-hidden rounded-2xl border border-surface-light border-dashed flex flex-col items-center justify-center p-6 text-center bg-transparent group">
                <span className="text-accent text-3xl font-bold mb-2">More coming</span>
                <p className="text-sm text-text-muted">Currently designing and developing next-gen AI software.</p>
              </div>
            </motion.div>
          </div>
        </div>
      </div>
    </KineticSection>
  );
}

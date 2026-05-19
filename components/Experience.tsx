'use client';

import { motion } from 'framer-motion';
import KineticSection from './KineticSection';
import AnimatedText from './AnimatedText';

interface ExperienceItem {
  role: string;
  company: string;
  period: string;
  description: string;
  tags: string[];
}

export default function Experience() {
  const experiences: ExperienceItem[] = [
    {
      role: 'Brand Ambassador',
      company: 'DataCrumbs',
      period: 'May 2026 - Present',
      description:
        'Driving community management and growth marketing strategies. Organizing events, establishing relations, and amplifying developer-centric brand presence.',
      tags: ['Growth Marketing', 'Community Management', 'Public Relations'],
    },
    {
      role: 'Frontend Dev Intern',
      company: 'Internee.pk',
      period: 'Apr 2026 - May 2026',
      description:
        'Crafted responsive websites, integrated dynamic layouts, and managed DOM manipulation. Sharpened semantic coding practices and optimized CSS load times.',
      tags: ['HTML5', 'CSS3', 'JavaScript', 'DOM Manipulation'],
    },
  ];

  return (
    <KineticSection>
      <section
        id="experience"
        className="relative min-h-screen py-24 md:py-36 px-6 md:px-12 max-w-7xl mx-auto flex flex-col justify-center border-t border-surface-light/35 bg-bg/10"
      >
        {/* Section Header */}
        <div className="mb-16 md:mb-24">
          <span className="text-accent font-mono text-xs md:text-sm tracking-[0.3em] uppercase block mb-3">
            02 / Journey
          </span>
          <h2 className="text-4xl md:text-7xl font-display font-bold text-text-main tracking-tight uppercase">
            <AnimatedText text="EXPERIENCE" type="letters" />
          </h2>
        </div>

        {/* Timeline Layout */}
        <div className="relative max-w-4xl flex flex-col gap-12 md:gap-16">
          {/* Vertical central connector line (hidden on small, left-aligned on md) */}
          <div className="absolute left-[3px] md:left-40 top-4 bottom-4 w-[1px] bg-surface-light pointer-events-none" />

          {experiences.map((exp, idx) => (
            <motion.div
              key={idx}
              initial={{ opacity: 0, x: -30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true, margin: '-100px' }}
              transition={{ duration: 0.8, delay: idx * 0.2, ease: [0.16, 1, 0.3, 1] }}
              className="group relative flex flex-col md:flex-row gap-6 md:gap-12"
            >
              {/* Timeline Indicator Dot */}
              <div className="absolute left-[-2px] md:left-[11px] top-6 w-2.5 h-2.5 rounded-full bg-surface-light border border-bg group-hover:bg-accent group-hover:scale-125 transition-all duration-300 z-10" />

              {/* Period/Year Column */}
              <div className="pl-6 md:pl-0 md:w-32 flex-shrink-0 pt-4 md:text-right font-mono text-xs md:text-sm tracking-wider text-text-muted group-hover:text-accent transition-colors duration-300">
                {exp.period}
              </div>

              {/* Card Content Column */}
              <div className="flex-grow pl-6 md:pl-8 border-l border-surface-light group-hover:border-accent transition-colors duration-500 pb-2">
                <div className="flex flex-col gap-2">
                  <div className="flex flex-wrap items-baseline gap-2 md:gap-4">
                    <h3 className="text-xl md:text-2xl font-display font-bold text-text-main group-hover:text-accent transition-colors duration-300">
                      {exp.role}
                    </h3>
                    <span className="text-sm font-medium text-text-muted">
                      at <span className="text-text-main font-semibold">{exp.company}</span>
                    </span>
                  </div>

                  <p className="text-sm md:text-base text-text-muted mt-2 leading-relaxed">
                    {exp.description}
                  </p>

                  {/* Tags */}
                  <div className="flex flex-wrap gap-2 mt-4">
                    {exp.tags.map((tag) => (
                      <span
                        key={tag}
                        className="text-[10px] md:text-xs font-mono px-3 py-1 rounded-full bg-surface/80 border border-surface-light/85 text-text-muted group-hover:border-accent/30 group-hover:text-text-main transition-colors duration-300"
                      >
                        {tag}
                      </span>
                    ))}
                  </div>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </section>
    </KineticSection>
  );
}

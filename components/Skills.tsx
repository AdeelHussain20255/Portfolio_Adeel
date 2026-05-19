'use client';

import { motion } from 'framer-motion';
import KineticSection from './KineticSection';
import AnimatedText from './AnimatedText';

interface SkillCategory {
  title: string;
  items: string[];
}

export default function Skills() {
  const skillCategories: SkillCategory[] = [
    {
      title: 'Languages',
      items: ['Python', 'Java', 'C++', 'JavaScript', 'HTML & CSS'],
    },
    {
      title: 'Frameworks & Architectures',
      items: ['Next.js', 'FastAPI', 'React', 'Node.js', 'REST APIs', 'Clerk Authentication'],
    },
    {
      title: 'AI & Automation',
      items: ['Dialogflow ES', 'Kommunicate.ai', 'n8n', 'Agent SDK', 'Flowise', 'make.com'],
    },
    {
      title: 'Analytics & Tools',
      items: ['Data Analysis', 'Git & GitHub', 'Lovable AI', 'AWS cloud', 'Google Teachable Machine'],
    },
  ];

  const containerVariants = {
    hidden: {},
    visible: {
      transition: {
        staggerChildren: 0.15,
      },
    },
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 20 },
    visible: {
      opacity: 1,
      y: 0,
      transition: {
        type: 'spring' as const,
        stiffness: 100,
        damping: 15,
      },
    },
  };

  return (
    <KineticSection>
      <section
        id="skills"
        className="relative min-h-screen py-24 md:py-36 px-6 md:px-12 max-w-7xl mx-auto flex flex-col justify-center border-t border-surface-light/35 bg-bg/10"
      >
        {/* Section Header */}
        <div className="mb-16 md:mb-24">
          <span className="text-accent font-mono text-xs md:text-sm tracking-[0.3em] uppercase block mb-3">
            04 / Capabilities
          </span>
          <h2 className="text-4xl md:text-7xl font-display font-bold text-text-main tracking-tight uppercase">
            <AnimatedText text="SKILLS" type="letters" />
          </h2>
        </div>

        {/* Categories Grid */}
        <motion.div
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: '-100px' }}
          className="grid grid-cols-1 md:grid-cols-2 gap-8 md:gap-12"
        >
          {skillCategories.map((category, catIdx) => (
            <motion.div
              key={catIdx}
              variants={itemVariants}
              className="bg-surface/40 border border-surface-light p-6 md:p-10 rounded-2xl backdrop-blur-sm shadow-[0_4px_30px_rgba(0,0,0,0.3)] flex flex-col gap-6"
            >
              <h3 className="text-xl md:text-2xl font-display font-bold text-text-main tracking-wide border-b border-surface-light/60 pb-3 uppercase">
                {category.title}
              </h3>

              {/* Pills Wrap */}
              <div className="flex flex-wrap gap-3">
                {category.items.map((skill, skillIdx) => (
                  <motion.div
                    key={skillIdx}
                    whileHover={{
                      scale: 1.05,
                      borderColor: '#F74E09',
                      boxShadow: '0 0 20px rgba(247, 78, 9, 0.3)',
                    }}
                    transition={{ type: 'spring', stiffness: 300, damping: 15 }}
                    className="cursor-pointer px-4 py-2 text-xs md:text-sm font-mono font-medium rounded-full bg-bg border border-surface-light text-text-muted hover:text-text-main transition-colors duration-300"
                  >
                    {skill}
                  </motion.div>
                ))}
              </div>
            </motion.div>
          ))}
        </motion.div>
      </section>
    </KineticSection>
  );
}

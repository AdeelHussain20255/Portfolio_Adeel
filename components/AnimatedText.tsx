'use client';

import { useRef } from 'react';
import { motion, useInView } from 'framer-motion';

interface AnimatedTextProps {
  text: string;
  type?: 'letters' | 'words';
  className?: string;
  once?: boolean;
  delay?: number;
}

export default function AnimatedText({
  text,
  type = 'words',
  className = '',
  once = true,
  delay = 0,
}: AnimatedTextProps) {
  const ref = useRef<HTMLSpanElement>(null);
  const isInView = useInView(ref, { once, amount: 0.1 });

  const containerVariants = {
    hidden: {},
    visible: {
      transition: {
        staggerChildren: type === 'words' ? 0.08 : 0.02,
        delayChildren: delay,
      },
    },
  };

  const childVariants = {
    hidden: {
      y: 40,
      rotateX: -40,
      opacity: 0,
    },
    visible: {
      y: 0,
      rotateX: 0,
      opacity: 1,
      transition: {
        type: 'spring' as const,
        damping: 14,
        stiffness: 110,
      },
    },
  };

  const words = text.split(' ');

  return (
    <motion.span
      ref={ref}
      className={`inline-block ${className}`}
      style={{ perspective: '1000px' }}
      variants={containerVariants}
      initial="hidden"
      animate={isInView ? 'visible' : 'hidden'}
    >
      {type === 'words' ? (
        words.map((word, wordIndex) => (
          <span
            key={wordIndex}
            className="inline-block overflow-hidden mr-[0.25em] last:mr-0 pb-1"
          >
            <motion.span
              className="inline-block origin-top-left"
              variants={childVariants}
            >
              {word}
            </motion.span>
          </span>
        ))
      ) : (
        words.map((word, wordIndex) => (
          <span
            key={wordIndex}
            className="inline-block whitespace-nowrap mr-[0.25em] last:mr-0 pb-1"
          >
            {word.split('').map((char, charIndex) => (
              <span key={charIndex} className="inline-block overflow-hidden">
                <motion.span
                  className="inline-block origin-top-left"
                  variants={childVariants}
                >
                  {char}
                </motion.span>
              </span>
            ))}
          </span>
        ))
      )}
    </motion.span>
  );
}

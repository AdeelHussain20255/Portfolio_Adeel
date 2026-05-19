'use client';

import { useRef } from 'react';
import { motion, useScroll, useVelocity, useTransform, useSpring } from 'framer-motion';

interface KineticSectionProps {
  children: React.ReactNode;
  className?: string;
}

export default function KineticSection({ children, className = '' }: KineticSectionProps) {
  const ref = useRef<HTMLDivElement>(null);
  
  // Track scroll position
  const { scrollY } = useScroll();
  
  // Get scroll velocity
  const scrollVelocity = useVelocity(scrollY);
  
  // Smooth out the velocity values
  const smoothVelocity = useSpring(scrollVelocity, {
    stiffness: 80,
    damping: 15,
    mass: 0.1,
  });

  // Map velocity to skewX (-4deg to 4deg)
  const skewX = useTransform(smoothVelocity, [-2000, 2000], [-4, 4], {
    clamp: true,
  });

  // Map velocity to scale (0.98 to 1)
  const scale = useTransform(smoothVelocity, [-2000, 0, 2000], [0.98, 1, 0.98], {
    clamp: true,
  });

  return (
    <motion.div
      ref={ref}
      style={{
        skewX,
        scale,
        transformOrigin: 'center center',
      }}
      className={`will-change-transform ${className}`}
    >
      {children}
    </motion.div>
  );
}

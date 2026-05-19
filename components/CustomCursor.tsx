'use client';

import { useEffect, useState } from 'react';
import { motion, useMotionValue, useSpring } from 'framer-motion';

export default function CustomCursor() {
  const [hovered, setHovered] = useState(false);
  const [visible, setVisible] = useState(false);

  // Position coordinates
  const mouseX = useMotionValue(-100);
  const mouseY = useMotionValue(-100);

  // Smooth springs for lagged ring
  const ringOptions = { stiffness: 120, damping: 22, mass: 0.6 };
  const ringX = useSpring(mouseX, ringOptions);
  const ringY = useSpring(mouseY, ringOptions);

  // Faster spring for dot
  const dotOptions = { stiffness: 400, damping: 30 };
  const dotX = useSpring(mouseX, dotOptions);
  const dotY = useSpring(mouseY, dotOptions);

  useEffect(() => {
    const onMouseMove = (e: MouseEvent) => {
      mouseX.set(e.clientX);
      mouseY.set(e.clientY);
      if (!visible) setVisible(true);
    };

    const onMouseOver = (e: MouseEvent) => {
      const target = e.target as HTMLElement;
      if (!target) return;

      const isInteractive =
        target.tagName === 'A' ||
        target.tagName === 'BUTTON' ||
        target.closest('a') !== null ||
        target.closest('button') !== null ||
        target.closest('[data-magnetic]') !== null ||
        target.getAttribute('role') === 'button';

      setHovered(isInteractive);
    };

    const onMouseLeave = () => setVisible(false);
    const onMouseEnter = () => setVisible(true);

    window.addEventListener('mousemove', onMouseMove);
    window.addEventListener('mouseover', onMouseOver);
    document.addEventListener('mouseleave', onMouseLeave);
    document.addEventListener('mouseenter', onMouseEnter);

    return () => {
      window.removeEventListener('mousemove', onMouseMove);
      window.removeEventListener('mouseover', onMouseOver);
      document.removeEventListener('mouseleave', onMouseLeave);
      document.removeEventListener('mouseenter', onMouseEnter);
    };
  }, [visible, mouseX, mouseY]);

  if (!visible) return null;

  return (
    <>
      {/* Inner Dot */}
      <motion.div
        className="fixed top-0 left-0 w-[10px] h-[10px] bg-accent rounded-full pointer-events-none z-[99999] hidden lg:block"
        style={{
          x: dotX,
          y: dotY,
          translateX: '-50%',
          translateY: '-50%',
        }}
      />
      {/* Outer Lagged Ring */}
      <motion.div
        className="fixed top-0 left-0 rounded-full border border-accent pointer-events-none z-[99998] hidden lg:block"
        style={{
          x: ringX,
          y: ringY,
          translateX: '-50%',
          translateY: '-50%',
        }}
        animate={{
          width: hovered ? 56 : 34,
          height: hovered ? 56 : 34,
          backgroundColor: hovered ? 'rgba(247, 78, 9, 0.15)' : 'rgba(247, 78, 9, 0)',
          borderColor: hovered ? '#F74E09' : 'rgba(247, 78, 9, 0.7)',
        }}
        transition={{ type: 'spring', stiffness: 250, damping: 20 }}
      />
    </>
  );
}

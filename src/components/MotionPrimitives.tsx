import React from 'react';
import { motion, useScroll, useSpring } from 'motion/react';

/** Deceleration-first editorial motion curve (fast pick-up, quiet settle). */
export const EASE_DECEL = [0.16, 1, 0.3, 1] as const;
export const SPRING_CONTROL = { type: 'spring', stiffness: 420, damping: 34 } as const;

export const ScrollProgressRule: React.FC = () => {
  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, {
    stiffness: 240,
    damping: 32,
    restDelta: 0.001,
  });

  return (
    <motion.div
      aria-hidden="true"
      style={{ scaleX }}
      className="origin-left h-[2px] w-full bg-[#1254B5] pointer-events-none"
    />
  );
};

export const PageTransition: React.FC<{ children: React.ReactNode; routeKey: string }> = ({
  children,
  routeKey,
}) => (
  <motion.div
    key={routeKey}
    initial={{ opacity: 0, y: 8 }}
    animate={{ opacity: 1, y: 0 }}
    exit={{ opacity: 0, y: -6 }}
    transition={{ duration: 0.28, ease: EASE_DECEL }}
  >
    {children}
  </motion.div>
);

export const RevealFrame: React.FC<{
  children: React.ReactNode;
  className?: string;
  delay?: number;
}> = ({ children, className = '', delay = 0 }) => (
  <motion.div
    initial={{ opacity: 0, y: 12 }}
    animate={{ opacity: 1, y: 0 }}
    transition={{ duration: 0.52, delay, ease: EASE_DECEL }}
    className={className}
  >
    {children}
  </motion.div>
);

export const EditorialBlock: React.FC<{
  children: React.ReactNode;
  className?: string;
  delay?: number;
}> = ({ children, className = '', delay = 0 }) => (
  <motion.div
    initial={{ opacity: 0, y: 14 }}
    whileInView={{ opacity: 1, y: 0 }}
    viewport={{ once: true, amount: 0.12 }}
    transition={{ duration: 0.48, delay, ease: EASE_DECEL }}
    className={className}
  >
    {children}
  </motion.div>
);

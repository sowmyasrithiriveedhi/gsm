import type { ReactNode } from 'react';
import { motion, type Variants } from 'framer-motion';

export const EASE_SMOOTH = [0.22, 1, 0.36, 1] as const;

export const VIEWPORT_ONCE = {
  once: true,
  amount: 0.08,
  margin: '0px 0px -36px 0px',
} as const;

type RevealDirection = 'up' | 'left' | 'right' | 'none';

interface RevealProps {
  children: ReactNode;
  className?: string;
  delay?: number;
  duration?: number;
  direction?: RevealDirection;
  distance?: number;
  /** Animate immediately on mount for above-the-fold hero content. */
  immediate?: boolean;
}

function getOffset(direction: RevealDirection, distance: number) {
  switch (direction) {
    case 'up':
      return { x: 0, y: distance };
    case 'left':
      return { x: -distance, y: 0 };
    case 'right':
      return { x: distance, y: 0 };
    case 'none':
    default:
      return { x: 0, y: 0 };
  }
}

export function Reveal({
  children,
  className,
  delay = 0,
  duration = 0.58,
  direction = 'up',
  distance = 18,
  immediate = false,
}: RevealProps) {
  const offset = getOffset(direction, distance);
  const initialState = { opacity: 0, x: offset.x, y: offset.y };
  const targetState = { opacity: 1, x: 0, y: 0 };

  if (immediate) {
    return (
      <motion.div
        className={className}
        initial={initialState}
        animate={targetState}
        transition={{ duration, delay, ease: EASE_SMOOTH }}
      >
        {children}
      </motion.div>
    );
  }

  return (
    <motion.div
      className={className}
      initial={initialState}
      whileInView={targetState}
      viewport={VIEWPORT_ONCE}
      transition={{ duration, delay, ease: EASE_SMOOTH }}
    >
      {children}
    </motion.div>
  );
}

interface StaggerGroupProps {
  children: ReactNode;
  className?: string;
  staggerDelay?: number;
  delayChildren?: number;
  /** Animate immediately on mount (useful for filtered/paginated grids). */
  immediate?: boolean;
}

export function StaggerGroup({
  children,
  className,
  staggerDelay = 0.06,
  delayChildren = 0.04,
  immediate = false,
}: StaggerGroupProps) {
  const containerVariants: Variants = {
    hidden: {},
    visible: {
      transition: {
        staggerChildren: staggerDelay,
        delayChildren,
      },
    },
  };

  if (immediate) {
    return (
      <motion.div
        className={className}
        variants={containerVariants}
        initial="hidden"
        animate="visible"
      >
        {children}
      </motion.div>
    );
  }

  return (
    <motion.div
      className={className}
      variants={containerVariants}
      initial="hidden"
      whileInView="visible"
      viewport={VIEWPORT_ONCE}
    >
      {children}
    </motion.div>
  );
}

interface StaggerItemProps {
  children: ReactNode;
  className?: string;
  distance?: number;
  duration?: number;
}

export function StaggerItem({
  children,
  className,
  distance = 16,
  duration = 0.5,
}: StaggerItemProps) {
  const itemVariants: Variants = {
    hidden: { opacity: 0, y: distance },
    visible: {
      opacity: 1,
      y: 0,
      transition: {
        duration,
        ease: EASE_SMOOTH,
      },
    },
  };

  return (
    <motion.div className={className} variants={itemVariants}>
      {children}
    </motion.div>
  );
}

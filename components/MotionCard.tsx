'use client';

import React from 'react';
import { motion, useReducedMotion, type Variants } from 'framer-motion';

/* Shared card motion for every card grid on the site, so the reveal and the
   hover feel identical wherever cards appear. */

const gridVariants = (stagger: number): Variants => ({
  hidden: {},
  show: { transition: { staggerChildren: stagger, delayChildren: 0.05 } },
});

const cardVariants = (reduce: boolean): Variants => ({
  hidden: reduce ? { opacity: 0 } : { opacity: 0, y: 28, scale: 0.97 },
  show: {
    opacity: 1,
    y: 0,
    scale: 1,
    transition: reduce
      ? { duration: 0.2 }
      : { type: 'spring', stiffness: 130, damping: 18, mass: 0.7 },
  },
});

interface GridProps {
  children: React.ReactNode;
  className?: string;
  /** Seconds between each card's reveal. */
  stagger?: number;
  /** Fraction of the grid that must be visible before revealing. */
  amount?: number;
}

/** Wraps a card grid and reveals its children in sequence, once. */
export function MotionCardGrid({
  children,
  className,
  stagger = 0.08,
  amount = 0.15,
}: GridProps) {
  const reduce = useReducedMotion();
  return (
    <motion.div
      className={className}
      initial="hidden"
      whileInView="show"
      viewport={{ once: true, amount }}
      variants={gridVariants(reduce ? 0 : stagger)}
    >
      {children}
    </motion.div>
  );
}

interface CardProps {
  children: React.ReactNode;
  className?: string;
  /** Kept for in-page anchor links. */
  id?: string;
  /** Pixels the card rises by on hover. */
  lift?: number;
  /** Turn the hover lift off (e.g. accordions that expand instead). */
  hover?: boolean;
  /**
   * Reveal on its own viewport entry instead of inheriting a parent grid's
   * stagger. Use for tall stacked lists, where a container-level stagger would
   * fire every card while most are still far below the fold.
   */
  self?: boolean;
}

/** A single card: springs up into place, then lifts under the cursor. */
export function MotionCard({
  children,
  className,
  id,
  lift = -6,
  hover = true,
  self = false,
}: CardProps) {
  const reduce = useReducedMotion();
  const enableHover = hover && !reduce;

  const revealProps = self
    ? {
        initial: reduce ? { opacity: 0 } : { opacity: 0, y: 28 },
        whileInView: { opacity: 1, y: 0 },
        viewport: { once: true, amount: 0.2 },
        transition: reduce
          ? { duration: 0.2 }
          : ({ type: 'spring', stiffness: 130, damping: 18, mass: 0.7 } as const),
      }
    : { variants: cardVariants(!!reduce) };

  return (
    <motion.div
      id={id}
      data-motion-card
      className={className}
      {...revealProps}
      whileHover={
        enableHover
          ? { y: lift, transition: { type: 'spring', stiffness: 300, damping: 20 } }
          : undefined
      }
      whileTap={enableHover ? { scale: 0.985 } : undefined}
    >
      {children}
    </motion.div>
  );
}

/** Section headers, so the heading leads the cards in. */
export function MotionReveal({
  children,
  className,
  delay = 0,
}: {
  children: React.ReactNode;
  className?: string;
  delay?: number;
}) {
  const reduce = useReducedMotion();
  return (
    <motion.div
      data-motion-card
      className={className}
      initial={reduce ? { opacity: 0 } : { opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.3 }}
      transition={reduce ? { duration: 0.2 } : { duration: 0.6, ease: [0.22, 1, 0.36, 1], delay }}
    >
      {children}
    </motion.div>
  );
}

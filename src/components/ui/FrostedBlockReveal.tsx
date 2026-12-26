"use client";

import React from "react";
import { motion, useReducedMotion } from "framer-motion";

interface FrostedBlockRevealProps {
  children: React.ReactNode;
  delay?: number;
  className?: string;
}

const CURTAIN_EASE = [0.76, 0, 0.24, 1] as const;

/**
 * Sweeps a blurred frosted-glass curtain block from left to right across the text,
 * revealing the crisp typography smoothly underneath.
 */
export function FrostedBlockReveal({
  children,
  delay = 0,
  className = "",
}: FrostedBlockRevealProps) {
  const prefersReduced = useReducedMotion();

  if (prefersReduced) {
    return <span className={`inline-block ${className}`}>{children}</span>;
  }

  return (
    <span
      className={`relative inline-block max-w-full overflow-hidden rounded-xl px-1.5 py-0.5 align-bottom sm:px-2 ${className}`}
    >
      {/* Revealed Text */}
      <motion.span
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{
          duration: 0.01,
          delay: delay + 0.42,
        }}
        className="relative z-10 inline-block"
      >
        {children}
      </motion.span>

      {/* Blurred Frosted-Glass Curtain Block (Left -> Full -> Exit Right) */}
      <motion.span
        aria-hidden="true"
        initial={{ scaleX: 0, originX: 0 }}
        animate={{
          scaleX: [0, 1, 1, 0],
          originX: [0, 0, 1, 1],
        }}
        transition={{
          duration: 0.92,
          delay,
          times: [0, 0.42, 0.54, 1],
          ease: CURTAIN_EASE,
        }}
        className="frosted-reveal-block pointer-events-none absolute inset-0 z-20 rounded-xl"
      />
    </span>
  );
}


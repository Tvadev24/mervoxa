'use client';

import React, { useEffect, useRef, useState } from 'react';
import { useInView, useReducedMotion } from 'framer-motion';

interface AnimatedCounterProps {
  target: number;
  start?: number;
  prefix?: string;
  suffix?: string;
  durationMs?: number;
}

export default function AnimatedCounter({
  target,
  start = 1,
  prefix = '',
  suffix = '',
  durationMs = 1500,
}: AnimatedCounterProps) {
  const ref = useRef<HTMLSpanElement>(null);
  const inView = useInView(ref, { once: false, amount: 0.25 });
  const reduceMotion = useReducedMotion();
  const [count, setCount] = useState<number>(start);

  useEffect(() => {
    if (reduceMotion) {
      setCount(target);
      return;
    }

    if (!inView) {
      setCount(start);
      return;
    }

    let frameId = 0;
    let startTime: number | null = null;

    const step = (timestamp: number) => {
      if (startTime === null) startTime = timestamp;
      const elapsed = timestamp - startTime;
      const progress = Math.min(1, elapsed / durationMs);
      const eased = 1 - Math.pow(1 - progress, 3);
      const current = Math.round(start + (target - start) * eased);

      setCount(current);

      if (progress < 1) {
        frameId = requestAnimationFrame(step);
      } else {
        setCount(target);
      }
    };

    frameId = requestAnimationFrame(step);
    return () => cancelAnimationFrame(frameId);
  }, [inView, reduceMotion, start, target, durationMs]);

  return (
    <span ref={ref} className="tabular-nums">
      {prefix}
      {count.toLocaleString('en-IN')}
      {suffix}
    </span>
  );
}

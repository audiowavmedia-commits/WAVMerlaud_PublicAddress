/**
 * useCountUp — animates a number from 0 to `target` once the element
 * enters the viewport. Returns the current display value as a string,
 * formatted with commas.
 */

import { useState, useEffect, useRef } from 'react';

interface Options {
  target: number;
  duration?: number; // ms, default 1800
  delay?: number;    // ms before starting, default 0
  format?: (n: number) => string;
}

export function useCountUp(
  inView: boolean,
  { target, duration = 1800, delay = 0, format }: Options
): string {
  const [value, setValue] = useState(0);
  const rafRef = useRef<number | null>(null);
  const startRef = useRef<number | null>(null);
  const hasRun = useRef(false);

  useEffect(() => {
    if (!inView || hasRun.current) return;
    hasRun.current = true;

    const startTimeout = setTimeout(() => {
      function tick(now: number) {
        if (startRef.current === null) startRef.current = now;
        const elapsed = now - startRef.current;
        const progress = Math.min(elapsed / duration, 1);
        // Ease-out cubic
        const eased = 1 - Math.pow(1 - progress, 3);
        setValue(Math.round(eased * target));

        if (progress < 1) {
          rafRef.current = requestAnimationFrame(tick);
        } else {
          setValue(target);
        }
      }
      rafRef.current = requestAnimationFrame(tick);
    }, delay);

    return () => {
      clearTimeout(startTimeout);
      if (rafRef.current !== null) cancelAnimationFrame(rafRef.current);
    };
  }, [inView, target, duration, delay]);

  const defaultFormat = (n: number) => n.toLocaleString('en-US');
  return (format ?? defaultFormat)(value);
}

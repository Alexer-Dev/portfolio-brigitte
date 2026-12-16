'use client';

import { useEffect, useRef, useState } from 'react';

/**
 * Animates a numeric string (e.g. "1,200+" or "98%") from zero to its target value
 * when the element enters the viewport. Preserves any prefix, suffix, and comma formatting.
 *
 * @param target   - The final value string, e.g. "50K+", "1,200", "98%"
 * @param duration - Animation duration in milliseconds (default: 2000)
 */
export function useCounter(target: string, duration = 2000) {
  const [count, setCount] = useState('0');
  const ref = useRef<HTMLDivElement>(null);
  const hasAnimated = useRef(false);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting && !hasAnimated.current) {
            hasAnimated.current = true;
            runAnimation();
            observer.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.5 }
    );

    observer.observe(el);
    return () => observer.disconnect();
  }, [target, duration]);

  function runAnimation() {
    // Extract the numeric part from a string like "1,200+" or "98%"
    const numericMatch = target.match(/[\d,]+/);

    if (!numericMatch) {
      // No number found — just show the value as-is
      setCount(target);
      return;
    }

    const numericStr = numericMatch[0].replace(/,/g, '');
    const targetNum = parseInt(numericStr, 10);
    const matchIndex = target.indexOf(numericMatch[0]);
    const prefix = target.slice(0, matchIndex);
    const suffix = target.slice(matchIndex + numericMatch[0].length);
    const useCommas = numericMatch[0].includes(',');

    const startTime = performance.now();

    function step(currentTime: number) {
      const elapsed = currentTime - startTime;
      const rawProgress = Math.min(elapsed / duration, 1);

      // Ease-out cubic: starts fast, slows down at the end
      const eased = 1 - Math.pow(1 - rawProgress, 3);
      const current = Math.floor(eased * targetNum);
      const formatted = useCommas ? current.toLocaleString() : current.toString();

      setCount(`${prefix}${formatted}${suffix}`);

      if (rawProgress < 1) {
        requestAnimationFrame(step);
      }
    }

    requestAnimationFrame(step);
  }

  return { count, ref };
}

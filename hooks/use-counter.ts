'use client';

import { useEffect, useRef, useState } from 'react';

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
            animateCount();
          }
        });
      },
      { threshold: 0.5 }
    );

    observer.observe(el);
    return () => observer.disconnect();
  }, [target, duration]);

  const animateCount = () => {
    const numericMatch = target.match(/[\d,]+/);
    if (!numericMatch) {
      setCount(target);
      return;
    }

    const numericStr = numericMatch[0].replace(/,/g, '');
    const targetNum = parseInt(numericStr, 10);
    const prefix = target.substring(0, target.indexOf(numericMatch[0]));
    const suffix = target.substring(target.indexOf(numericMatch[0]) + numericMatch[0].length);
    const hasComma = numericMatch[0].includes(',');

    const startTime = performance.now();

    const step = (currentTime: number) => {
      const elapsed = currentTime - startTime;
      const progress = Math.min(elapsed / duration, 1);
      const eased = 1 - Math.pow(1 - progress, 3);
      const current = Math.floor(eased * targetNum);
      const formatted = hasComma ? current.toLocaleString() : current.toString();
      setCount(`${prefix}${formatted}${suffix}`);

      if (progress < 1) {
        requestAnimationFrame(step);
      }
    };

    requestAnimationFrame(step);
  };

  return { count, ref };
}

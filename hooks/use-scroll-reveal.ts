'use client';

import { useEffect, useRef } from 'react';

const REVEAL_CLASSES = [
  '.reveal',
  '.scroll-reveal',
  '.scroll-reveal-left',
  '.scroll-reveal-right',
  '.scroll-reveal-scale',
];

/**
 * Attaches an IntersectionObserver to the returned ref.
 * When a child element with a reveal class enters the viewport,
 * it receives the "revealed" class which triggers the CSS animation.
 */
export function useScrollReveal(threshold = 0.1) {
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add('revealed');
            // Stop observing once revealed — no need to keep watching
            observer.unobserve(entry.target);
          }
        });
      },
      { threshold, rootMargin: '0px 0px -50px 0px' }
    );

    // Observe child elements with reveal classes
    const selector = REVEAL_CLASSES.join(', ');
    el.querySelectorAll(selector).forEach((child) => observer.observe(child));

    // Also observe the container itself if it has a reveal class
    if (REVEAL_CLASSES.some((cls) => el.classList.contains(cls.slice(1)))) {
      observer.observe(el);
    }

    return () => observer.disconnect();
  }, [threshold]);

  return ref;
}

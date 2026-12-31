import { useLayoutEffect } from 'react';
import { MOTION } from '../config/motion.js';

/**
 * Shows each element with `data-reveal` when the page is scrolled to it for the first time. The children of
 * `data-reveal="group"` appear one after another. The styles hide them only under .has-motion, so without
 * this script everything is visible.
 */
export function useReveal() {
  useLayoutEffect(() => {
    if (!('IntersectionObserver' in window)) return undefined;
    const root = document.documentElement;
    const observer = new IntersectionObserver(
      (entries) => {
        entries
          .filter(({ isIntersecting }) => isIntersecting)
          .forEach(({ target }) => {
            target.dataset.shown = '';
            observer.unobserve(target);
          });
      },
      { rootMargin: MOTION.REVEAL_MARGIN },
    );
    document.querySelectorAll('[data-reveal]').forEach((element) => observer.observe(element));
    root.classList.add('has-motion');
    return () => {
      observer.disconnect();
      root.classList.remove('has-motion');
    };
  }, []);
}

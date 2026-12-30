import { useEffect } from 'react';

/**
 * Observes `.reveal` elements (including dynamically added items via
 * MutationObserver) and marks them visible when entering the viewport.
 */
export function useScrollReveal() {
  useEffect(() => {
    const prefersReducedMotion = window.matchMedia(
      '(prefers-reduced-motion: reduce)'
    ).matches;

    const revealAll = () => {
      document.querySelectorAll('.reveal:not(.reveal--visible)').forEach((el) => {
        el.classList.add('reveal--visible');
      });
    };

    if (prefersReducedMotion || !('IntersectionObserver' in window)) {
      revealAll();
      return undefined;
    }

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add('reveal--visible');
            observer.unobserve(entry.target);
          }
        });
      },
      {
        threshold: 0.05,
        rootMargin: '0px 0px -24px 0px',
      }
    );

    const observeElement = (el) => {
      if (el.classList.contains('reveal--visible')) return;
      const rect = el.getBoundingClientRect();
      // Immediately reveal items already in or above viewport
      if (rect.top < window.innerHeight + 60) {
        el.classList.add('reveal--visible');
      } else {
        observer.observe(el);
      }
    };

    document.querySelectorAll('.reveal').forEach(observeElement);

    // Watch for dynamically added cards/rows (e.g. new skills, projects, certs)
    const mutationObserver = new MutationObserver((mutations) => {
      mutations.forEach((mutation) => {
        mutation.addedNodes.forEach((node) => {
          if (!(node instanceof Element)) return;
          if (node.classList.contains('reveal')) {
            observeElement(node);
          }
          node.querySelectorAll?.('.reveal').forEach(observeElement);
        });
      });
    });

    mutationObserver.observe(document.body, {
      childList: true,
      subtree: true,
    });

    return () => {
      observer.disconnect();
      mutationObserver.disconnect();
    };
  }, []);
}

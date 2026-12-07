import { useEffect, useRef } from 'react';

/**
 * useReveal — attaches IntersectionObserver to a ref.
 * When element enters viewport, adds 'visible' class → triggers CSS reveal animation.
 * @param {object} options  - threshold, rootMargin
 * @returns ref to attach to the element
 */
export function useReveal(options = {}) {
  const ref = useRef(null);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          el.classList.add('visible');
          observer.unobserve(el); // fire once
        }
      },
      { threshold: 0.12, rootMargin: '0px 0px -40px 0px', ...options }
    );

    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  return ref;
}

/**
 * useRevealGroup — reveals multiple children with stagger.
 * @returns ref to attach to parent container
 */
export function useRevealGroup(options = {}) {
  const ref = useRef(null);

  useEffect(() => {
    const container = ref.current;
    if (!container) return;

    const children = Array.from(container.querySelectorAll('.reveal-item'));

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          children.forEach((child, i) => {
            setTimeout(() => child.classList.add('visible'), i * 80);
          });
          observer.unobserve(container);
        }
      },
      { threshold: 0.08, rootMargin: '0px 0px -30px 0px', ...options }
    );

    observer.observe(container);
    return () => observer.disconnect();
  }, []);

  return ref;
}

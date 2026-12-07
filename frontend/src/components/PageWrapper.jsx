import React, { useEffect, useRef } from 'react';

/**
 * PageWrapper — wraps every page with:
 * 1. page-enter slide-up animation on mount
 * 2. IntersectionObserver auto-reveal for all .reveal children
 */
export default function PageWrapper({ children, className = '' }) {
  const ref = useRef(null);

  useEffect(() => {
    const container = ref.current;
    if (!container) return;

    // Auto-reveal all .reveal elements inside this page
    const reveals = container.querySelectorAll('.reveal');
    if (!reveals.length) return;

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add('visible');
            observer.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.10, rootMargin: '0px 0px -30px 0px' }
    );

    reveals.forEach((el) => observer.observe(el));
    return () => observer.disconnect();
  }, []);

  return (
    <div ref={ref} className={`page-enter ${className}`}>
      {children}
    </div>
  );
}

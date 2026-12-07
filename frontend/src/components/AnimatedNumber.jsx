import React, { useEffect, useRef, useState } from 'react';

/**
 * AnimatedNumber — counts up from 0 to target value on mount.
 * @param {number} value    - target number
 * @param {number} duration - ms
 * @param {string} suffix   - e.g. '%', 'x', '+'
 * @param {string} prefix   - e.g. '#', '$'
 */
export default function AnimatedNumber({ value, duration = 1200, suffix = '', prefix = '', className = '' }) {
  const [display, setDisplay] = useState(0);
  const rafRef = useRef(null);
  const startRef = useRef(null);

  useEffect(() => {
    if (typeof value !== 'number') return;

    const start = () => {
      startRef.current = performance.now();

      const step = (now) => {
        const elapsed = now - startRef.current;
        const progress = Math.min(elapsed / duration, 1);
        // Ease out cubic
        const eased = 1 - Math.pow(1 - progress, 3);
        setDisplay(Math.round(eased * value));
        if (progress < 1) {
          rafRef.current = requestAnimationFrame(step);
        }
      };

      rafRef.current = requestAnimationFrame(step);
    };

    // Small delay so element is in view
    const timer = setTimeout(start, 100);
    return () => {
      clearTimeout(timer);
      if (rafRef.current) cancelAnimationFrame(rafRef.current);
    };
  }, [value, duration]);

  return (
    <span className={className}>
      {prefix}{display}{suffix}
    </span>
  );
}

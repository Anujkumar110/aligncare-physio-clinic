import { useEffect, useRef, useState } from 'react';

export default function CountUp({ value, duration = 1200 }) {
  const ref = useRef(null);
  const [display, setDisplay] = useState(value);
  const hasAnimated = useRef(false);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;

    // Extract prefix/number/suffix from strings like "8,500+", "12+", "98%", "14"
    const match = String(value).match(/^([^\d]*)([\d,]+)(.*)$/);
    if (!match) return;

    const [, prefix, numStr, suffix] = match;
    const target = Number(numStr.replace(/,/g, ''));
    const useCommas = numStr.includes(',');

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (!entry.isIntersecting || hasAnimated.current) return;
        hasAnimated.current = true;

        const startTime = performance.now();
        const step = (now) => {
          const elapsed = now - startTime;
          const t = Math.min(elapsed / duration, 1);
          // Ease-out cubic for natural deceleration
          const eased = 1 - Math.pow(1 - t, 3);
          const current = Math.round(eased * target);
          const formatted = useCommas ? current.toLocaleString('en-US') : String(current);
          setDisplay(`${prefix}${formatted}${suffix}`);

          if (t < 1) {
            requestAnimationFrame(step);
          }
        };

        requestAnimationFrame(step);
        observer.unobserve(el);
      },
      { threshold: 0.35 }
    );

    observer.observe(el);
    return () => observer.disconnect();
  }, [value, duration]);

  return <strong ref={ref}>{display}</strong>;
}

'use client';

import React, { useEffect, useRef, useState } from 'react';

interface AnimatedStatCounterProps {
  target: number;
  suffix?: string;
  duration?: number;
}

export function AnimatedStatCounter({
  target,
  suffix = '+',
  duration = 1800,
}: AnimatedStatCounterProps) {
  const [count, setCount] = useState(0);
  const [hasStarted, setHasStarted] = useState(false);
  const ref = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;

    const observer = new IntersectionObserver(
      (entries) => {
        if (entries[0]?.isIntersecting) {
          setHasStarted(true);
          observer.disconnect();
        }
      },
      { threshold: 0.25 }
    );

    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    if (!hasStarted) return;

    let startTime: number | null = null;
    let animationFrameId: number;

    const step = (timestamp: number) => {
      if (!startTime) startTime = timestamp;
      const elapsed = timestamp - startTime;
      const progress = Math.min(elapsed / duration, 1);
      // Ease-out cubic for smooth deceleration at the end
      const eased = 1 - Math.pow(1 - progress, 3);
      setCount(Math.round(eased * target));

      if (progress < 1) {
        animationFrameId = window.requestAnimationFrame(step);
      } else {
        setCount(target);
      }
    };

    animationFrameId = window.requestAnimationFrame(step);
    return () => window.cancelAnimationFrame(animationFrameId);
  }, [hasStarted, target, duration]);

  return (
    <div
      ref={ref}
      className="text-4xl sm:text-5xl font-black tracking-tight text-[#0A0A0C] mb-2 tabular-nums"
    >
      {count.toLocaleString()}
      <span className="text-[#E50914]">{suffix}</span>
    </div>
  );
}

import React, { useState, useEffect, useRef } from 'react';

interface CountUpNumberProps {
  value: string;
  duration?: number;
}

export const CountUpNumber: React.FC<CountUpNumberProps> = ({ value, duration = 2000 }) => {
  const [displayValue, setDisplayValue] = useState('0');
  const domRef = useRef<HTMLSpanElement>(null);
  const hasAnimated = useRef(false);

  useEffect(() => {
    const node = domRef.current;
    if (!node) return;

    const observer = new IntersectionObserver(
      (entries) => {
        if (entries[0].isIntersecting && !hasAnimated.current) {
          hasAnimated.current = true;
          startAnimation();
        }
      },
      { threshold: 0.2 }
    );

    observer.observe(node);

    return () => {
      observer.disconnect();
    };
  }, [value, duration]);

  const startAnimation = () => {
    // Matches optional prefix, numbers with optional commas, and optional suffix
    const match = value.match(/^([^\d]*)([\d,]+)(.*)$/);
    if (!match) {
      setDisplayValue(value);
      return;
    }

    const prefix = match[1] || '';
    const numStr = match[2];
    const suffix = match[3] || '';
    const hasCommas = numStr.includes(',');
    const targetNumeric = parseInt(numStr.replace(/,/g, ''), 10);

    if (isNaN(targetNumeric)) {
      setDisplayValue(value);
      return;
    }

    const startTime = performance.now();

    const updateCounter = (currentTime: number) => {
      const elapsedTime = currentTime - startTime;
      const progress = Math.min(elapsedTime / duration, 1);

      // Smooth easeOutCubic curve for realistic counter slowdown near completion
      const easeProgress = 1 - Math.pow(1 - progress, 3);
      const currentNumeric = Math.floor(easeProgress * targetNumeric);

      const formattedNumber = hasCommas
        ? currentNumeric.toLocaleString('en-US')
        : currentNumeric.toString();

      setDisplayValue(`${prefix}${formattedNumber}${suffix}`);

      if (progress < 1) {
        requestAnimationFrame(updateCounter);
      } else {
        setDisplayValue(value);
      }
    };

    requestAnimationFrame(updateCounter);
  };

  return <span ref={domRef} className="count-up-number">{displayValue}</span>;
};

export default CountUpNumber;

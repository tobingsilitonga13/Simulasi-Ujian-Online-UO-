import React, { useEffect, useRef } from 'react';
import { annotate } from 'rough-notation';

type AnnotationType =
  | 'underline'
  | 'box'
  | 'circle'
  | 'highlight'
  | 'strike-through'
  | 'crossed-off'
  | 'bracket';

interface RoughHighlightProps {
  children: React.ReactNode;
  type?: AnnotationType;
  color?: string;
  strokeWidth?: number;
  padding?: number | [number, number];
  animationDuration?: number;
  iterations?: number;
  multiline?: boolean;
  delay?: number;
  className?: string;
}

export const RoughHighlight: React.FC<RoughHighlightProps> = ({
  children,
  type = 'underline',
  color = '#F5B700',
  strokeWidth = 2.5,
  padding = 3,
  animationDuration = 700,
  iterations = 2,
  multiline = true,
  delay = 150,
  className = '',
}) => {
  const targetRef = useRef<HTMLSpanElement>(null);

  useEffect(() => {
    const element = targetRef.current;
    if (!element) return;

    const prefersReducedMotion =
      typeof window !== 'undefined' &&
      window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    const annotation = annotate(element, {
      type,
      color,
      strokeWidth,
      padding,
      multiline,
      iterations,
      animate: !prefersReducedMotion,
      animationDuration: prefersReducedMotion ? 0 : animationDuration,
    });

    let timerId = 0;
    const showAnnotation = () => {
      if (timerId) window.clearTimeout(timerId);
      timerId = window.setTimeout(() => {
        annotation.show();
      }, prefersReducedMotion ? 0 : delay);
    };

    if (typeof IntersectionObserver !== 'undefined') {
      const observer = new IntersectionObserver(
        (entries) => {
          if (entries.some((entry) => entry.isIntersecting)) {
            showAnnotation();
            observer.disconnect();
          }
        },
        { threshold: 0.2 }
      );
      observer.observe(element);
      return () => {
        if (timerId) window.clearTimeout(timerId);
        observer.disconnect();
        annotation.remove();
      };
    }

    showAnnotation();
    return () => {
      if (timerId) window.clearTimeout(timerId);
      annotation.remove();
    };
  }, [type, color, strokeWidth, padding, animationDuration, iterations, multiline, delay]);

  return (
    <span className={`relative inline-block ${className}`}>
      <span ref={targetRef} className="inline-block">
        {children}
      </span>
    </span>
  );
};

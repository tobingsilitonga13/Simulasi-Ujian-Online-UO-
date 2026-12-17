import React from 'react';
import { Lottie } from 'lottie-react';

interface LottieIllustrationProps {
  animationData: object;
  className?: string;
  loop?: boolean;
}

export const LottieIllustration: React.FC<LottieIllustrationProps> = ({
  animationData,
  className = 'w-12 h-12',
  loop = true,
}) => {
  const prefersReducedMotion =
    typeof window !== 'undefined' &&
    window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  return (
    <div aria-hidden="true" className={`pointer-events-none select-none shrink-0 ${className}`}>
      <Lottie
        src={animationData}
        loop={loop && !prefersReducedMotion}
        autoplay={!prefersReducedMotion}
        className="w-full h-full"
      />
    </div>
  );
};

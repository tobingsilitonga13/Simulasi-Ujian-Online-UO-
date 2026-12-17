import React from 'react';
import { ArrowRight } from 'lucide-react';

export type MorphingGlassVariant = 'blue-gold' | 'gold-blue' | 'emerald-gold';

interface MorphingGlassButtonBaseProps {
  label: string;
  variant?: MorphingGlassVariant;
  compact?: boolean;
  leadingIcon?: React.ReactNode;
  className?: string;
  testId?: string;
}

interface MorphingGlassButtonAsButton extends MorphingGlassButtonBaseProps {
  as?: 'button';
  onClick?: () => void;
  disabled?: boolean;
  type?: 'button' | 'submit' | 'reset';
  ariaLabel?: string;
}

interface MorphingGlassButtonAsAnchor extends MorphingGlassButtonBaseProps {
  as: 'a';
  href: string;
  target?: string;
  rel?: string;
  download?: string;
  ariaLabel?: string;
}

interface MorphingGlassButtonAsDisplay extends MorphingGlassButtonBaseProps {
  as: 'div';
}

export type MorphingGlassButtonProps =
  | MorphingGlassButtonAsButton
  | MorphingGlassButtonAsAnchor
  | MorphingGlassButtonAsDisplay;

export const MorphingGlassButton: React.FC<MorphingGlassButtonProps> = (props) => {
  const {
    label,
    variant = 'blue-gold',
    compact = false,
    leadingIcon,
    className = '',
    testId,
  } = props;

  const variantClass =
    variant === 'gold-blue'
      ? 'morph-glass-btn--gold-blue'
      : variant === 'emerald-gold'
        ? 'morph-glass-btn--emerald-gold'
        : 'morph-glass-btn--blue-gold';

  const padClass = compact
    ? 'py-1.5 px-2.5 sm:px-3 text-xs'
    : 'py-2 px-3 sm:px-4 text-xs sm:text-sm';

  const orbSizeClass = compact ? 'w-7 h-7' : 'w-8 h-8';
  const arrowSizeClass = compact ? 'w-3.5 h-3.5' : 'w-4 h-4';

  const innerContent = (
    <>
      <span aria-hidden="true" className="morph-glass-btn-sweep" />
      <span className="morph-glass-label relative z-10 flex items-center gap-2 min-w-0 pl-1.5 font-extrabold tracking-wide whitespace-nowrap">
        {leadingIcon && <span className="shrink-0">{leadingIcon}</span>}
        <span className="truncate">{label}</span>
      </span>

      <span className="relative z-10 flex items-center gap-1.5 shrink-0">
        <span
          aria-hidden="true"
          className="morph-arrow-stem hidden sm:inline-block w-4 h-[2px] rounded-full bg-[#FEF08A]"
        />
        <span
          aria-hidden="true"
          className={`morph-glass-orb ${orbSizeClass} rounded-full text-[#00225B]`}
        >
          <ArrowRight className={`morph-arrow-out ${arrowSizeClass} stroke-[2.5]`} />
          <ArrowRight className={`morph-arrow-in ${arrowSizeClass} stroke-[2.5]`} />
        </span>
      </span>
    </>
  );

  const sharedClass = `morph-glass-btn ${variantClass} w-full ${padClass} rounded-full flex items-center justify-between gap-2.5 text-white ${className}`;

  if (props.as === 'div') {
    return (
      <div data-testid={testId} className={sharedClass}>
        {innerContent}
      </div>
    );
  }

  if (props.as === 'a') {
    return (
      <a
        href={props.href}
        target={props.target}
        rel={props.rel}
        download={props.download}
        aria-label={props.ariaLabel}
        data-testid={testId}
        className={`group ${sharedClass} cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#003B8E]`}
      >
        {innerContent}
      </a>
    );
  }

  return (
    <button
      type={props.type ?? 'button'}
      onClick={props.onClick}
      disabled={props.disabled}
      aria-label={props.ariaLabel}
      data-testid={testId}
      className={`group ${sharedClass} cursor-pointer disabled:opacity-50 disabled:cursor-not-allowed focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#003B8E]`}
    >
      {innerContent}
    </button>
  );
};

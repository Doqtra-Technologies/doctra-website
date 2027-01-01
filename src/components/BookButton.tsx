'use client';

import { loadCalendly, openCalendlyPopup } from '@/utils/calendly';
import { Icon, buttonBase, buttonClass } from './ui';

interface BookButtonProps {
  children: string;
  tone?: keyof typeof buttonClass;
  icon?: boolean;
  className?: string;
}

/* Start loading on hover or focus so the popup opens without a wait. A failure is handled on click. */
const warmUp = () => { loadCalendly().catch(() => {}); };

export function BookButton({ children, tone = 'fern', icon = false, className = '' }: BookButtonProps) {
  return (
    <button type="button" onPointerEnter={warmUp} onFocus={warmUp} onClick={openCalendlyPopup} className={`${buttonBase} ${buttonClass[tone]} ${className}`}>
      {icon && <Icon name="calendar" className="size-[1.1rem]" />}
      {children}
    </button>
  );
}

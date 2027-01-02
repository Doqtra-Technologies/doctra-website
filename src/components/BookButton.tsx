'use client';

import { loadCalendly, openCalendlyPopup } from '@/utils/calendly';
import { buttonBase, buttonClass } from './ui';

interface BookButtonProps {
  children: string;
  tone?: keyof typeof buttonClass;
  className?: string;
}

/* Start loading on hover or focus so the popup opens without a wait. A failure is handled on click. */
const warmUp = () => { loadCalendly().catch(() => {}); };

export function BookButton({ children, tone = 'fern', className = '' }: BookButtonProps) {
  return (
    <button type="button" onPointerEnter={warmUp} onFocus={warmUp} onClick={openCalendlyPopup} className={`${buttonBase} ${buttonClass[tone]} ${className}`}>
      {children}
    </button>
  );
}

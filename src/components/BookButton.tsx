'use client';

import { openCalendlyPopup } from '@/utils/calendly';
import { Icon, buttonBase, buttonClass } from './ui';

interface BookButtonProps {
  children: string;
  tone?: keyof typeof buttonClass;
  icon?: boolean;
  className?: string;
}

export function BookButton({ children, tone = 'sky', icon = false, className = '' }: BookButtonProps) {
  return (
    <button type="button" onClick={openCalendlyPopup} className={`${buttonBase} ${buttonClass[tone]} ${className}`}>
      {icon && <Icon name="calendar" className="size-[1.1rem]" />}
      {children}
    </button>
  );
}

import { HTMLAttributes } from 'react';
import { cn } from '@/utils/cn';

type Props = HTMLAttributes<HTMLSpanElement> & {
  variant?: 'default' | 'success' | 'warning' | 'danger' | 'secondary';
};

export function Badge({ className, variant = 'default', ...props }: Props) {
  const styles = {
    default: 'bg-gray-100 text-ccbBlack',
    success: 'bg-emerald-100 text-emerald-700',
    warning: 'bg-amber-100 text-amber-700',
    danger: 'bg-red-100 text-red-700',
    secondary: 'bg-brand/10 text-brand',
  } as const;
  return (
    <span className={cn('inline-flex items-center rounded-full px-2.5 py-0.5 text-xs font-medium', styles[variant], className)} {...props} />
  );
}



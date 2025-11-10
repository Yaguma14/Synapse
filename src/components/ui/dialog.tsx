"use client";
import { ReactNode, useEffect } from 'react';
import { createPortal } from 'react-dom';
import { cn } from '@/utils/cn';

type Props = {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  title?: string;
  children: ReactNode;
  footer?: ReactNode;
};

export function Dialog({ open, onOpenChange, title, children, footer }: Props) {
  useEffect(() => {
    if (open) document.body.style.overflow = 'hidden';
    return () => { document.body.style.overflow = ''; };
  }, [open]);

  if (!open) return null;
  return createPortal(
    <div className="fixed inset-0 z-50">
      <div className="absolute inset-0 bg-black/40" onClick={() => onOpenChange(false)} />
      <div className="absolute inset-0 grid place-items-center p-4 overflow-y-auto">
        <div className={cn('w-full max-w-lg rounded-2xl border border-gray-200 bg-white shadow-xl my-8')}
          role="dialog" aria-modal="true">
          {title && (
            <div className="border-b border-gray-200 px-5 py-4 text-lg font-semibold text-ccbBlack">{title}</div>
          )}
          <div className="px-5 py-4">{children}</div>
          {footer && (
            <div className="border-t border-gray-200 px-5 py-4 flex justify-end gap-3">{footer}</div>
          )}
        </div>
      </div>
    </div>,
    document.body
  );
}



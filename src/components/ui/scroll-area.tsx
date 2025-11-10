import { HTMLAttributes } from 'react';
import { cn } from '@/utils/cn';

type Props = HTMLAttributes<HTMLDivElement> & { viewportClassName?: string };

export function ScrollArea({ className, viewportClassName, children, ...props }: Props) {
  return (
    <div className={cn('relative overflow-hidden', className)} {...props}>
      <div className={cn('h-full w-full overflow-y-auto pr-2', viewportClassName)}>
        {children}
      </div>
    </div>
  );
}




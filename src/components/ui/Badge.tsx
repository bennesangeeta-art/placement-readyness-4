import { cn } from '../../lib/utils';
import { type HTMLAttributes, forwardRef } from 'react';

export type BadgeVariant = 'default' | 'secondary' | 'not-started' | 'in-progress' | 'shipped' | 'success' | 'warning';

export interface BadgeProps extends HTMLAttributes<HTMLSpanElement> {
  variant?: BadgeVariant;
}

const Badge = forwardRef<HTMLSpanElement, BadgeProps>(
  ({ className, variant = 'default', ...props }, ref) => {
    return (
      <span
        ref={ref}
        className={cn(
          // Base styles
          'inline-flex items-center justify-center px-2.5 py-0.5 text-xs font-medium rounded-full',
          'transition-all duration-150 ease-in-out',
          
          // Variant styles - muted styling
          variant === 'default' && [
            'bg-foreground/10 text-foreground',
          ],
          variant === 'secondary' && [
            'bg-primary-100 text-primary',
          ],
          variant === 'not-started' && [
            'bg-foreground/10 text-foreground/70',
          ],
          variant === 'in-progress' && [
            'bg-warning/15 text-warning',
          ],
          variant === 'shipped' && [
            'bg-success/15 text-success',
          ],
          variant === 'success' && [
            'bg-success/15 text-success',
          ],
          variant === 'warning' && [
            'bg-warning/15 text-warning',
          ],
          
          className
        )}
        {...props}
      />
    );
  }
);

Badge.displayName = 'Badge';

export { Badge };

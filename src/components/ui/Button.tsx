import { cn } from '@/lib/utils';
import { ButtonHTMLAttributes, forwardRef } from 'react';

export interface ButtonProps extends ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: 'primary' | 'secondary' | 'outline' | 'ghost';
  size?: 'sm' | 'md' | 'lg';
}

export const Button = forwardRef<HTMLButtonElement, ButtonProps>(
  ({ className, variant = 'primary', size = 'md', ...props }, ref) => {
    return (
      <button
        ref={ref}
        className={cn(
          // Base
          'inline-flex items-center justify-center gap-2 font-semibold rounded-[10px] transition-all duration-200 cursor-pointer',
          'active:scale-[0.97] focus-ring disabled:opacity-50 disabled:pointer-events-none',
          // Sizes
          size === 'sm' && 'h-8 px-3 text-xs',
          size === 'md' && 'h-10 px-5 text-sm',
          size === 'lg' && 'h-12 px-7 text-base',
          // Variants
          variant === 'primary' && [
            'bg-[var(--accent-primary)] text-white',
            'hover:bg-[#6b5ae0] shadow-[var(--shadow-button)]',
            'hover:scale-[1.02]',
          ],
          variant === 'secondary' && [
            'bg-[rgba(255,255,255,0.06)] text-[var(--text-primary)] border border-[var(--border-default)]',
            'hover:bg-[rgba(255,255,255,0.10)] hover:border-[var(--border-strong)]',
          ],
          variant === 'outline' && [
            'bg-transparent text-[var(--text-secondary)] border border-[var(--border-default)]',
            'hover:text-[var(--text-primary)] hover:border-[var(--border-strong)] hover:bg-[rgba(255,255,255,0.04)]',
          ],
          variant === 'ghost' && [
            'bg-transparent text-[var(--text-secondary)]',
            'hover:bg-[rgba(255,255,255,0.06)] hover:text-[var(--text-primary)]',
          ],
          className,
        )}
        {...props}
      />
    );
  }
);

Button.displayName = 'Button';

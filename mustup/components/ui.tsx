import React from 'react';
import { cn } from '../lib/utils';
import { Loader2 } from 'lucide-react';

// --- Button ---
interface ButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: 'primary' | 'secondary' | 'outline' | 'ghost' | 'premium';
  size?: 'sm' | 'md' | 'lg';
  isLoading?: boolean;
}

export const Button = React.forwardRef<HTMLButtonElement, ButtonProps>(
  ({ className, variant = 'primary', size = 'md', isLoading, children, ...props }, ref) => {
    const variants = {
      primary: 'bg-orange-600 hover:bg-orange-500 text-white shadow-[0_0_20px_rgba(234,88,12,0.3)] border-transparent',
      secondary: 'bg-zinc-800 hover:bg-zinc-700 text-white border-zinc-700',
      outline: 'bg-transparent border border-zinc-700 text-zinc-300 hover:border-zinc-500 hover:text-white',
      ghost: 'bg-transparent hover:bg-zinc-800/50 text-zinc-400 hover:text-white',
      premium: 'bg-gradient-to-r from-amber-500 to-orange-600 hover:from-amber-400 hover:to-orange-500 text-black font-bold shadow-lg shadow-orange-500/20',
    };

    const sizes = {
      sm: 'h-8 px-3 text-xs',
      md: 'h-10 px-4 text-sm',
      lg: 'h-12 px-8 text-base',
    };

    return (
      <button
        ref={ref}
        disabled={isLoading || props.disabled}
        className={cn(
          'inline-flex items-center justify-center rounded-none font-medium transition-all duration-200 focus:outline-none focus:ring-1 focus:ring-orange-500/50 disabled:opacity-50 disabled:cursor-not-allowed uppercase tracking-wide',
          variants[variant],
          sizes[size],
          className
        )}
        {...props}
      >
        {isLoading && <Loader2 className="mr-2 h-4 w-4 animate-spin" />}
        {children}
      </button>
    );
  }
);
Button.displayName = 'Button';

// --- Badge ---
export const Badge = ({ children, className, variant = 'default' }: { children: React.ReactNode, className?: string, variant?: 'default' | 'success' | 'hot' }) => {
  const styles = {
    default: 'bg-zinc-800 text-zinc-300 border-zinc-700',
    success: 'bg-emerald-950/50 text-emerald-400 border-emerald-900',
    hot: 'bg-orange-500/10 text-orange-400 border-orange-500/30',
  };

  return (
    <span className={cn('inline-flex items-center px-2 py-1 rounded-sm text-[10px] uppercase font-bold tracking-wider border', styles[variant], className)}>
      {children}
    </span>
  );
};

// --- Skeleton ---
export const Skeleton = ({ className }: { className?: string }) => (
  <div className={cn("animate-pulse rounded-sm bg-zinc-800", className)} />
);

// --- Card ---
export const Card = ({ children, className }: { children: React.ReactNode, className?: string }) => (
  <div className={cn(
    "bg-zinc-900 border border-zinc-800 rounded-sm overflow-hidden transition-all hover:border-zinc-600",
    className
  )}>
    {children}
  </div>
);

// --- Input ---
export const Input = React.forwardRef<HTMLInputElement, React.InputHTMLAttributes<HTMLInputElement>>(
  ({ className, ...props }, ref) => {
    return (
      <input
        ref={ref}
        className={cn(
          "flex h-11 w-full rounded-sm border border-zinc-700 bg-zinc-950 px-3 py-2 text-sm text-white placeholder:text-zinc-600 focus:outline-none focus:border-orange-500 transition-colors disabled:cursor-not-allowed disabled:opacity-50",
          className
        )}
        {...props}
      />
    )
  }
)
Input.displayName = "Input";
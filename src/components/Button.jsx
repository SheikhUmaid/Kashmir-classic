import { cn } from '../utils/helpers';

const variants = {
  primary:
    'bg-primary-700 text-light-50 hover:bg-primary-800 shadow-soft hover:shadow-premium active:scale-[0.98]',
  secondary:
    'bg-transparent text-primary-700 border border-primary-700/30 hover:bg-primary-50 hover:border-primary-700/50',
  accent:
    'bg-accent-500 text-dark-900 hover:bg-accent-600 shadow-soft hover:shadow-premium active:scale-[0.98]',
  ghost:
    'bg-transparent text-primary-700 hover:bg-primary-100/50',
  outline:
    'bg-transparent text-light-50 border border-light-50/30 hover:bg-light-50/10 hover:border-light-50/50',
};

const sizes = {
  sm: 'px-5 py-2 text-body-sm',
  md: 'px-7 py-3 text-body-md',
  lg: 'px-9 py-4 text-body-lg',
  xl: 'px-12 py-5 text-body-lg',
};

export default function Button({
  children,
  variant = 'primary',
  size = 'md',
  className = '',
  disabled = false,
  loading = false,
  onClick,
  type = 'button',
  ...props
}) {
  return (
    <button
      type={type}
      onClick={onClick}
      disabled={disabled || loading}
      className={cn(
        'inline-flex items-center justify-center gap-2 font-sans font-medium tracking-wide',
        'rounded-soft transition-all duration-300 ease-out',
        'focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent-500',
        'disabled:opacity-50 disabled:cursor-not-allowed disabled:transform-none',
        variants[variant],
        sizes[size],
        className
      )}
      {...props}
    >
      {loading ? (
        <>
          <svg className="animate-spin-slow h-5 w-5" viewBox="0 0 24 24" fill="none">
            <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" />
            <path
              className="opacity-75"
              fill="currentColor"
              d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4z"
            />
          </svg>
          <span>Processing...</span>
        </>
      ) : (
        children
      )}
    </button>
  );
}

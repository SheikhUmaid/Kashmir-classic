import { cn } from '../utils/helpers';

const badgeVariants = {
  premium: 'bg-accent-500/15 text-accent-700 border-accent-500/20',
  'best-seller': 'bg-primary-100 text-primary-700 border-primary-200',
  'artisan-pick': 'bg-warm-100 text-warm-800 border-warm-200',
  masterpiece: 'bg-accent-100 text-accent-800 border-accent-200',
  default: 'bg-fur-100 text-fur-800 border-fur-200',
};

export default function Badge({ children, variant = 'default', className = '' }) {
  const variantKey = variant.toLowerCase().replace(/\s+/g, '-');
  return (
    <span
      className={cn(
        'inline-block px-3 py-1 text-caption uppercase tracking-wider font-medium',
        'rounded-full border',
        badgeVariants[variantKey] || badgeVariants.default,
        className
      )}
    >
      {children}
    </span>
  );
}

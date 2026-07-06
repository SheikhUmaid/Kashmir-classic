import { cn } from '../utils/helpers';

export default function SectionContainer({
  children,
  className = '',
  id,
  dark = false,
  accent = false,
  spacing = 'section',
}) {
  const spacingClasses = {
    section: 'py-section',
    'section-lg': 'py-section-lg',
    'section-xl': 'py-section-xl',
  };

  return (
    <section
      id={id}
      className={cn(
        'relative',
        spacingClasses[spacing] || spacingClasses.section,
        dark && 'bg-dark-900 text-light-50',
        accent && 'bg-accent-50',
        !dark && !accent && 'bg-light-50',
        className
      )}
    >
      {children}
    </section>
  );
}

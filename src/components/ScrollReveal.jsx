import { cn } from '../utils/helpers';
import useScrollReveal from '../hooks/useScrollReveal';

const animations = {
  up: 'translate-y-8',
  left: '-translate-x-8',
  right: 'translate-x-8',
  scale: 'scale-95',
  none: '',
};

export default function ScrollReveal({
  children,
  className = '',
  animation = 'up',
  delay = 0,
  duration = 700,
  once = true,
  threshold = 0.1,
}) {
  const [ref, isVisible] = useScrollReveal({ once, threshold });

  return (
    <div
      ref={ref}
      className={cn(
        'transition-all ease-out will-change-transform',
        isVisible
          ? 'opacity-100 translate-y-0 translate-x-0 scale-100'
          : `opacity-0 ${animations[animation] || animations.up}`,
        className
      )}
      style={{
        transitionDuration: `${duration}ms`,
        transitionDelay: `${delay}ms`,
      }}
    >
      {children}
    </div>
  );
}

import { useState, useEffect } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { cn } from '../utils/helpers';
import Button from './Button';
import Logo from './Logo';

const navItems = [
  { label: 'Home', href: '/' },
  { label: 'Collection', href: '/collection' },
  { label: 'Bluetooth Edition', href: '/bluetooth' },
  { label: 'Craftsmanship', href: '/craftsmanship' },
  { label: 'Waitlist', href: '/waitlist' },
];

export default function Navbar() {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileOpen, setIsMobileOpen] = useState(false);
  const location = useLocation();

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 50);
    };
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  useEffect(() => {
    setIsMobileOpen(false);
  }, [location]);

  // Prevent body scroll when mobile menu is open
  useEffect(() => {
    if (isMobileOpen) {
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = '';
    }
    return () => {
      document.body.style.overflow = '';
    };
  }, [isMobileOpen]);

  const isActive = (href) => {
    if (href === '/') return location.pathname === '/';
    return location.pathname.startsWith(href);
  };

  return (
    <header
      className={cn(
        'fixed top-0 left-0 right-0 z-40 transition-all duration-500 ease-out',
        isScrolled
          ? 'bg-light-50/90 backdrop-blur-lg shadow-soft'
          : 'bg-transparent'
      )}
    >
      <nav className="max-w-7xl mx-auto px-6 lg:px-8">
        <div className="flex items-center justify-between h-20 lg:h-24">
          {/* Logo */}
          <Link
            to="/"
            className="flex items-center gap-3 group"
          >
            <div className="h-12 w-12 md:h-14 md:w-14 transition-transform duration-300 group-hover:scale-105">
              <Logo dark={!isScrolled} />
            </div>
            <div className="hidden sm:block">
              <span className={cn(
                'font-serif text-heading-sm block leading-tight transition-colors duration-500',
                isScrolled ? 'text-primary-800' : 'text-light-50'
              )}>
                KASHFUR
              </span>
              <span className={cn(
                'text-caption tracking-widest uppercase transition-colors duration-500',
                isScrolled ? 'text-fur-500' : 'text-fur-300'
              )}>
                Winter Caps
              </span>
            </div>
          </Link>

          {/* Desktop Navigation */}
          <div className="hidden lg:flex items-center gap-1">
            {navItems.map((item) => (
              <Link
                key={item.href}
                to={item.href}
                className={cn(
                  'relative px-4 py-2 text-body-sm font-medium tracking-wide transition-colors duration-200 rounded-soft',
                  isActive(item.href)
                    ? isScrolled
                      ? 'text-primary-700'
                      : 'text-accent-400'
                    : isScrolled
                      ? 'text-fur-600 hover:text-primary-600'
                      : 'text-fur-300 hover:text-light-50'
                )}
              >
                {item.label}
                {isActive(item.href) && (
                  <span className={cn(
                    'absolute bottom-0 left-4 right-0.5 h-0.5 rounded-full transition-colors duration-200',
                    isScrolled ? 'bg-accent-500' : 'bg-accent-400'
                  )} />
                )}
              </Link>
            ))}
          </div>

          {/* Desktop CTA */}
          <div className="hidden lg:block">
            <Link to="/waitlist">
              <Button variant="primary" size="sm">
                Join Waitlist
              </Button>
            </Link>
          </div>

          {/* Mobile Hamburger */}
          <button
            onClick={() => setIsMobileOpen(!isMobileOpen)}
            className="lg:hidden relative w-10 h-10 flex items-center justify-center rounded-soft hover:bg-primary-50 transition-colors duration-200"
            aria-label={isMobileOpen ? 'Close menu' : 'Open menu'}
          >
            <div className="w-6 flex flex-col gap-1.5">
              <span
                className={cn(
                  'block h-0.5 rounded-full transition-all duration-300',
                  isScrolled ? 'bg-primary-700' : 'bg-light-50',
                  isMobileOpen && 'rotate-45 translate-y-2',
                  isMobileOpen && isScrolled && 'rotate-45 translate-y-2'
                )}
              />
              <span
                className={cn(
                  'block h-0.5 rounded-full transition-all duration-300',
                  isScrolled ? 'bg-primary-700' : 'bg-light-50',
                  isMobileOpen && 'opacity-0'
                )}
              />
              <span
                className={cn(
                  'block h-0.5 rounded-full transition-all duration-300',
                  isScrolled ? 'bg-primary-700' : 'bg-light-50',
                  isMobileOpen && '-rotate-45 -translate-y-2',
                  isMobileOpen && isScrolled && '-rotate-45 -translate-y-2'
                )}
              />
            </div>
          </button>
        </div>
      </nav>

      {/* Mobile Menu */}
      <div
        className={cn(
          'lg:hidden fixed inset-x-0 top-20 bottom-0 bg-light-50 z-30',
          'transition-all duration-400 ease-in-out overflow-y-auto',
          isMobileOpen ? 'opacity-100 translate-y-0' : 'opacity-0 -translate-y-4 pointer-events-none'
        )}
      >
        <div className="flex flex-col p-6 gap-2">
          {navItems.map((item) => (
            <Link
              key={item.href}
              to={item.href}
              className={cn(
                'py-4 px-4 text-body-lg font-medium rounded-soft transition-all duration-200',
                isActive(item.href)
                  ? 'bg-primary-50 text-primary-700'
                  : 'text-dark-700 hover:bg-fur-50'
              )}
            >
              {item.label}
            </Link>
          ))}
          <div className="pt-4 px-4">
            <Link to="/waitlist" className="block w-full">
              <Button variant="primary" size="lg" className="w-full">
                Join Waitlist
              </Button>
            </Link>
          </div>
        </div>
      </div>
    </header>
  );
}

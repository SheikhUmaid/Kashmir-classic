import { useState } from 'react';
import { cn } from '../utils/helpers';

export default function Accordion({ items, className = '' }) {
  const [openIndex, setOpenIndex] = useState(null);

  const toggle = (index) => {
    setOpenIndex(openIndex === index ? null : index);
  };

  return (
    <div className={cn('space-y-3', className)}>
      {items.map((item, index) => {
        const isOpen = openIndex === index;
        return (
          <div
            key={index}
            className={cn(
              'border rounded-soft transition-all duration-300',
              isOpen
                ? 'border-primary-200 bg-primary-50/30 shadow-soft'
                : 'border-fur-200 bg-white hover:border-fur-300'
            )}
          >
            <button
              onClick={() => toggle(index)}
              className="w-full flex items-center justify-between px-6 py-5 text-left focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent-500 rounded-soft"
              aria-expanded={isOpen}
            >
              <span className="font-serif text-heading-sm text-primary-800 pr-4">
                {item.question}
              </span>
              <svg
                className={cn(
                  'w-5 h-5 flex-shrink-0 text-primary-600 transition-transform duration-300',
                  isOpen && 'rotate-45'
                )}
                fill="none"
                viewBox="0 0 24 24"
                stroke="currentColor"
              >
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 4v16m8-8H4" />
              </svg>
            </button>
            <div
              className={cn(
                'overflow-hidden transition-all duration-400 ease-in-out',
                isOpen ? 'max-h-96 opacity-100' : 'max-h-0 opacity-0'
              )}
            >
              <div className="px-6 pb-5 text-body-md text-fur-700 leading-relaxed">
                {item.answer}
              </div>
            </div>
          </div>
        );
      })}
    </div>
  );
}

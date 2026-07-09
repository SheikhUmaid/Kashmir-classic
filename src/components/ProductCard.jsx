import { useState } from 'react';
import { cn } from '../utils/helpers';
import Badge from './Badge';
import Button from './Button';

export default function ProductCard({ product, onViewDetails }) {
  const [imageLoaded, setImageLoaded] = useState(false);
  const [imageError, setImageError] = useState(false);

  return (
    <div
      className={cn(
        'group relative bg-white rounded-gentle overflow-hidden',
        'shadow-soft hover:shadow-hover',
        'transition-all duration-500 ease-out',
        'hover:-translate-y-1'
      )}
    >
      {/* Image Container */}
      <div className="relative aspect-[4/5] overflow-hidden bg-fur-100">
        {!imageLoaded && !imageError && (
          <div className="absolute inset-0 image-loading" />
        )}
        {imageError ? (
          <div className="absolute inset-0 flex items-center justify-center bg-fur-100 text-fur-400">
            <svg className="w-12 h-12" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1} d="M4 16l4.586-4.586a2 2 0 012.828 0L16 16m-2-2l1.586-1.586a2 2 0 012.828 0L20 14m-6-6h.01M6 20h12a2 2 0 002-2V6a2 2 0 00-2-2H6a2 2 0 00-2 2v12a2 2 0 002 2z" />
            </svg>
          </div>
        ) : (
          <img
            src={product.image}
            alt={product.name}
            onLoad={() => setImageLoaded(true)}
            onError={() => setImageError(true)}
            className={cn(
              'w-full h-full object-cover',
              'group-hover:scale-105 transition-transform duration-700 ease-out',
              imageLoaded ? 'opacity-100' : 'opacity-0'
            )}
          />
        )}

        {/* Badge overlay */}
        {product.badge && (
          <div className="absolute top-4 left-4 z-10">
            <Badge variant={product.badge}>{product.badge}</Badge>
          </div>
        )}

        {/* Bluetooth indicator */}
        {product.bluetooth && (
          <div className="absolute top-4 right-4 z-10">
            <span className="flex items-center gap-1.5 bg-dark-900/70 backdrop-blur-sm text-light-50 px-3 py-1.5 rounded-full text-caption">
              <svg className="w-3.5 h-3.5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5.636 18.364a9 9 0 010-12.728m12.728 0a9 9 0 010 12.728m-9.9-2.829a5 5 0 010-7.07m7.072 0a5 5 0 010 7.07M13 12a1 1 0 11-2 0 1 1 0 012 0z" />
              </svg>
              Bluetooth
            </span>
          </div>
        )}

        {/* Quick action overlay */}
        <div className="absolute inset-0 bg-dark-900/0 group-hover:bg-dark-900/10 transition-colors duration-500" />
      </div>

      {/* Content */}
      <div className="p-6 space-y-3">
        <h3 className="font-serif text-heading-sm text-primary-800 group-hover:text-primary-700 transition-colors duration-300">
          {product.name}
        </h3>
        <p className="text-body-sm text-fur-700 line-clamp-2">
          {product.shortDescription}
        </p>

        <div className="flex items-center gap-3 text-caption text-fur-600 uppercase tracking-wider">
          <span>{product.material.split(',')[0]}</span>
          {product.bluetooth && (
            <>
              <span className="w-1 h-1 rounded-full bg-fur-300" />
              <span className="text-accent-700">{product.batteryLife} battery</span>
            </>
          )}
        </div>

        <div className="pt-3 flex items-center justify-between">
          <span className="font-serif text-heading-sm text-primary-700">
            ${product.price}
          </span>
          <Button
            variant="secondary"
            size="sm"
            onClick={() => onViewDetails(product)}
          >
            View Details
          </Button>
        </div>
      </div>
    </div>
  );
}

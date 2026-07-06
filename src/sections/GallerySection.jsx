import { useState } from 'react';
import SectionContainer from '../components/SectionContainer';
import ScrollReveal from '../components/ScrollReveal';
import Modal from '../components/Modal';
import { Link } from 'react-router-dom';
import Button from '../components/Button';

const galleryImages = [
  {
    src: 'https://images.unsplash.com/photo-1591047139829-d91aecb6caea?w=600&q=80',
    alt: 'Traditional Kashmiri craftsmanship',
    caption: 'Master artisan at work',
    size: 'large',
  },
  {
    src: 'https://images.unsplash.com/photo-1591047139829-d91aecb6caea?w=600&q=80',
    alt: 'Goat fur texture detail',
    caption: 'Premium fur texture',
    size: 'medium',
  },
  {
    src: 'https://images.unsplash.com/photo-1591047139829-d91aecb6caea?w=600&q=80',
    alt: 'Winter fashion lifestyle',
    caption: 'Winter elegance',
    size: 'small',
  },
  {
    src: 'https://images.unsplash.com/photo-1591047139829-d91aecb6caea?w=600&q=80',
    alt: 'Cap details and stitching',
    caption: 'Intricate stitching',
    size: 'small',
  },
  {
    src: 'https://images.unsplash.com/photo-1591047139829-d91aecb6caea?w=600&q=80',
    alt: 'Kashmiri landscape',
    caption: 'Inspired by Kashmir',
    size: 'medium',
  },
  {
    src: 'https://images.unsplash.com/photo-1591047139829-d91aecb6caea?w=600&q=80',
    alt: 'Product showcase',
    caption: 'Heritage collection',
    size: 'large',
  },
];

export default function GallerySection() {
  const [selectedImage, setSelectedImage] = useState(null);

  return (
    <>
      <SectionContainer id="gallery" spacing="section-xl" dark>
        <div className="max-w-7xl mx-auto px-6 lg:px-8">
          {/* Section Header */}
          <ScrollReveal animation="up">
            <div className="text-center mb-16 lg:mb-20">
              <span className="text-caption text-accent-400 tracking-[0.25em] uppercase block mb-4">
                Gallery
              </span>
              <h2 className="font-serif text-heading-lg md:text-heading-xl text-light-50 mb-4 text-balance">
                A Visual Journey
              </h2>
              <p className="max-w-2xl mx-auto text-body-md text-fur-300 leading-relaxed">
                Explore the artistry, craftsmanship, and beauty behind every Classic Kashmir cap.
              </p>
            </div>
          </ScrollReveal>

          {/* Masonry Gallery using Tailwind columns */}
          <ScrollReveal animation="up">
            <div className="columns-1 sm:columns-2 lg:columns-3 gap-4 space-y-4">
              {galleryImages.map((image, index) => (
                <div
                  key={index}
                  className="break-inside-avoid group cursor-pointer"
                  onClick={() => setSelectedImage(image)}
                >
                  <div className="relative overflow-hidden rounded-smooth bg-fur-800/20">
                    <img
                      src={image.src}
                      alt={image.alt}
                      loading="lazy"
                      className="w-full h-auto object-cover transition-all duration-700 group-hover:scale-105"
                    />
                    {/* Overlay on hover */}
                    <div className="absolute inset-0 bg-dark-900/0 group-hover:bg-dark-900/40 transition-all duration-500 flex items-end">
                      <div className="p-4 translate-y-4 group-hover:translate-y-0 opacity-0 group-hover:opacity-100 transition-all duration-500">
                        <p className="text-body-sm text-light-50 font-medium">{image.caption}</p>
                      </div>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </ScrollReveal>

          {/* View Full Gallery */}
          <ScrollReveal animation="up" delay={200}>
            <div className="text-center mt-12">
              <Link to="/gallery">
                <Button variant="outline" size="lg">
                  View Full Gallery
                </Button>
              </Link>
            </div>
          </ScrollReveal>
        </div>
      </SectionContainer>

      {/* Lightbox Modal */}
      <Modal isOpen={!!selectedImage} onClose={() => setSelectedImage(null)} className="max-w-4xl">
        {selectedImage && (
          <div className="p-2">
            <img
              src={selectedImage.src?.replace('w=600', 'w=1200')}
              alt={selectedImage.alt}
              className="w-full h-auto rounded-smooth"
            />
            <div className="p-4 text-center">
              <p className="text-body-md text-primary-800 font-medium">{selectedImage.caption}</p>
            </div>
          </div>
        )}
      </Modal>
    </>
  );
}

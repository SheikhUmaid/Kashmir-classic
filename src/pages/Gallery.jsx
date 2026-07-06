import { useState } from 'react';
import ScrollReveal from '../components/ScrollReveal';
import Modal from '../components/Modal';
import SectionContainer from '../components/SectionContainer';

const galleryImages = [
  { src: 'https://images.unsplash.com/photo-1591047139829-d91aecb6caea?w=600&q=80', alt: 'Traditional Kashmiri craftsmanship', caption: 'Master artisan at work' },
  { src: 'https://images.unsplash.com/photo-1591047139829-d91aecb6caea?w=600&q=80', alt: 'Goat fur texture detail', caption: 'Premium fur texture' },
  { src: 'https://images.unsplash.com/photo-1591047139829-d91aecb6caea?w=600&q=80', alt: 'Winter fashion lifestyle', caption: 'Winter elegance' },
  { src: 'https://images.unsplash.com/photo-1591047139829-d91aecb6caea?w=600&q=80', alt: 'Cap details and stitching', caption: 'Intricate stitching' },
  { src: 'https://images.unsplash.com/photo-1591047139829-d91aecb6caea?w=600&q=80', alt: 'Kashmiri landscape', caption: 'Inspired by Kashmir' },
  { src: 'https://images.unsplash.com/photo-1591047139829-d91aecb6caea?w=600&q=80', alt: 'Product showcase', caption: 'Heritage collection' },
  { src: 'https://images.unsplash.com/photo-1591047139829-d91aecb6caea?w=600&q=80', alt: 'Artisan hands', caption: 'Generations of skill' },
  { src: 'https://images.unsplash.com/photo-1591047139829-d91aecb6caea?w=600&q=80', alt: 'Winter landscape', caption: 'Kashmir winter' },
  { src: 'https://images.unsplash.com/photo-1591047139829-d91aecb6caea?w=600&q=80', alt: 'Cap detail', caption: 'Premium finish' },
  { src: 'https://images.unsplash.com/photo-1591047139829-d91aecb6caea?w=600&q=80', alt: 'Workshop scene', caption: 'Traditional workshop' },
  { src: 'https://images.unsplash.com/photo-1591047139829-d91aecb6caea?w=600&q=80', alt: 'Fur selection', caption: 'Careful selection' },
  { src: 'https://images.unsplash.com/photo-1591047139829-d91aecb6caea?w=600&q=80', alt: 'Final product', caption: 'Ready for the world' },
];

export default function Gallery() {
  const [selectedImage, setSelectedImage] = useState(null);

  return (
    <>
      {/* Page Header */}
      <section className="pt-32 pb-16 bg-dark-900 relative overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-b from-dark-900/80 via-dark-900/60 to-dark-900" />
        <div className="relative max-w-7xl mx-auto px-6 lg:px-8">
          <ScrollReveal animation="up">
            <div className="text-center max-w-3xl mx-auto">
              <span className="text-caption text-accent-400 tracking-[0.3em] uppercase block mb-4">
                Gallery
              </span>
              <h1 className="font-serif text-heading-lg md:text-heading-xl text-light-50 mb-6 text-balance">
                A Visual Journey Through Kashmir
              </h1>
              <p className="text-body-lg text-fur-300 leading-relaxed">
                Explore the beauty, craftsmanship, and inspiration behind every Classic Kashmir cap through our curated visual collection.
              </p>
            </div>
          </ScrollReveal>
        </div>
      </section>

      {/* Masonry Gallery */}
      <SectionContainer spacing="section-xl">
        <div className="max-w-7xl mx-auto px-6 lg:px-8">
          <ScrollReveal animation="up">
            <div className="columns-1 sm:columns-2 lg:columns-3 xl:columns-4 gap-4 space-y-4">
              {galleryImages.map((image, index) => (
                <div
                  key={index}
                  className="break-inside-avoid group cursor-pointer"
                  onClick={() => setSelectedImage(image)}
                >
                  <div className="relative overflow-hidden rounded-smooth bg-fur-100 shadow-soft hover:shadow-elegant transition-shadow duration-500">
                    <img
                      src={image.src}
                      alt={image.alt}
                      loading="lazy"
                      className="w-full h-auto object-cover transition-all duration-700 group-hover:scale-105"
                    />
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
        </div>
      </SectionContainer>

      {/* Lightbox */}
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

import { useState } from 'react';
import products from '../data/products.json';
import SectionContainer from '../components/SectionContainer';
import ProductCard from '../components/ProductCard';
import ScrollReveal from '../components/ScrollReveal';
import Modal from '../components/Modal';
import Button from '../components/Button';
import Badge from '../components/Badge';
import { Link } from 'react-router-dom';

export default function FeaturedCollection({ limit = 3 }) {
  const [selectedProduct, setSelectedProduct] = useState(null);
  const featuredProducts = products.slice(0, limit);

  return (
    <>
      <SectionContainer id="collection" spacing="section-xl">
        <div className="max-w-7xl mx-auto px-6 lg:px-8">
          {/* Section Header */}
          <ScrollReveal animation="up">
            <div className="text-center mb-16 lg:mb-20">
              <span className="text-caption text-accent-600 tracking-[0.25em] uppercase block mb-4">
                Featured Collection
              </span>
              <h2 className="font-serif text-heading-lg md:text-heading-xl text-primary-900 mb-4 text-balance">
                Crafted by Nature, Warmed by Tradition
              </h2>
              <p className="max-w-2xl mx-auto text-body-md text-fur-600 leading-relaxed">
                Each cap is a masterpiece of Kashmiri craftsmanship, hand-selected for exceptional quality and timeless elegance.
              </p>
            </div>
          </ScrollReveal>

          {/* Product Grid */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 lg:gap-10">
            {featuredProducts.map((product, index) => (
              <ScrollReveal key={product.id} animation="up" delay={index * 150}>
                <ProductCard
                  product={product}
                  onViewDetails={setSelectedProduct}
                />
              </ScrollReveal>
            ))}
          </div>

          {/* View All Link */}
          <ScrollReveal animation="up" delay={200}>
            <div className="text-center mt-12">
              <Link to="/collection">
                <Button variant="secondary" size="lg">
                  View All Collection
                </Button>
              </Link>
            </div>
          </ScrollReveal>
        </div>
      </SectionContainer>

      {/* Product Details Modal */}
      <Modal isOpen={!!selectedProduct} onClose={() => setSelectedProduct(null)}>
        {selectedProduct && (
          <div className="p-6 sm:p-8">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
              {/* Image */}
              <div className="aspect-[4/5] rounded-smooth overflow-hidden bg-fur-100">
                <img
                  src={selectedProduct.image}
                  alt={selectedProduct.name}
                  className="w-full h-full object-cover"
                />
              </div>

              {/* Details */}
              <div className="flex flex-col justify-center">
                {selectedProduct.badge && (
                  <Badge variant={selectedProduct.badge} className="mb-4" />
                )}
                <h2 className="font-serif text-heading-md text-primary-900 mb-3">
                  {selectedProduct.name}
                </h2>
                <p className="text-body-md text-fur-600 mb-6 leading-relaxed">
                  {selectedProduct.description}
                </p>

                {/* Features */}
                <div className="mb-6">
                  <h4 className="text-caption text-fur-500 uppercase tracking-wider mb-3 font-medium">
                    Features
                  </h4>
                  <ul className="space-y-2">
                    {selectedProduct.features.map((feature, i) => (
                      <li key={i} className="flex items-start gap-2 text-body-sm text-fur-700">
                        <svg className="w-4 h-4 text-accent-600 mt-0.5 flex-shrink-0" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                        </svg>
                        {feature}
                      </li>
                    ))}
                  </ul>
                </div>

                {/* Materials */}
                <div className="mb-6">
                  <h4 className="text-caption text-fur-500 uppercase tracking-wider mb-2 font-medium">
                    Materials
                  </h4>
                  <p className="text-body-sm text-fur-700">{selectedProduct.material}</p>
                </div>

                {/* Bluetooth */}
                {selectedProduct.bluetooth && (
                  <div className="mb-6">
                    <h4 className="text-caption text-fur-500 uppercase tracking-wider mb-2 font-medium">
                      Bluetooth Support
                    </h4>
                    <div className="flex items-center gap-2 text-body-sm text-fur-700">
                      <svg className="w-4 h-4 text-accent-600" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5.636 18.364a9 9 0 010-12.728m12.728 0a9 9 0 010 12.728m-9.9-2.829a5 5 0 010-7.07m7.072 0a5 5 0 010 7.07M13 12a1 1 0 11-2 0 1 1 0 012 0z" />
                      </svg>
                      Yes — {selectedProduct.batteryLife} battery life
                    </div>
                  </div>
                )}

                {/* Availability */}
                <div className="flex items-center gap-3 mb-8">
                  <span className={`w-2 h-2 rounded-full ${selectedProduct.available ? 'bg-green-500' : 'bg-fur-400'}`} />
                  <span className="text-body-sm text-fur-600">
                    {selectedProduct.available ? 'Available for pre-order' : 'Currently unavailable'}
                  </span>
                </div>

                <div className="flex gap-4">
                  <Link to="/waitlist" className="flex-1">
                    <Button variant="primary" size="lg" className="w-full">
                      Join Waitlist
                    </Button>
                  </Link>
                  <Button
                    variant="secondary"
                    size="lg"
                    onClick={() => setSelectedProduct(null)}
                  >
                    Close
                  </Button>
                </div>
              </div>
            </div>
          </div>
        )}
      </Modal>
    </>
  );
}

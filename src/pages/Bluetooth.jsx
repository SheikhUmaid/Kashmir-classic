import { useState } from 'react';
import products from '../data/products.json';
import SectionContainer from '../components/SectionContainer';
import ScrollReveal from '../components/ScrollReveal';
import ProductCard from '../components/ProductCard';
import Button from '../components/Button';
import Modal from '../components/Modal';
import Badge from '../components/Badge';
import { Link } from 'react-router-dom';

const features = [
  {
    title: 'Invisible Integration',
    description: 'Bluetooth speakers are seamlessly hidden within the cap lining, maintaining the traditional appearance.',
    icon: (
      <svg className="w-8 h-8" fill="none" viewBox="0 0 24 24" stroke="currentColor">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M13.875 18.825A10.05 10.05 0 0112 19c-4.478 0-8.268-2.943-9.543-7a9.97 9.97 0 011.563-3.029m5.858.908a3 3 0 114.243 4.243M9.878 9.878l4.242 4.242M9.88 9.88l-3.29-3.29m7.532 7.532l3.29 3.29M3 3l3.59 3.59m0 0A9.953 9.953 0 0112 5c4.478 0 8.268 2.943 9.543 7a10.025 10.025 0 01-4.132 5.411m0 0L21 21" />
      </svg>
    ),
  },
  {
    title: 'Premium Sound Quality',
    description: 'High-fidelity audio drivers deliver rich, balanced sound across all frequencies.',
    icon: (
      <svg className="w-8 h-8" fill="none" viewBox="0 0 24 24" stroke="currentColor">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M15.536 8.464a5 5 0 010 7.072m2.828-9.9a9 9 0 010 12.728M5.586 15H4a1 1 0 01-1-1v-4a1 1 0 011-1h1.586l4.707-4.707C10.923 3.663 12 4.109 12 5v14c0 .891-1.077 1.337-1.707.707L5.586 15z" />
      </svg>
    ),
  },
  {
    title: 'Long Battery Life',
    description: 'Up to 12 hours of continuous playback. USB-C charging with fast charge support.',
    icon: (
      <svg className="w-8 h-8" fill="none" viewBox="0 0 24 24" stroke="currentColor">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M13 10V3L4 14h7v7l9-11h-7z" />
      </svg>
    ),
  },
  {
    title: 'Hidden Controls',
    description: 'Discreet touch-sensitive controls allow music, calls, and volume management without removing your cap.',
    icon: (
      <svg className="w-8 h-8" fill="none" viewBox="0 0 24 24" stroke="currentColor">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M10.325 4.317c.426-1.756 2.924-1.756 3.35 0a1.724 1.724 0 002.573 1.066c1.543-.94 3.31.826 2.37 2.37a1.724 1.724 0 001.066 2.573c1.756.426 1.756 2.924 0 3.35a1.724 1.724 0 00-1.066 2.573c.94 1.543-.826 3.31-2.37 2.37a1.724 1.724 0 00-2.573 1.066c-.426 1.756-2.924 1.756-3.35 0a1.724 1.724 0 00-2.573-1.066c-1.543.94-3.31-.826-2.37-2.37a1.724 1.724 0 00-1.066-2.573c-1.756-.426-1.756-2.924 0-3.35a1.724 1.724 0 001.066-2.573c-.94-1.543.826-3.31 2.37-2.37.996.608 2.296.07 2.572-1.065z" />
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M15 12a3 3 0 11-6 0 3 3 0 016 0z" />
      </svg>
    ),
  },
  {
    title: 'Hands-Free Calling',
    description: 'Built-in high-sensitivity microphone with noise reduction for crystal-clear calls.',
    icon: (
      <svg className="w-8 h-8" fill="none" viewBox="0 0 24 24" stroke="currentColor">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z" />
      </svg>
    ),
  },
  {
    title: 'All-Day Comfort',
    description: 'Premium materials and ergonomic design ensure comfort even during extended wear.',
    icon: (
      <svg className="w-8 h-8" fill="none" viewBox="0 0 24 24" stroke="currentColor">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M4.318 6.318a4.5 4.5 0 000 6.364L12 20.364l7.682-7.682a4.5 4.5 0 00-6.364-6.364L12 7.636l-1.318-1.318a4.5 4.5 0 00-6.364 0z" />
      </svg>
    ),
  },
];

export default function Bluetooth() {
  const [selectedProduct, setSelectedProduct] = useState(null);
  const bluetoothProducts = products.filter((p) => p.bluetooth);

  return (
    <>
      {/* Hero */}
      <section className="pt-32 pb-16 bg-dark-900 relative overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-br from-accent-500/10 via-dark-900 to-primary-800/20" />
        <div className="relative max-w-7xl mx-auto px-6 lg:px-8">
          <ScrollReveal animation="up">
            <div className="text-center max-w-3xl mx-auto">
              <span className="text-caption text-accent-400 tracking-[0.3em] uppercase block mb-4">
                Bluetooth Edition
              </span>
              <h1 className="font-serif text-heading-lg md:text-heading-xl text-light-50 mb-6 text-balance">
                Where Tradition Meets Innovation
              </h1>
              <p className="text-body-lg text-fur-300 leading-relaxed">
                Experience the perfect fusion of Kashmiri craftsmanship and modern wireless audio technology. 
                Our Bluetooth Edition caps deliver premium sound invisibly.
              </p>
            </div>
          </ScrollReveal>
        </div>
      </section>

      {/* Features */}
      <SectionContainer spacing="section-lg">
        <div className="max-w-7xl mx-auto px-6 lg:px-8">
          <ScrollReveal animation="up">
            <div className="text-center mb-16">
              <h2 className="font-serif text-heading-lg text-primary-900 mb-4">Advanced Features</h2>
              <p className="max-w-2xl mx-auto text-body-md text-fur-600">
                Thoughtfully designed to enhance your daily experience without compromising tradition.
              </p>
            </div>
          </ScrollReveal>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {features.map((feature, index) => (
              <ScrollReveal key={feature.title} animation="up" delay={index * 80}>
                <div className="p-6 rounded-gentle bg-white shadow-soft hover:shadow-elegant border border-fur-100 transition-all duration-500 group">
                  <div className="w-14 h-14 rounded-soft bg-primary-50 text-primary-600 flex items-center justify-center mb-5 group-hover:bg-primary-100 transition-colors">
                    {feature.icon}
                  </div>
                  <h3 className="font-serif text-heading-sm text-primary-800 mb-2">{feature.title}</h3>
                  <p className="text-body-sm text-fur-600">{feature.description}</p>
                </div>
              </ScrollReveal>
            ))}
          </div>
        </div>
      </SectionContainer>

      {/* Bluetooth Products */}
      <SectionContainer spacing="section-lg" accent>
        <div className="max-w-7xl mx-auto px-6 lg:px-8">
          <ScrollReveal animation="up">
            <div className="text-center mb-16">
              <h2 className="font-serif text-heading-lg text-primary-900 mb-4">Bluetooth Collection</h2>
              <p className="max-w-2xl mx-auto text-body-md text-fur-600">
                Explore our Bluetooth-enabled caps, where tradition and technology unite.
              </p>
            </div>
          </ScrollReveal>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {bluetoothProducts.map((product, index) => (
              <ScrollReveal key={product.id} animation="up" delay={index * 100}>
                <ProductCard product={product} onViewDetails={setSelectedProduct} />
              </ScrollReveal>
            ))}
          </div>
        </div>
      </SectionContainer>

      {/* CTA */}
      <SectionContainer spacing="section" dark>
        <ScrollReveal animation="up">
          <div className="max-w-3xl mx-auto text-center">
            <h2 className="font-serif text-heading-lg text-light-50 mb-4">
              Ready for Invisible Audio?
            </h2>
            <p className="text-body-lg text-fur-300 mb-8">
              Join the waitlist and be the first to experience our Bluetooth Edition.
            </p>
            <Link to="/waitlist">
              <Button variant="accent" size="lg">
                Join Waitlist
              </Button>
            </Link>
          </div>
        </ScrollReveal>
      </SectionContainer>

      {/* Product Details Modal */}
      <Modal isOpen={!!selectedProduct} onClose={() => setSelectedProduct(null)}>
        {selectedProduct && (
          <div className="p-6 sm:p-8">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
              <div className="aspect-[4/5] rounded-smooth overflow-hidden bg-fur-100">
                <img src={selectedProduct.image} alt={selectedProduct.name} className="w-full h-full object-cover" />
              </div>
              <div className="flex flex-col justify-center">
                {selectedProduct.badge && <Badge variant={selectedProduct.badge} className="mb-4" />}
                <h2 className="font-serif text-heading-md text-primary-900 mb-3">{selectedProduct.name}</h2>
                <p className="text-body-md text-fur-600 mb-6">{selectedProduct.description}</p>
                <div className="mb-6">
                  <h4 className="text-caption text-fur-500 uppercase tracking-wider mb-3 font-medium">Features</h4>
                  <ul className="space-y-2">
                    {selectedProduct.features.map((f, i) => (
                      <li key={i} className="flex items-start gap-2 text-body-sm text-fur-700">
                        <svg className="w-4 h-4 text-accent-600 mt-0.5 flex-shrink-0" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                        </svg>
                        {f}
                      </li>
                    ))}
                  </ul>
                </div>
                <div className="flex gap-4">
                  <Link to="/waitlist" className="flex-1">
                    <Button variant="primary" size="lg" className="w-full">Join Waitlist</Button>
                  </Link>
                  <Button variant="secondary" size="lg" onClick={() => setSelectedProduct(null)}>Close</Button>
                </div>
              </div>
            </div>
          </div>
        )}
      </Modal>
    </>
  );
}

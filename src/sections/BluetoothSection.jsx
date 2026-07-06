import SectionContainer from '../components/SectionContainer';
import ScrollReveal from '../components/ScrollReveal';
import Button from '../components/Button';
import { Link } from 'react-router-dom';

const features = [
  {
    title: 'Long Battery Life',
    description: 'Up to 12 hours of continuous playback on a single charge.',
    icon: (
      <svg className="w-8 h-8" fill="none" viewBox="0 0 24 24" stroke="currentColor">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M13 10V3L4 14h7v7l9-11h-7z" />
      </svg>
    ),
  },
  {
    title: 'Wireless Music',
    description: 'Bluetooth 5.3 technology for crystal-clear, uninterrupted audio.',
    icon: (
      <svg className="w-8 h-8" fill="none" viewBox="0 0 24 24" stroke="currentColor">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M15.536 8.464a5 5 0 010 7.072m2.828-9.9a9 9 0 010 12.728M5.586 15H4a1 1 0 01-1-1v-4a1 1 0 011-1h1.586l4.707-4.707C10.923 3.663 12 4.109 12 5v14c0 .891-1.077 1.337-1.707.707L5.586 15z" />
      </svg>
    ),
  },
  {
    title: 'Hidden Controls',
    description: 'Discreet touch controls seamlessly integrated into the cap lining.',
    icon: (
      <svg className="w-8 h-8" fill="none" viewBox="0 0 24 24" stroke="currentColor">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M12 18h.01M7 21h10a2 2 0 002-2V5a2 2 0 00-2-2H7a2 2 0 00-2 2v14a2 2 0 002 2z" />
      </svg>
    ),
  },
  {
    title: 'Hands-Free Calling',
    description: 'Built-in microphone for clear calls without removing your cap.',
    icon: (
      <svg className="w-8 h-8" fill="none" viewBox="0 0 24 24" stroke="currentColor">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z" />
      </svg>
    ),
  },
  {
    title: 'Comfortable Winter Wear',
    description: 'Premium goat fur with integrated audio stays warm and comfortable.',
    icon: (
      <svg className="w-8 h-8" fill="none" viewBox="0 0 24 24" stroke="currentColor">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M7 4V2a1 1 0 011-1h8a1 1 0 011 1v2M7 4h10M7 4H5a2 2 0 00-2 2v14a2 2 0 002 2h14a2 2 0 002-2V6a2 2 0 00-2-2h-2" />
      </svg>
    ),
  },
];

export default function BluetoothSection() {
  return (
    <SectionContainer id="bluetooth" spacing="section-xl" dark>
      {/* Background decorative elements */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <div className="absolute top-10 right-10 w-64 h-64 bg-accent-500/5 rounded-full blur-3xl" />
        <div className="absolute bottom-10 left-10 w-48 h-48 bg-accent-500/5 rounded-full blur-3xl" />
      </div>

      <div className="relative max-w-7xl mx-auto px-6 lg:px-8">
        {/* Section Header */}
        <ScrollReveal animation="up">
          <div className="text-center mb-16 lg:mb-20">
            <span className="text-caption text-accent-400 tracking-[0.25em] uppercase block mb-4">
              Bluetooth Edition
            </span>
            <h2 className="font-serif text-heading-lg md:text-heading-xl text-light-50 mb-4 text-balance">
              Tradition Meets Technology
            </h2>
            <p className="max-w-2xl mx-auto text-body-md text-fur-300 leading-relaxed">
              Invisible Bluetooth speakers integrated inside traditional goat fur caps. 
              Experience premium audio without compromising on heritage or style.
            </p>
          </div>
        </ScrollReveal>

        {/* Features Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 lg:gap-10">
          {features.map((feature, index) => (
            <ScrollReveal key={feature.title} animation="up" delay={index * 100}>
              <div className="group p-6 lg:p-8 rounded-gentle bg-light-50/5 hover:bg-light-50/10 border border-light-50/10 hover:border-accent-500/20 transition-all duration-500">
                <div className="w-14 h-14 rounded-soft bg-accent-500/10 text-accent-400 flex items-center justify-center mb-5 group-hover:bg-accent-500/20 transition-colors duration-300">
                  {feature.icon}
                </div>
                <h3 className="font-serif text-heading-sm text-light-50 mb-3">
                  {feature.title}
                </h3>
                <p className="text-body-sm text-fur-300 leading-relaxed">
                  {feature.description}
                </p>
              </div>
            </ScrollReveal>
          ))}
        </div>

        {/* CTA */}
        <ScrollReveal animation="up" delay={200}>
          <div className="text-center mt-12 lg:mt-16">
            <p className="text-body-md text-fur-300 mb-6">
              Ready for the perfect blend of tradition and innovation?
            </p>
            <Link to="/bluetooth">
              <Button variant="accent" size="lg">
                Discover Bluetooth Edition
              </Button>
            </Link>
          </div>
        </ScrollReveal>
      </div>
    </SectionContainer>
  );
}

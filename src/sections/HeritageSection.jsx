import SectionContainer from '../components/SectionContainer';
import ScrollReveal from '../components/ScrollReveal';
import { Link } from 'react-router-dom';
import Button from '../components/Button';

const heritagePoints = [
  {
    title: 'Handmade in Kashmir',
    description: 'Each cap is meticulously crafted by skilled artisans in the Kashmir Valley, using techniques refined over centuries.',
    image: 'https://images.unsplash.com/photo-1591047139829-d91aecb6caea?w=600&q=80',
  },
  {
    title: 'Traditional Techniques',
    description: 'Our artisans employ age-old methods of fur selection, dyeing, and stitching that have been passed down through generations.',
    image: 'https://images.unsplash.com/photo-1591047139829-d91aecb6caea?w=600&q=80',
  },
  {
    title: 'Skilled Local Artisans',
    description: 'We work directly with master craftspeople in Srinagar, supporting local communities and preserving traditional livelihoods.',
    image: 'https://images.unsplash.com/photo-1591047139829-d91aecb6caea?w=600&q=80',
  },
  {
    title: 'Premium Goat Fur',
    description: 'Only the finest goat fur is selected, sourced ethically from the Himalayan region for superior warmth and texture.',
    image: 'https://images.unsplash.com/photo-1591047139829-d91aecb6caea?w=600&q=80',
  },
  {
    title: 'Cultural Heritage',
    description: 'Each design pays homage to Kashmir\'s rich cultural heritage, blending traditional aesthetics with contemporary luxury.',
    image: 'https://images.unsplash.com/photo-1591047139829-d91aecb6caea?w=600&q=80',
  },
];

export default function HeritageSection() {
  return (
    <SectionContainer id="heritage" spacing="section-xl">
      <div className="max-w-7xl mx-auto px-6 lg:px-8">
        {/* Section Header */}
        <ScrollReveal animation="up">
          <div className="text-center mb-16 lg:mb-20">
            <span className="text-caption text-accent-600 tracking-[0.25em] uppercase block mb-4">
              Our Heritage
            </span>
            <h2 className="font-serif text-heading-lg md:text-heading-xl text-primary-900 mb-4 text-balance">
              A Legacy of Craftsmanship
            </h2>
            <p className="max-w-2xl mx-auto text-body-md text-fur-600 leading-relaxed">
              Every Classic Kashmir cap carries centuries of tradition, skill, and cultural heritage.
            </p>
          </div>
        </ScrollReveal>

        {/* Alternating Content */}
        <div className="space-y-20 lg:space-y-32">
          {heritagePoints.map((point, index) => (
            <ScrollReveal key={point.title} animation={index % 2 === 0 ? 'left' : 'right'} delay={100}>
              <div className={`flex flex-col ${index % 2 === 0 ? 'lg:flex-row' : 'lg:flex-row-reverse'} items-center gap-10 lg:gap-16`}>
                {/* Image */}
                <div className="w-full lg:w-1/2">
                  <div className="aspect-[4/3] rounded-gentle overflow-hidden bg-fur-100 shadow-elegant">
                    <img
                      src={point.image}
                      alt={point.title}
                      className="w-full h-full object-cover hover:scale-105 transition-transform duration-700"
                    />
                  </div>
                </div>

                {/* Content */}
                <div className="w-full lg:w-1/2">
                  <span className="text-display-md font-serif text-primary-100 font-bold block mb-4 select-none">
                    {String(index + 1).padStart(2, '0')}
                  </span>
                  <h3 className="font-serif text-heading-md text-primary-800 mb-4">
                    {point.title}
                  </h3>
                  <p className="text-body-md text-fur-600 leading-relaxed">
                    {point.description}
                  </p>
                </div>
              </div>
            </ScrollReveal>
          ))}
        </div>

        {/* CTA */}
        <ScrollReveal animation="up" delay={200}>
          <div className="text-center mt-16 lg:mt-24">
            <Link to="/craftsmanship">
              <Button variant="primary" size="lg">
                Discover Our Craftsmanship
              </Button>
            </Link>
          </div>
        </ScrollReveal>
      </div>
    </SectionContainer>
  );
}

import SectionContainer from '../components/SectionContainer';
import ScrollReveal from '../components/ScrollReveal';
import Button from '../components/Button';
import { Link } from 'react-router-dom';

const steps = [
  {
    number: '01',
    title: 'Fur Selection',
    description: 'Master artisans carefully select premium Himalayan goat fur, examining each hide for thickness, texture, and luster. Only the finest quality fur makes the cut.',
    image: 'https://images.unsplash.com/photo-1591047139829-d91aecb6caea?w=600&q=80',
  },
  {
    number: '02',
    title: 'Traditional Dyeing',
    description: 'Using natural dyes derived from walnut bark, herbs, and minerals, our artisans transform the fur into rich, lasting colors that deepen with age.',
    image: 'https://images.unsplash.com/photo-1591047139829-d91aecb6caea?w=600&q=80',
  },
  {
    number: '03',
    title: 'Hand Cutting',
    description: 'Each piece is precision-cut by hand following traditional patterns that have been refined over centuries of Kashmiri cap-making.',
    image: 'https://images.unsplash.com/photo-1591047139829-d91aecb6caea?w=600&q=80',
  },
  {
    number: '04',
    title: 'Expert Stitching',
    description: 'Skilled artisans employ specialized stitching techniques that ensure durability while maintaining the cap\'s elegant silhouette and comfortable fit.',
    image: 'https://images.unsplash.com/photo-1591047139829-d91aecb6caea?w=600&q=80',
  },
  {
    number: '05',
    title: 'Quality Inspection',
    description: 'Every cap undergoes rigorous quality inspection, examining every stitch, seam, and finish to ensure it meets our exacting standards.',
    image: 'https://images.unsplash.com/photo-1591047139829-d91aecb6caea?w=600&q=80',
  },
  {
    number: '06',
    title: 'Final Finishing',
    description: 'The cap receives its final shaping, brushing, and detailing before being packaged with care, ready to bring warmth and elegance to its new owner.',
    image: 'https://images.unsplash.com/photo-1591047139829-d91aecb6caea?w=600&q=80',
  },
];

export default function Craftsmanship() {
  return (
    <>
      {/* Hero */}
      <section className="pt-32 pb-16 bg-dark-900 relative overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-b from-dark-900/80 to-dark-900" />
        <div className="relative max-w-7xl mx-auto px-6 lg:px-8">
          <ScrollReveal animation="up">
            <div className="text-center max-w-3xl mx-auto">
              <span className="text-caption text-accent-400 tracking-[0.3em] uppercase block mb-4">
                Craftsmanship
              </span>
              <h1 className="font-serif text-heading-lg md:text-heading-xl text-light-50 mb-6 text-balance">
                The Art of Cap Making
              </h1>
              <p className="text-body-lg text-fur-300 leading-relaxed">
                Discover the meticulous process behind every Classic Kashmir cap — a journey of skill, 
                patience, and dedication that transforms raw materials into wearable art.
              </p>
            </div>
          </ScrollReveal>
        </div>
      </section>

      {/* Process Steps */}
      <SectionContainer spacing="section-xl">
        <div className="max-w-7xl mx-auto px-6 lg:px-8">
          <div className="space-y-20 lg:space-y-32">
            {steps.map((step, index) => (
              <ScrollReveal key={step.number} animation={index % 2 === 0 ? 'left' : 'right'} delay={50}>
                <div className={`flex flex-col ${index % 2 === 0 ? 'lg:flex-row' : 'lg:flex-row-reverse'} items-center gap-10 lg:gap-16`}>
                  <div className="w-full lg:w-1/2">
                    <div className="aspect-[4/3] rounded-gentle overflow-hidden bg-fur-100 shadow-elegant">
                      <img
                        src={step.image}
                        alt={step.title}
                        className="w-full h-full object-cover hover:scale-105 transition-transform duration-700"
                      />
                    </div>
                  </div>
                  <div className="w-full lg:w-1/2">
                    <span className="text-display-md font-serif text-primary-100 font-bold block mb-4 select-none">
                      {step.number}
                    </span>
                    <h3 className="font-serif text-heading-md text-primary-800 mb-4">{step.title}</h3>
                    <p className="text-body-md text-fur-600 leading-relaxed">{step.description}</p>
                  </div>
                </div>
              </ScrollReveal>
            ))}
          </div>
        </div>
      </SectionContainer>

      {/* Heritage Note */}
      <SectionContainer dark spacing="section">
        <ScrollReveal animation="up">
          <div className="max-w-3xl mx-auto text-center">
            <h2 className="font-serif text-heading-lg text-light-50 mb-4">A Living Tradition</h2>
            <p className="text-body-lg text-fur-300 mb-8 leading-relaxed">
              These techniques have been passed down through generations of Kashmiri artisans, 
              preserving a cultural heritage that spans centuries. When you wear a Classic Kashmir cap, 
              you carry this legacy with you.
            </p>
            <Link to="/heritage">
              <Button variant="accent" size="lg">
                Explore Our Heritage
              </Button>
            </Link>
          </div>
        </ScrollReveal>
      </SectionContainer>
    </>
  );
}

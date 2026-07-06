import SectionContainer from '../components/SectionContainer';
import ScrollReveal from '../components/ScrollReveal';
import Button from '../components/Button';
import { Link } from 'react-router-dom';

const timeline = [
  {
    era: 'Ancient Roots',
    period: 'Pre-14th Century',
    description: 'Kashmiri cap-making traces its origins to ancient Central Asian traditions, where fur caps were essential for surviving harsh Himalayan winters.',
  },
  {
    era: 'Mughal Influence',
    period: '14th - 19th Century',
    description: 'Mughal emperors, captivated by Kashmiri craftsmanship, became patrons of local artisans. This era saw the refinement of cap-making techniques and the introduction of intricate embroidery.',
  },
  {
    era: 'Golden Age',
    period: '19th - Early 20th Century',
    description: 'Kashmiri caps gained international recognition as luxury items. Artisans developed specialized techniques for working with premium goat fur, creating caps sought after by royalty worldwide.',
  },
  {
    era: 'Modern Revival',
    period: 'Late 20th Century',
    description: 'Despite political challenges, Kashmiri artisans preserved their craft. A new generation of craftspeople emerged, blending traditional techniques with contemporary designs.',
  },
  {
    era: 'Innovation Era',
    period: 'Present Day',
    description: 'Classic Kashmir combines centuries-old craftsmanship with modern innovation, introducing Bluetooth technology while honoring traditional methods and supporting local artisan communities.',
  },
];

const values = [
  {
    title: 'Authenticity',
    description: 'Every cap is genuinely handmade in Kashmir by master artisans using traditional techniques.',
  },
  {
    title: 'Quality',
    description: 'We source the finest Himalayan goat fur and materials to ensure exceptional durability and comfort.',
  },
  {
    title: 'Sustainability',
    description: 'Our traditional handcrafting process has minimal environmental impact, and we support ethical fur sourcing.',
  },
  {
    title: 'Community',
    description: 'We work directly with local artisan families, providing fair wages and preserving cultural heritage.',
  },
];

export default function Heritage() {
  return (
    <>
      {/* Hero */}
      <section className="pt-32 pb-16 bg-dark-900 relative overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-b from-dark-900/80 via-dark-900/60 to-dark-900" />
        <div className="relative max-w-7xl mx-auto px-6 lg:px-8">
          <ScrollReveal animation="up">
            <div className="text-center max-w-3xl mx-auto">
              <span className="text-caption text-accent-400 tracking-[0.3em] uppercase block mb-4">
                Heritage
              </span>
              <h1 className="font-serif text-heading-lg md:text-heading-xl text-light-50 mb-6 text-balance">
                A Legacy Woven Through Time
              </h1>
              <p className="text-body-lg text-fur-300 leading-relaxed">
                The story of Kashmiri cap-making is a tale of artistry, resilience, and cultural pride 
                that spans centuries. Discover how this ancient craft evolved into the luxury it represents today.
              </p>
            </div>
          </ScrollReveal>
        </div>
      </section>

      {/* Timeline */}
      <SectionContainer spacing="section-xl">
        <div className="max-w-4xl mx-auto px-6 lg:px-8">
          {timeline.map((item, index) => (
            <ScrollReveal key={item.era} animation="up" delay={index * 80}>
              <div className="relative pl-12 pb-16 last:pb-0">
                {/* Timeline line */}
                {index < timeline.length - 1 && (
                  <div className="absolute left-[17px] top-10 bottom-0 w-0.5 bg-primary-200" />
                )}
                {/* Timeline dot */}
                <div className="absolute left-0 top-1 w-[34px] h-[34px] rounded-full bg-primary-100 border-4 border-primary-300 flex items-center justify-center">
                  <div className="w-2 h-2 rounded-full bg-primary-600" />
                </div>
                <div className="bg-white p-6 lg:p-8 rounded-gentle shadow-soft border border-fur-100">
                  <span className="text-caption text-accent-600 uppercase tracking-wider font-medium">
                    {item.period}
                  </span>
                  <h3 className="font-serif text-heading-md text-primary-800 mt-2 mb-3">{item.era}</h3>
                  <p className="text-body-md text-fur-600 leading-relaxed">{item.description}</p>
                </div>
              </div>
            </ScrollReveal>
          ))}
        </div>
      </SectionContainer>

      {/* Values */}
      <SectionContainer accent spacing="section-lg">
        <div className="max-w-7xl mx-auto px-6 lg:px-8">
          <ScrollReveal animation="up">
            <div className="text-center mb-16">
              <h2 className="font-serif text-heading-lg text-primary-900 mb-4">Our Values</h2>
              <p className="max-w-2xl mx-auto text-body-md text-fur-600">
                Guided by principles that honor our heritage while embracing the future.
              </p>
            </div>
          </ScrollReveal>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 lg:gap-8">
            {values.map((value, index) => (
              <ScrollReveal key={value.title} animation="up" delay={index * 80}>
                <div className="p-6 lg:p-8 rounded-gentle bg-white shadow-soft hover:shadow-elegant transition-all duration-500 text-center">
                  <h3 className="font-serif text-heading-sm text-primary-800 mb-3">{value.title}</h3>
                  <p className="text-body-sm text-fur-600">{value.description}</p>
                </div>
              </ScrollReveal>
            ))}
          </div>
        </div>
      </SectionContainer>

      {/* CTA */}
      <SectionContainer dark spacing="section">
        <ScrollReveal animation="up">
          <div className="max-w-3xl mx-auto text-center">
            <h2 className="font-serif text-heading-lg text-light-50 mb-4">Become Part of Our Story</h2>
            <p className="text-body-lg text-fur-300 mb-8">
              Join the waitlist and own a piece of Kashmiri heritage.
            </p>
            <Link to="/waitlist">
              <Button variant="accent" size="lg">
                Join Waitlist
              </Button>
            </Link>
          </div>
        </ScrollReveal>
      </SectionContainer>
    </>
  );
}

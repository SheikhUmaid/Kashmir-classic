import SectionContainer from '../components/SectionContainer';
import ScrollReveal from '../components/ScrollReveal';

const features = [
  {
    title: 'Premium Goat Fur',
    description: 'Ethically sourced Himalayan goat fur selected for exceptional warmth, softness, and durability.',
    icon: (
      <svg className="w-8 h-8" fill="none" viewBox="0 0 24 24" stroke="currentColor">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M4.318 6.318a4.5 4.5 0 000 6.364L12 20.364l7.682-7.682a4.5 4.5 0 00-6.364-6.364L12 7.636l-1.318-1.318a4.5 4.5 0 00-6.364 0z" />
      </svg>
    ),
  },
  {
    title: 'Traditional Craftsmanship',
    description: 'Each cap is handcrafted by master artisans using techniques refined over centuries in Kashmir.',
    icon: (
      <svg className="w-8 h-8" fill="none" viewBox="0 0 24 24" stroke="currentColor">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M11 5H6a2 2 0 00-2 2v11a2 2 0 002 2h11a2 2 0 002-2v-5m-1.414-9.414a2 2 0 112.828 2.828L11.828 15H9v-2.828l8.586-8.586z" />
      </svg>
    ),
  },
  {
    title: 'Invisible Bluetooth',
    description: 'State-of-the-art Bluetooth 5.3 technology discreetly integrated into traditional cap designs.',
    icon: (
      <svg className="w-8 h-8" fill="none" viewBox="0 0 24 24" stroke="currentColor">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M8.111 16.404a5.5 5.5 0 017.778 0M12 20h.01m-7.08-7.071c3.904-3.905 10.236-3.905 14.141 0M1.394 9.393c5.857-5.858 15.355-5.858 21.213 0" />
      </svg>
    ),
  },
  {
    title: 'Warm & Comfortable',
    description: 'Natural insulation properties of premium goat fur keep you warm in the coldest winter conditions.',
    icon: (
      <svg className="w-8 h-8" fill="none" viewBox="0 0 24 24" stroke="currentColor">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M12 3v1m0 16v1m9-9h-1M4 12H3m15.364 6.364l-.707-.707M6.343 6.343l-.707-.707m12.728 0l-.707.707M6.343 17.657l-.707.707M16 12a4 4 0 11-8 0 4 4 0 018 0z" />
      </svg>
    ),
  },
  {
    title: 'Luxury Finish',
    description: 'Every detail, from stitching to lining, reflects our commitment to uncompromising quality.',
    icon: (
      <svg className="w-8 h-8" fill="none" viewBox="0 0 24 24" stroke="currentColor">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M5 3v4M3 5h4M6 17v4m-2-2h4m5-16l2.286 6.857L21 12l-5.714 2.143L13 21l-2.286-6.857L5 12l5.714-2.143L13 3z" />
      </svg>
    ),
  },
  {
    title: 'Handmade with Love',
    description: 'Each cap carries the passion and pride of Kashmiri artisans who pour their hearts into every piece.',
    icon: (
      <svg className="w-8 h-8" fill="none" viewBox="0 0 24 24" stroke="currentColor">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M14 10h4.764a2 2 0 011.789 2.894l-3.5 7A2 2 0 0115.263 21h-4.017c-.163 0-.326-.02-.485-.06L7 20m7-10V5a2 2 0 00-2-2h-.095c-.5 0-.905.405-.905.905 0 .714-.211 1.412-.608 2.006L7 11v9m7-10h-2M7 20H5a2 2 0 01-2-2v-6a2 2 0 012-2h2.5" />
      </svg>
    ),
  },
];

export default function WhyChoose() {
  return (
    <SectionContainer id="why-choose" spacing="section-xl" accent>
      <div className="max-w-7xl mx-auto px-6 lg:px-8">
        {/* Section Header */}
        <ScrollReveal animation="up">
          <div className="text-center mb-16 lg:mb-20">
            <span className="text-caption text-accent-700 tracking-[0.25em] uppercase block mb-4">
              Why Choose Our Caps
            </span>
            <h2 className="font-serif text-heading-lg md:text-display-md text-primary-900 mb-4 text-balance">
              Crafted for Those Who Appreciate Excellence
            </h2>
            <p className="max-w-2xl mx-auto text-body-md text-fur-700 leading-relaxed">
              Every cap represents our unwavering commitment to quality, heritage, and innovation.
            </p>
          </div>
        </ScrollReveal>

        {/* Features Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 lg:gap-8">
          {features.map((feature, index) => (
            <ScrollReveal key={feature.title} animation="up" delay={index * 80}>
              <div className="group p-6 lg:p-8 rounded-gentle bg-white shadow-soft hover:shadow-elegant border border-transparent hover:border-accent-200 transition-all duration-500">
                <div className="w-14 h-14 rounded-soft bg-primary-50 text-primary-600 flex items-center justify-center mb-5 group-hover:bg-primary-100 transition-colors duration-300">
                  {feature.icon}
                </div>
                <h3 className="font-serif text-heading-sm text-primary-800 mb-3">
                  {feature.title}
                </h3>
                <p className="text-body-sm text-fur-600 leading-relaxed">
                  {feature.description}
                </p>
              </div>
            </ScrollReveal>
          ))}
        </div>
      </div>
    </SectionContainer>
  );
}

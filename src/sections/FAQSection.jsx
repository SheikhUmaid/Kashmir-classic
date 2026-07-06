import SectionContainer from '../components/SectionContainer';
import Accordion from '../components/Accordion';
import ScrollReveal from '../components/ScrollReveal';
import { Link } from 'react-router-dom';
import Button from '../components/Button';

const faqItems = [
  {
    question: 'Are these caps handmade?',
    answer: 'Yes, every Classic Kashmir cap is entirely handmade by skilled artisans in the Kashmir Valley. Each cap undergoes a meticulous process of fur selection, dyeing, cutting, stitching, and finishing — all done by hand using techniques perfected over generations.',
  },
  {
    question: 'Is the Bluetooth removable?',
    answer: 'The Bluetooth module in our Bluetooth Edition caps is permanently integrated into the cap\'s lining. It is designed to be invisible and comfortable while providing premium audio quality. The module is securely housed and protected from the elements.',
  },
  {
    question: 'How long does the battery last?',
    answer: 'Our Bluetooth Edition caps feature a battery life of up to 12 hours of continuous playback on a single charge. Charging is done via USB-C and takes approximately 1.5 hours for a full charge.',
  },
  {
    question: 'Is worldwide shipping planned?',
    answer: 'Yes, we are planning to offer worldwide shipping once we launch. Our waitlist members will receive priority access to pre-orders and will be the first to know about shipping availability in their region.',
  },
  {
    question: 'When will preorders open?',
    answer: 'Pre-order dates have not been announced yet. By joining our waitlist, you will be among the first to receive an exclusive invitation to pre-order before the general public.',
  },
  {
    question: 'Can I join the waitlist today?',
    answer: 'Absolutely! You can join our waitlist right now by filling out the form. As a waitlist member, you\'ll receive early access to new collections, exclusive previews, and a special launch discount.',
  },
];

export default function FAQSection() {
  return (
    <SectionContainer id="faq" spacing="section-xl">
      <div className="max-w-7xl mx-auto px-6 lg:px-8">
        <div className="max-w-3xl mx-auto">
          {/* Section Header */}
          <ScrollReveal animation="up">
            <div className="text-center mb-12 lg:mb-16">
              <span className="text-caption text-accent-600 tracking-[0.25em] uppercase block mb-4">
                FAQ
              </span>
              <h2 className="font-serif text-heading-lg md:text-heading-xl text-primary-900 mb-4 text-balance">
                Frequently Asked Questions
              </h2>
              <p className="text-body-md text-fur-600 leading-relaxed">
                Everything you need to know about our caps and waitlist.
              </p>
            </div>
          </ScrollReveal>

          {/* Accordion */}
          <ScrollReveal animation="up">
            <Accordion items={faqItems} />
          </ScrollReveal>

          {/* Still have questions */}
          <ScrollReveal animation="up" delay={200}>
            <div className="text-center mt-12 p-8 rounded-gentle bg-primary-50/50 border border-primary-100">
              <h3 className="font-serif text-heading-sm text-primary-800 mb-2">
                Still have questions?
              </h3>
              <p className="text-body-md text-fur-600 mb-6">
                Feel free to reach out to us directly.
              </p>
              <Link to="/waitlist">
                <Button variant="primary" size="md">
                  Contact Us
                </Button>
              </Link>
            </div>
          </ScrollReveal>
        </div>
      </div>
    </SectionContainer>
  );
}

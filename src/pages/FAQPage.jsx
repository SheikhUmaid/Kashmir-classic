import ScrollReveal from '../components/ScrollReveal';
import Accordion from '../components/Accordion';
import SectionContainer from '../components/SectionContainer';
import Button from '../components/Button';
import { Link } from 'react-router-dom';

const faqItems = [
  {
    question: 'Are these caps handmade?',
    answer: 'Yes, every Classic Kashmir cap is entirely handmade by skilled artisans in the Kashmir Valley. Each cap undergoes a meticulous process of fur selection, dyeing, cutting, stitching, and finishing — all done by hand using techniques perfected over generations. A single cap can take 40-60 hours to complete depending on the complexity of the design.',
  },
  {
    question: 'Is the Bluetooth removable?',
    answer: 'The Bluetooth module in our Bluetooth Edition caps is permanently integrated into the cap\'s lining. It is designed to be invisible and comfortable while providing premium audio quality. The module is securely housed and protected from the elements. The battery is rechargeable via USB-C.',
  },
  {
    question: 'How long does the battery last?',
    answer: 'Our Bluetooth Edition caps feature a battery life of up to 12 hours of continuous playback on a single charge. Charging is done via USB-C and takes approximately 1.5 hours for a full charge. The battery is designed to last for hundreds of charge cycles.',
  },
  {
    question: 'Is worldwide shipping planned?',
    answer: 'Yes, we are planning to offer worldwide shipping once we launch. Our waitlist members will receive priority access to pre-orders and will be the first to know about shipping availability in their region. We are working with premium logistics partners to ensure safe and timely delivery.',
  },
  {
    question: 'When will preorders open?',
    answer: 'Pre-order dates have not been announced yet. By joining our waitlist, you will be among the first to receive an exclusive invitation to pre-order before the general public. Waitlist members will also receive a special launch discount.',
  },
  {
    question: 'Can I join the waitlist today?',
    answer: 'Absolutely! You can join our waitlist right now by filling out the form. As a waitlist member, you\'ll receive early access to new collections, exclusive previews, behind-the-scenes content, and a special launch discount.',
  },
  {
    question: 'What sizes are available?',
    answer: 'Our caps are available in sizes S, M, L, and XL. We recommend consulting our size guide to find your perfect fit. Each cap features an adjustable inner band for a customized fit.',
  },
  {
    question: 'How do I care for my cap?',
    answer: 'To maintain the beauty and longevity of your cap, we recommend storing it in a cool, dry place away from direct sunlight. Brush gently with a soft-bristle brush to maintain the fur\'s natural luster. Avoid exposure to rain or snow for extended periods. Detailed care instructions will be included with your purchase.',
  },
  {
    question: 'What is your return policy?',
    answer: 'We are confident in the quality of our caps, and we want you to be completely satisfied. Detailed return policy information will be available at launch. As a waitlist member, you\'ll receive early access to our complete policies.',
  },
];

export default function FAQPage() {
  return (
    <>
      {/* Page Header */}
      <section className="pt-32 pb-16 bg-light-50">
        <div className="max-w-7xl mx-auto px-6 lg:px-8">
          <ScrollReveal animation="up">
            <div className="text-center max-w-3xl mx-auto">
              <span className="text-caption text-accent-600 tracking-[0.3em] uppercase block mb-4">
                FAQ
              </span>
              <h1 className="font-serif text-heading-lg md:text-heading-xl text-primary-900 mb-6 text-balance">
                Frequently Asked Questions
              </h1>
              <p className="text-body-lg text-fur-600 leading-relaxed">
                Everything you need to know about our caps, craftsmanship, and waitlist.
              </p>
            </div>
          </ScrollReveal>
        </div>
      </section>

      {/* FAQ Accordion */}
      <SectionContainer spacing="section-xl">
        <div className="max-w-3xl mx-auto px-6 lg:px-8">
          <ScrollReveal animation="up">
            <Accordion items={faqItems} />
          </ScrollReveal>

          <ScrollReveal animation="up" delay={200}>
            <div className="text-center mt-12 p-8 rounded-gentle bg-primary-50/50 border border-primary-100">
              <h3 className="font-serif text-heading-sm text-primary-800 mb-2">Still have questions?</h3>
              <p className="text-body-md text-fur-600 mb-6">We\'d love to hear from you. Reach out and we\'ll get back to you promptly.</p>
              <Link to="/waitlist">
                <Button variant="primary" size="md">Contact Us</Button>
              </Link>
            </div>
          </ScrollReveal>
        </div>
      </SectionContainer>
    </>
  );
}

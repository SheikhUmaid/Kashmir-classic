import { Link } from 'react-router-dom';
import ScrollReveal from '../components/ScrollReveal';
import Button from '../components/Button';

export default function CTASection() {
  return (
    <section className="relative py-section-xl overflow-hidden bg-dark-900">
      {/* Background decorative elements */}
      <div className="absolute inset-0">
        <div className="absolute inset-0 bg-gradient-to-br from-accent-500/10 via-dark-900 to-primary-800/20" />
        <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[800px] h-[800px] bg-accent-500/5 rounded-full blur-3xl" />
      </div>

      <div className="relative max-w-4xl mx-auto px-6 lg:px-8 text-center">
        <ScrollReveal animation="up">
          <span className="text-caption text-accent-400 tracking-[0.3em] uppercase block mb-6">
            Limited Edition
          </span>
          <h2 className="font-serif text-heading-lg md:text-display-md text-light-50 mb-6 text-balance">
            Ready to Experience the Warmth of Kashmiri Craftsmanship?
          </h2>
          <p className="max-w-2xl mx-auto text-body-lg text-fur-300 mb-10 leading-relaxed">
            Join our waitlist today and be among the first to own a piece of Kashmiri heritage. 
            Early members receive exclusive previews and a special launch discount.
          </p>
          <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
            <Link to="/waitlist">
              <Button variant="accent" size="xl">
                Join the Waitlist
              </Button>
            </Link>
            <Link to="/collection">
              <Button variant="outline" size="xl">
                Browse Collection
              </Button>
            </Link>
          </div>
        </ScrollReveal>

        {/* Stats */}
        <ScrollReveal animation="up" delay={200}>
          <div className="mt-16 grid grid-cols-2 md:grid-cols-4 gap-8">
            <div>
              <div className="font-serif text-display-md text-accent-400 font-bold">50+</div>
              <div className="text-caption text-fur-400 uppercase tracking-wider mt-1">Years Heritage</div>
            </div>
            <div>
              <div className="font-serif text-display-md text-accent-400 font-bold">100%</div>
              <div className="text-caption text-fur-400 uppercase tracking-wider mt-1">Handmade</div>
            </div>
            <div>
              <div className="font-serif text-display-md text-accent-400 font-bold">12h</div>
              <div className="text-caption text-fur-400 uppercase tracking-wider mt-1">Battery Life</div>
            </div>
            <div>
              <div className="font-serif text-display-md text-accent-400 font-bold">5★</div>
              <div className="text-caption text-fur-400 uppercase tracking-wider mt-1">Craftsmanship</div>
            </div>
          </div>
        </ScrollReveal>
      </div>
    </section>
  );
}

import { Link } from 'react-router-dom';
import Button from '../components/Button';
import ScrollReveal from '../components/ScrollReveal';

export default function Hero() {
  return (
    <section className="relative min-h-screen flex items-center justify-center overflow-hidden bg-dark-900">
      {/* Background layer */}
      <div className="absolute inset-0">
        <div className="absolute inset-0 bg-gradient-to-b from-dark-900/60 via-dark-900/40 to-dark-900/80 z-10" />
        <div
          className="absolute inset-0 bg-cover bg-center bg-no-repeat scale-105"
          style={{
            backgroundImage: `url('https://images.unsplash.com/photo-1591047139829-d91aecb6caea?w=1920&q=80')`,
          }}
        />
        {/* Subtle pattern overlay */}
        <div className="absolute inset-0 opacity-[0.03] z-20"
          style={{
            backgroundImage: `url("data:image/svg+xml,%3Csvg width='60' height='60' viewBox='0 0 60 60' xmlns='http://www.w3.org/2000/svg'%3E%3Cg fill='none' fill-rule='evenodd'%3E%3Cg fill='%23ffffff' fill-opacity='1'%3E%3Cpath d='M36 34v-4h-2v4h-4v2h4v4h2v-4h4v-2h-4zm0-30V0h-2v4h-4v2h4v4h2V6h4V4h-4zM6 34v-4H4v4H0v2h4v4h2v-4h4v-2H6zM6 4V0H4v4H0v2h4v4h2V6h4V4H6z'/%3E%3C/g%3E%3C/g%3E%3C/svg%3E")`,
          }}
        />
      </div>

      {/* Floating decorative elements */}
      <div className="absolute top-20 left-10 w-32 h-32 border border-light-50/5 rounded-full animate-float opacity-20" />
      <div className="absolute bottom-20 right-10 w-48 h-48 border border-light-50/5 rounded-full animate-float opacity-10" style={{ animationDelay: '2s' }} />

      {/* Content */}
      <div className="relative z-30 max-w-7xl mx-auto px-6 lg:px-8 text-center">
        <ScrollReveal animation="up" delay={100}>
          <span className="inline-block text-caption text-accent-400 tracking-[0.3em] uppercase mb-6">
            Handcrafted in Kashmir
          </span>
        </ScrollReveal>

        <ScrollReveal animation="up" delay={300}>
          <h1 className="font-serif text-display-lg md:text-display-xl text-light-50 mb-6 text-balance leading-tight">
            Classic Kashmiri
            <br />
            <span className="text-accent-400">Goat Fur Winter Caps</span>
          </h1>
        </ScrollReveal>

        <ScrollReveal animation="up" delay={500}>
          <p className="max-w-2xl mx-auto text-body-lg text-fur-200/80 mb-10 leading-relaxed">
            Handcrafted in Kashmir using traditional craftsmanship passed down through generations.
            Premium winter caps with an invisible modern Bluetooth audio experience.
          </p>
        </ScrollReveal>

        <ScrollReveal animation="up" delay={700}>
          <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
            <Link to="/collection">
              <Button variant="accent" size="lg">
                Explore Collection
              </Button>
            </Link>
            <Link to="/waitlist">
              <Button variant="outline" size="lg">
                Join Waitlist
              </Button>
            </Link>
          </div>
        </ScrollReveal>
      </div>

      {/* Scroll indicator */}
      <div className="absolute bottom-8 left-1/2 -translate-x-1/2 z-30 animate-float">
        <div className="w-6 h-10 rounded-full border border-light-50/20 flex justify-center pt-2">
          <div className="w-1 h-2 rounded-full bg-accent-400/60 animate-bounce" />
        </div>
      </div>
    </section>
  );
}

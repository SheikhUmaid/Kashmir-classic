import { Link } from 'react-router-dom';
import { useRef, useEffect, useState } from 'react';
import Button from '../components/Button';
import ScrollReveal from '../components/ScrollReveal';

export default function Hero() {
  const videoRef = useRef(null);
  const sectionRef = useRef(null);
  const [scrollProgress, setScrollProgress] = useState(0);

  useEffect(() => {
    const handleScroll = () => {
      if (!sectionRef.current) return;
      const rect = sectionRef.current.getBoundingClientRect();
      const windowHeight = window.innerHeight;
      // Calculate how far the section has been scrolled (0 = at top, 1 = fully scrolled past)
      const offset = Math.max(0, Math.min(1, (windowHeight - rect.top) / (windowHeight + rect.height)));
      setScrollProgress(offset);
    };

    window.addEventListener('scroll', handleScroll, { passive: true });
    handleScroll();
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  // Parallax scale based on scroll (subtle zoom-out as user scrolls down)
  const videoScale = 1 + scrollProgress * 0.08;
  const videoOpacity = Math.max(0.4, 1 - scrollProgress * 0.6);
  const frameBorderWidth = Math.max(4, 24 - scrollProgress * 20);

  return (
    <section
      ref={sectionRef}
      className="relative min-h-screen flex items-center justify-center overflow-hidden bg-dark-900"
    >
      {/* Background layer */}
      <div className="absolute inset-0">
        <div className="absolute inset-0 bg-gradient-to-b from-dark-900/60 via-dark-900/40 to-dark-900/80 z-10" />

        {/* Video Background with Frame Scroll Effect
             =============================================
             🎥 VIDEO FILE PLACEMENT:
             Place your video file at:  /public/videos/hero-bg.mp4
             Supported formats: .mp4, .webm, .mov
             Recommended: 1920x1080, compressed, muted, loop-ready
             ============================================= */}
        <div
          className="absolute inset-0 transition-all duration-200 ease-out will-change-transform"
          style={{
            transform: `scale(${videoScale})`,
            opacity: videoOpacity,
          }}
        >
          <video
            ref={videoRef}
            className="w-full h-full object-cover"
            autoPlay
            muted
            loop
            playsInline
            poster="https://images.unsplash.com/photo-1591047139829-d91aecb6caea?w=1920&q=80"
          >
            {/* Default video source — replace with your file */}
            <source src="/videos/hero-bg.mp4" type="video/mp4" />
            Your browser does not support the video tag.
          </video>
        </div>

        {/* Video Frame Border Effect — thick border that shrinks on scroll */}
        <div
          className="absolute inset-0 z-15 pointer-events-none transition-all duration-200 ease-out"
          style={{
            borderWidth: `${frameBorderWidth}px`,
            borderColor: 'rgba(255, 255, 255, 0.04)',
            boxShadow: `inset 0 0 ${60 - scrollProgress * 40}px rgba(0, 0, 0, 0.5)`,
          }}
        />

        {/* Film reel sprocket holes — top & bottom frame lines */}
        <div
          className="absolute left-0 right-0 h-2 z-15 pointer-events-none opacity-[0.07]"
          style={{
            top: `${frameBorderWidth}px`,
            background: 'repeating-linear-gradient(90deg, transparent, transparent 8px, rgba(255,255,255,0.4) 8px, rgba(255,255,255,0.4) 12px)',
          }}
        />
        <div
          className="absolute left-0 right-0 h-2 z-15 pointer-events-none opacity-[0.07]"
          style={{
            bottom: `${frameBorderWidth}px`,
            background: 'repeating-linear-gradient(90deg, transparent, transparent 8px, rgba(255,255,255,0.4) 8px, rgba(255,255,255,0.4) 12px)',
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
            KASHFUR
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

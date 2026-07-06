import SectionContainer from '../components/SectionContainer';
import ScrollReveal from '../components/ScrollReveal';
import Button from '../components/Button';
import { Link } from 'react-router-dom';

const testimonials = [
  {
    name: 'Sarah Al-Jamil',
    location: 'Dubai, UAE',
    avatar: 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=150&q=80',
    review: 'The Bluetooth Edition cap is absolutely remarkable. Nobody can tell I\'m wearing headphones, and the sound quality is incredible. Perfect for my morning walks in the winter. The craftsmanship is evident in every detail.',
    rating: 5,
  },
  {
    name: 'James Mitchell',
    location: 'New York, USA',
    avatar: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=150&q=80',
    review: 'I\'ve never felt so warm in a New York winter. The craftsmanship is evident in every stitch. It\'s not just a cap; it\'s a piece of art. I\'ve received countless compliments.',
    rating: 5,
  },
  {
    name: 'Aisha Khan',
    location: 'London, UK',
    avatar: 'https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=150&q=80',
    review: 'Bought the Heritage Edition as a gift for my father. He couldn\'t stop talking about the quality and warmth. The embroidery is simply breathtaking. Truly a masterpiece.',
    rating: 5,
  },
  {
    name: 'Marco Rossi',
    location: 'Milan, Italy',
    avatar: 'https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=150&q=80',
    review: 'As someone in fashion, I appreciate the attention to detail. These caps rival any luxury accessory I\'ve seen. The fur texture is incredibly rich and the Bluetooth integration is seamless.',
    rating: 4,
  },
  {
    name: 'Priya Sharma',
    location: 'Mumbai, India',
    avatar: 'https://images.unsplash.com/photo-1487412720507-e7ab37603c6f?w=150&q=80',
    review: 'Finally, a cap that keeps me warm during Delhi winters without compromising on style. The Bluetooth feature is a game-changer for my commute.',
    rating: 5,
  },
  {
    name: 'Thomas Weber',
    location: 'Berlin, Germany',
    avatar: 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=150&q=80',
    review: 'The attention to detail is extraordinary. You can feel the heritage in every aspect of the cap. It\'s rare to find such authentic craftsmanship nowadays.',
    rating: 5,
  },
];

function StarRating({ rating }) {
  return (
    <div className="flex items-center gap-1">
      {[...Array(5)].map((_, i) => (
        <svg
          key={i}
          className={`w-4 h-4 ${i < rating ? 'text-accent-500' : 'text-fur-200'}`}
          fill="currentColor"
          viewBox="0 0 20 20"
        >
          <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
        </svg>
      ))}
    </div>
  );
}

export default function TestimonialsPage() {
  return (
    <>
      {/* Page Header */}
      <section className="pt-32 pb-16 bg-light-50">
        <div className="max-w-7xl mx-auto px-6 lg:px-8">
          <ScrollReveal animation="up">
            <div className="text-center max-w-3xl mx-auto">
              <span className="text-caption text-accent-600 tracking-[0.3em] uppercase block mb-4">
                Testimonials
              </span>
              <h1 className="font-serif text-heading-lg md:text-heading-xl text-primary-900 mb-6 text-balance">
                What Our Customers Say
              </h1>
              <p className="text-body-lg text-fur-600 leading-relaxed">
                Hear from our community of discerning customers who have experienced the warmth, 
                craftsmanship, and innovation of Classic Kashmir caps.
              </p>
            </div>
          </ScrollReveal>
        </div>
      </section>

      {/* Testimonials */}
      <SectionContainer spacing="section-xl">
        <div className="max-w-7xl mx-auto px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 lg:gap-8">
            {testimonials.map((testimonial, index) => (
              <ScrollReveal key={testimonial.name} animation="up" delay={index * 80}>
                <div className="p-6 lg:p-8 rounded-gentle bg-white shadow-soft hover:shadow-elegant border border-fur-100 transition-all duration-500 h-full flex flex-col">
                  <div className="flex items-center gap-4 mb-5">
                    <div className="w-14 h-14 rounded-full overflow-hidden bg-fur-200 flex-shrink-0">
                      <img src={testimonial.avatar} alt={testimonial.name} className="w-full h-full object-cover" loading="lazy" />
                    </div>
                    <div className="flex-1 min-w-0">
                      <h4 className="font-serif text-heading-sm text-primary-800">{testimonial.name}</h4>
                      <p className="text-caption text-fur-500 uppercase tracking-wider">{testimonial.location}</p>
                    </div>
                  </div>
                  <StarRating rating={testimonial.rating} />
                  <p className="mt-4 text-body-md text-fur-600 leading-relaxed italic flex-1">
                    &ldquo;{testimonial.review}&rdquo;
                  </p>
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
            <h2 className="font-serif text-heading-lg text-light-50 mb-4">Experience the Difference</h2>
            <p className="text-body-lg text-fur-300 mb-8">
              Join our waitlist and be among the first to experience Classic Kashmir craftsmanship.
            </p>
            <Link to="/waitlist">
              <Button variant="accent" size="lg">Join Waitlist</Button>
            </Link>
          </div>
        </ScrollReveal>
      </SectionContainer>
    </>
  );
}

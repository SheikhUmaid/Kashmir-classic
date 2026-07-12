import Hero from '../sections/Hero';
import FeaturedCollection from '../sections/FeaturedCollection';
import VideoScrollSection from '../sections/VideoScrollSection';
import BluetoothSection from '../sections/BluetoothSection';
import HeritageSection from '../sections/HeritageSection';
import WhyChoose from '../sections/WhyChoose';
import TestimonialsSection from '../sections/TestimonialsSection';
import GallerySection from '../sections/GallerySection';
import FAQSection from '../sections/FAQSection';
import CTASection from '../sections/CTASection';

export default function Home() {
  return (
    <>
      <Hero />
      <FeaturedCollection limit={3} />
      <VideoScrollSection />
      <BluetoothSection />
      <HeritageSection />
      <WhyChoose />
      <TestimonialsSection />
      <GallerySection />
      <FAQSection />
      <CTASection />
    </>
  );
}

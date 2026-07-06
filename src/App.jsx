import { BrowserRouter, Routes, Route } from 'react-router-dom';
import MainLayout from './layouts/MainLayout';
import Home from './pages/Home';
import Collection from './pages/Collection';
import Bluetooth from './pages/Bluetooth';
import Craftsmanship from './pages/Craftsmanship';
import Heritage from './pages/Heritage';
import Gallery from './pages/Gallery';
import TestimonialsPage from './pages/TestimonialsPage';
import FAQPage from './pages/FAQPage';
import WaitlistPage from './pages/WaitlistPage';
import { WaitlistProvider } from './contexts/WaitlistContext';

export default function App() {
  return (
    <WaitlistProvider>
      <BrowserRouter>
        <Routes>
          <Route element={<MainLayout />}>
            <Route path="/" element={<Home />} />
            <Route path="/collection" element={<Collection />} />
            <Route path="/bluetooth" element={<Bluetooth />} />
            <Route path="/craftsmanship" element={<Craftsmanship />} />
            <Route path="/heritage" element={<Heritage />} />
            <Route path="/gallery" element={<Gallery />} />
            <Route path="/testimonials" element={<TestimonialsPage />} />
            <Route path="/faq" element={<FAQPage />} />
            <Route path="/waitlist" element={<WaitlistPage />} />
          </Route>
        </Routes>
      </BrowserRouter>
    </WaitlistProvider>
  );
}

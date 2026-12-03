import { MotionConfig } from 'framer-motion';
import { useEffect } from 'react';
import { BrowserRouter, Route, Routes, useLocation } from 'react-router-dom';
import { CartProvider } from './context/CartContext';
import About from './pages/About';
import Contact from './pages/Contact';
import Home from './pages/Home';
import Hydrofracturing from './pages/Hydrofracturing';
import NotFound from './pages/NotFound';
import PumpServices from './pages/PumpServices';
import Resources from './pages/Resources';
import Services from './pages/Services';
import WaterTesting from './pages/WaterTesting';
import WellDrilling from './pages/WellDrilling';

function ScrollToTopOnRouteChange() {
  const { pathname } = useLocation();

  useEffect(() => {
    window.scrollTo({ top: 0, left: 0, behavior: 'auto' });
  }, [pathname]);

  return null;
}

export default function App() {
  return (
    <MotionConfig reducedMotion="user">
      <CartProvider>
        <BrowserRouter>
          <ScrollToTopOnRouteChange />
          <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/about" element={<About />} />
            <Route path="/services" element={<Services />} />
            <Route path="/services/well-drilling" element={<WellDrilling />} />
            <Route path="/services/pump-services" element={<PumpServices />} />
            <Route
              path="/services/water-testing-filtration"
              element={<WaterTesting />}
            />
            <Route
              path="/services/hydrofracturing"
              element={<Hydrofracturing />}
            />
            <Route path="/resources" element={<Resources />} />
            <Route path="/contact" element={<Contact />} />
            <Route path="*" element={<NotFound />} />
          </Routes>
        </BrowserRouter>
      </CartProvider>
    </MotionConfig>
  );
}

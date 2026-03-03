import { BrowserRouter as Router, Routes, Route, useLocation } from 'react-router-dom';
import { Navbar, Footer, WhatsAppButton } from './components/Sections';
import Home from './pages/Home';
import About from './pages/About';
import Services from './pages/Services';
import Differentials from './pages/Differentials';
import Contact from './pages/Contact';
import FaleConosco from './pages/FaleConosco';
import PrivacyPolicy from './pages/PrivacyPolicy';
import { AnimatePresence } from 'motion/react';

const AnimatedRoutes = () => {
  const location = useLocation();

  return (
    <AnimatePresence mode="wait">
      <Routes location={location} key={location.pathname}>
        <Route path="/" element={<Home />} />
        <Route path="/sobre" element={<About />} />
        <Route path="/servicos" element={<Services />} />
        <Route path="/diferenciais" element={<Differentials />} />
        <Route path="/contato" element={<Contact />} />
        <Route path="/fale-conosco" element={<FaleConosco />} />
        <Route path="/politica-privacidade" element={<PrivacyPolicy />} />
      </Routes>
    </AnimatePresence>
  );
};

export default function App() {
  return (
    <Router>
      <div className="bg-black min-h-screen text-white font-sans selection:bg-red-600 selection:text-white">
        <Navbar />
        <AnimatedRoutes />
        <Footer />
        <WhatsAppButton />
      </div>
    </Router>
  );
}

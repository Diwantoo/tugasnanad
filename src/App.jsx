import { useState } from 'react';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import AboutMova from './components/AboutMova';
import ExplodedShowcase from './components/ExplodedShowcase';
import ColorGallery from './components/ColorGallery';
import ContactSection from './components/ContactSection';
import Footer from './components/Footer';
import { JACKET_COLORS } from './data/jackets';

export default function App() {
  const [selectedColorId, setSelectedColorId] = useState(JACKET_COLORS[0].id);
  const [selectedSize, setSelectedSize] = useState('L');
  const [explodeSignal, setExplodeSignal] = useState(0);

  const activeJacket =
    JACKET_COLORS.find((item) => item.id === selectedColorId) || JACKET_COLORS[0];

  const triggerExplode = () => {
    setExplodeSignal((count) => count + 1);
  };

  return (
    <>
      <Navbar onQuickExplode={triggerExplode} />
      <main>
        <Hero
          activeJacket={activeJacket}
          onSelectColor={setSelectedColorId}
          onQuickExplode={triggerExplode}
        />
        <AboutMova />
        <ExplodedShowcase
          activeColorId={selectedColorId}
          onSelectColor={setSelectedColorId}
          explodeSignal={explodeSignal}
        />
        <ColorGallery
          activeColorId={selectedColorId}
          onSelectColor={setSelectedColorId}
          selectedSize={selectedSize}
          onSelectSize={setSelectedSize}
        />
        <ContactSection
          activeColorId={selectedColorId}
          onSelectColor={setSelectedColorId}
          selectedSize={selectedSize}
          onSelectSize={setSelectedSize}
        />
      </main>
      <Footer />
    </>
  );
}

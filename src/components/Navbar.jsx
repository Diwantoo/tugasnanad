import { useEffect, useState } from 'react';
import { Layers, Menu, ShoppingBag, X } from 'lucide-react';
import movaLogoDark from '../assets/mova-logo-dark.png';
import movaLogoLight from '../assets/mova-logo-light.png';

const NAV_ITEMS = [
  { id: 'home', label: 'Home' },
  { id: 'tentang', label: 'Tentang' },
  { id: 'produk', label: 'Produk' },
  { id: 'warna', label: 'Warna' },
  { id: 'contact', label: 'Contact' },
];

export default function Navbar({ onQuickExplode }) {
  const [activeId, setActiveId] = useState('home');
  const [menuOpen, setMenuOpen] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => {
      setIsScrolled(window.scrollY > 80);
      if (window.scrollY < 120) {
        setActiveId('home');
      }
    };
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    const sections = NAV_ITEMS.map((item) => document.getElementById(item.id)).filter(Boolean);
    if (sections.length === 0) return undefined;

    const observer = new IntersectionObserver(
      (entries) => {
        if (window.scrollY < 120) {
          setActiveId('home');
          return;
        }
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            setActiveId(entry.target.id);
          }
        });
      },
      { rootMargin: '-40% 0px -45% 0px', threshold: 0.05 }
    );

    sections.forEach((section) => observer.observe(section));
    return () => observer.disconnect();
  }, []);

  const handleLinkClick = (id) => {
    setActiveId(id);
    setMenuOpen(false);
  };

  return (
    <header className={`navbar ${isScrolled ? 'scrolled' : ''}`}>
      <div className="container navbar-inner">
        <a href="#home" className="brand-logo" aria-label="MOVA.ID Home">
          <img
            src={isScrolled ? movaLogoDark : movaLogoLight}
            alt="MOVA.ID Logo"
            className="brand-logo-img"
          />
          <span>MOVA.ID</span>
        </a>

        <nav className="nav-links" aria-label="Navigasi utama">
          {NAV_ITEMS.map((item) => (
            <a
              key={item.id}
              href={`#${item.id}`}
              className={`nav-link ${activeId === item.id ? 'active' : ''}`}
              onClick={() => handleLinkClick(item.id)}
            >
              {item.label}
            </a>
          ))}
        </nav>

        <div className="nav-actions">
          <a
            href="#produk"
            className="nav-icon-btn"
            aria-label="Exploded View"
            title="Exploded View"
            onClick={() => {
              onQuickExplode?.();
              handleLinkClick('produk');
            }}
          >
            <Layers size={19} />
          </a>
          <a
            href="#warna"
            className="nav-icon-btn"
            aria-label="Pilih Warna & Order"
            title="Pilih Warna & Order"
            onClick={() => handleLinkClick('warna')}
          >
            <ShoppingBag size={19} />
          </a>
        </div>

        <button
          type="button"
          className="mobile-menu-btn"
          aria-label={menuOpen ? 'Tutup menu' : 'Buka menu'}
          aria-expanded={menuOpen}
          onClick={() => setMenuOpen((prev) => !prev)}
        >
          {menuOpen ? <X size={20} /> : <Menu size={20} />}
        </button>
      </div>

      <div className={`mobile-drawer ${menuOpen ? 'open' : ''}`}>
        {NAV_ITEMS.map((item) => (
          <a
            key={item.id}
            href={`#${item.id}`}
            className={`nav-link ${activeId === item.id ? 'active' : ''}`}
            onClick={() => handleLinkClick(item.id)}
          >
            {item.label}
          </a>
        ))}
        <a
          href="#warna"
          className="btn btn-primary"
          style={{ marginTop: 8 }}
          onClick={() => handleLinkClick('warna')}
        >
          <ShoppingBag size={16} />
          Order Now — Rp 299.000
        </a>
      </div>
    </header>
  );
}

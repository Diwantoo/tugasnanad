import { Mail, Phone } from 'lucide-react';
import heroJacketsImg from '../assets/hero-mova5-hd.jpg';
import { CONTACT_INFO } from '../data/contact';
import { PRODUCT_INFO } from '../data/jackets';

export default function Hero() {
  return (
    <section id="home" className="hero-banner">
      <img
        src={heroJacketsImg}
        alt="MOVA 2-in-1 Convertible Jacket in three colorways"
        className="hero-hd-bg"
      />
      <div className="hero-banner-overlay" aria-hidden="true" />

      <div className="container hero-banner-inner">
        <div className="hero-banner-center">
          <span className="hero-banner-kicker">2-IN-1 CONVERTIBLE JACKET</span>
          <h1 className="hero-banner-title">MOVA</h1>
          <p className="hero-banner-sub">
            More Than Just a Jacket &middot; {PRODUCT_INFO.price}
          </p>
        </div>

        <div className="hero-floating-bar">
          <a href={CONTACT_INFO.emailHref} className="floating-contact-item">
            <span className="floating-contact-label">
              <Mail size={13} />
              OUR EMAIL
            </span>
            <span className="floating-contact-value">{CONTACT_INFO.email}</span>
          </a>

          <a href="#colors" className="floating-order-btn">
            ORDER NOW
          </a>

          <a
            href={CONTACT_INFO.whatsappHref}
            target="_blank"
            rel="noreferrer"
            className="floating-contact-item right"
          >
            <span className="floating-contact-label">
              CALL US
              <Phone size={13} />
            </span>
            <span className="floating-contact-value">{CONTACT_INFO.whatsapp}</span>
          </a>
        </div>
      </div>
    </section>
  );
}

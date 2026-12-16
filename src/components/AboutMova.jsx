import { ArrowLeftRight, Backpack, Shirt, Sparkles } from 'lucide-react';
import { PRODUCT_INFO } from '../data/jackets';

export default function AboutMova() {
  return (
    <section id="tentang" className="section">
      <div className="container">
        <div className="about-grid">
          {/* Left Column: Title, Mode Switcher Visual, Tagline Quote */}
          <div style={{ display: 'flex', flexDirection: 'column', gap: 22 }}>
            <span className="section-kicker">
              <Sparkles size={13} />
              APA ITU MOVA?
            </span>

            <h2 className="section-title">
              MORE THAN JUST A <span style={{ color: 'var(--accent)' }}>JACKET.</span>
            </h2>

            <div className="mode-pill-row">
              <span className="mode-pill">
                <Shirt size={16} color="var(--accent)" />
                Jacket Mode
              </span>
              <ArrowLeftRight size={16} color="var(--muted)" />
              <span className="mode-pill">
                <Backpack size={16} color="var(--accent)" />
                Backpack Mode
              </span>
            </div>

            <div className="about-quote-box">
              <span className="mono-tag" style={{ color: 'var(--accent)' }}>
                SIGNATURE CONCEPT
              </span>
              <p
                style={{
                  margin: 0,
                  fontFamily: 'var(--font-display)',
                  fontSize: 'clamp(1.25rem, 2.2vw, 1.65rem)',
                  fontWeight: 700,
                  lineHeight: 1.25,
                }}
              >
                One Product, Two Functions. Endless Possibilities.
              </p>
            </div>
          </div>

          {/* Right Column: Brand Story Card */}
          <div className="about-story-card">
            <div style={{ display: 'flex', flexDirection: 'column', gap: 18 }}>
              <p className="about-paragraph lead">
                MOVA is a multifunctional fashion innovation that combines style, comfort, and
                practicality in one product.
              </p>
              <p className="about-paragraph">
                Designed with a modern and minimalist aesthetic, MOVA is a jacket that can be
                transformed into a backpack. It offers a practical solution for individuals with
                active lifestyles and busy routines without compromising their personal style.
              </p>
              <p className="about-paragraph">
                With its versatile design, MOVA effortlessly complements different looks and
                occasions, accompanying you through everyday activities, journeys, and outdoor
                adventures.
              </p>
            </div>

            <div className="about-story-footer">
              <div>
                <div className="mono-tag">{PRODUCT_INFO.model}</div>
                <div style={{ fontWeight: 700, fontSize: '0.96rem' }}>
                  Jacket that transforms into a backpack
                </div>
              </div>
              <div style={{ textAlign: 'right' }}>
                <div className="mono-tag">HARGA</div>
                <div
                  style={{
                    fontFamily: 'var(--font-display)',
                    fontSize: '1.5rem',
                    fontWeight: 800,
                    color: 'var(--accent)',
                  }}
                >
                  {PRODUCT_INFO.price}
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

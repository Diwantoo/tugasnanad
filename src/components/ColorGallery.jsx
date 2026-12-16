import { useState } from 'react';
import { ArrowDownRight, Check, Package, Palette } from 'lucide-react';
import { JACKET_COLORS, PRODUCT_INFO, SIZES } from '../data/jackets';
import { StudioJacketSVG } from './JacketArtwork';

export default function ColorGallery({
  activeColorId,
  onSelectColor,
  selectedSize,
  onSelectSize,
}) {
  const [failedImages, setFailedImages] = useState({});

  const activeJacket =
    JACKET_COLORS.find((item) => item.id === activeColorId) || JACKET_COLORS[0];
  const activeSizeObj = SIZES.find((s) => s.label === selectedSize) || SIZES[2];
  const hasRealImage = !failedImages[activeJacket.id];

  const handleImageError = (colorId) => {
    setFailedImages((prev) => ({ ...prev, [colorId]: true }));
  };

  return (
    <section id="warna" className="section">
      <div className="container">
        <div className="section-header">
          <span className="section-kicker">
            <Palette size={13} />
            PILIHAN WARNA JAKET
          </span>
          <h2 className="section-title">
            3 KARAKTER WARNA <span style={{ color: 'var(--accent)' }}>MOVA-01</span>
          </h2>
          <p className="section-subtitle">
            Pilih colorway favoritmu. Setiap varian warna sudah lengkap dengan tas serut MOVA
            berwarna senada untuk gaya clean, praktis, dan siap dibawa ke mana saja.
          </p>
        </div>

        <div className="color-showcase">
          {/* Left: Real Product Image Stage */}
          <div className="color-stage-card">
            <div
              className="color-stage-glow"
              style={{
                background: `radial-gradient(circle at 50% 44%, ${activeJacket.palette.glow}, transparent 65%)`,
              }}
            />

            <div
              style={{
                position: 'relative',
                zIndex: 2,
                display: 'flex',
                justifyContent: 'space-between',
                alignItems: 'center',
              }}
            >
              <span className="mono-tag">
                {activeJacket.code} // {activeJacket.tag}
              </span>
              <span
                className="tech-badge"
                style={{
                  borderColor: activeJacket.palette.accent,
                  color: activeJacket.palette.accent,
                }}
              >
                {activeJacket.name}
              </span>
            </div>

            <div className="color-stage-media">
              {hasRealImage ? (
                <div className="color-photo-frame">
                  <img
                    key={activeJacket.image}
                    src={activeJacket.image}
                    alt={`Jaket MOVA.ID warna ${activeJacket.name} beserta tas serut`}
                    className="color-jacket-img"
                    onError={() => handleImageError(activeJacket.id)}
                  />
                  <span className="color-photo-badge">Jacket ↔ Backpack</span>
                </div>
              ) : (
                <div style={{ width: '100%', maxWidth: 360, height: 370 }}>
                  <StudioJacketSVG palette={activeJacket.palette} />
                </div>
              )}
            </div>

            <div className="stage-color-switcher" role="radiogroup" aria-label="Pilih warna jaket cepat">
              {JACKET_COLORS.map((color) => {
                const isActive = color.id === activeJacket.id;
                return (
                  <button
                    key={color.id}
                    type="button"
                    role="radio"
                    aria-checked={isActive}
                    className={`stage-color-pill ${isActive ? 'active' : ''}`}
                    onClick={() => onSelectColor(color.id)}
                  >
                    <span
                      className="stage-color-dot"
                      style={{ backgroundColor: color.palette.swatch }}
                    />
                    <span>{color.name}</span>
                  </button>
                );
              })}
            </div>

            <div className="color-stage-footer">
              <span className="mono-tag" style={{ display: 'inline-flex', alignItems: 'center', gap: 6 }}>
                <Package size={14} color="var(--accent)" />
                2-in-1 Convertible: Jacket → Backpack
              </span>
              <span className="mono-tag" style={{ color: 'var(--accent)' }}>
                READY STOCK
              </span>
            </div>
          </div>

          {/* Right: Colorway & Size Selector */}
          <div className="color-details-card">
            <div style={{ display: 'flex', flexDirection: 'column', gap: 10 }}>
              <span className="mono-tag">{PRODUCT_INFO.edition}</span>
              <div
                style={{
                  display: 'flex',
                  flexWrap: 'wrap',
                  alignItems: 'baseline',
                  justifyContent: 'space-between',
                  gap: 12,
                }}
              >
                <h3
                  style={{
                    margin: 0,
                    fontFamily: 'var(--font-display)',
                    fontSize: 'clamp(1.5rem, 2.5vw, 2rem)',
                  }}
                >
                  {PRODUCT_INFO.model}
                </h3>
                <span className="price-tag">{PRODUCT_INFO.price}</span>
              </div>
              <p style={{ margin: 0, color: 'var(--muted)', fontSize: '0.96rem', lineHeight: 1.65 }}>
                {activeJacket.description}
              </p>
            </div>

            {/* Color Swatches */}
            <div style={{ display: 'flex', flexDirection: 'column', gap: 10 }}>
              <span className="mono-tag">
                PILIH WARNA: <strong style={{ color: 'var(--text)' }}>{activeJacket.name}</strong>
              </span>
              <div className="swatch-grid">
                {JACKET_COLORS.map((color) => {
                  const isActive = color.id === activeJacket.id;
                  return (
                    <button
                      key={color.id}
                      type="button"
                      className={`swatch-btn ${isActive ? 'active' : ''}`}
                      onClick={() => onSelectColor(color.id)}
                    >
                      <span
                        className="swatch-circle"
                        style={{ backgroundColor: color.palette.swatch }}
                      />
                      <div style={{ flex: 1, minWidth: 0 }}>
                        <div style={{ fontWeight: 600, fontSize: '0.9rem' }}>{color.name}</div>
                        <div className="mono-tag" style={{ fontSize: '0.66rem' }}>
                          {color.tag}
                        </div>
                      </div>
                      {isActive && <Check size={15} color="var(--accent)" />}
                    </button>
                  );
                })}
              </div>
            </div>

            {/* Size Selector */}
            <div style={{ display: 'flex', flexDirection: 'column', gap: 10 }}>
              <div style={{ display: 'flex', justifyContent: 'space-between', flexWrap: 'wrap', gap: 8 }}>
                <span className="mono-tag">
                  UKURAN: <strong style={{ color: 'var(--text)' }}>{selectedSize}</strong>
                </span>
                <span className="mono-tag">
                  Dada {activeSizeObj.chest} • Panjang {activeSizeObj.length} • Lengan {activeSizeObj.sleeve}
                </span>
              </div>
              <div className="size-grid">
                {SIZES.map((size) => (
                  <button
                    key={size.label}
                    type="button"
                    className={`size-btn ${selectedSize === size.label ? 'active' : ''}`}
                    onClick={() => onSelectSize(size.label)}
                  >
                    {size.label}
                  </button>
                ))}
              </div>
            </div>

            <a href="#contact" className="btn btn-primary" style={{ width: '100%' }}>
              Pesan Warna {activeJacket.name} ({selectedSize})
              <ArrowDownRight size={18} />
            </a>
          </div>
        </div>

        {/* Bottom 3-Color Quick Thumbnail Comparison Strip */}
        <div className="color-thumb-strip">
          {JACKET_COLORS.map((color) => {
            const isActive = color.id === activeJacket.id;
            return (
              <button
                key={color.id}
                type="button"
                className={`color-thumb-card ${isActive ? 'active' : ''}`}
                onClick={() => onSelectColor(color.id)}
              >
                {!failedImages[color.id] ? (
                  <img
                    src={color.image}
                    alt={color.name}
                    className="color-thumb-img"
                    onError={() => handleImageError(color.id)}
                  />
                ) : (
                  <span
                    className="swatch-circle"
                    style={{
                      backgroundColor: color.palette.swatch,
                      width: 34,
                      height: 34,
                    }}
                  />
                )}
                <div>
                  <div style={{ fontWeight: 700, fontSize: '0.94rem' }}>{color.name}</div>
                  <div className="mono-tag" style={{ fontSize: '0.68rem' }}>
                    {color.code} • {color.tag}
                  </div>
                </div>
              </button>
            );
          })}
        </div>
      </div>
    </section>
  );
}

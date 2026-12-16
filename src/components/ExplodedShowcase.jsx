import { useEffect, useRef, useState } from 'react';
import {
  ChevronRight,
  CloudRain,
  Compass,
  Feather,
  Layers,
  Move3d,
  Repeat,
  RotateCcw,
  Sparkles,
  Sun,
  Wind,
} from 'lucide-react';
import {
  EXPLODED_LAYERS,
  PRODUCT_ADVANTAGES,
  TECHNICAL_SPECS,
} from '../data/layers';
import { JACKET_COLORS } from '../data/jackets';
import { JacketLayerSVG } from './JacketArtwork';

const ICON_MAP = {
  CloudRain,
  Wind,
  Feather,
  Layers,
  Sparkles,
  Compass,
  Repeat,
  Sun,
};

const CAMERA_OPTIONS = [
  { id: 'isometric', label: '3D Angle', rot: { x: 16, y: -32 } },
  { id: 'side', label: 'Side', rot: { x: 6, y: -74 } },
  { id: 'front', label: 'Front', rot: { x: 4, y: 0 } },
  { id: 'back', label: 'Back', rot: { x: 12, y: 180 } },
];

const DEFAULT_ROTATION = CAMERA_OPTIONS[0].rot;

function shortestAngleTarget(currentY, targetY) {
  const delta = (((targetY - currentY) % 360) + 540) % 360 - 180;
  return Number((currentY + delta).toFixed(1));
}

export default function ExplodedShowcase({
  activeColorId,
  onSelectColor,
  explodeSignal,
}) {
  const sectionRef = useRef(null);
  const hasAutoExplodedRef = useRef(false);
  const dragRef = useRef(null);
  const movedRef = useRef(0);
  const velRef = useRef({ vx: 0, vy: 0 });
  const momentumRafRef = useRef(0);

  const [explodeAmount, setExplodeAmount] = useState(0);
  const [activeLayerId, setActiveLayerId] = useState(4);
  const [rotation, setRotation] = useState(DEFAULT_ROTATION);
  const [cameraPreset, setCameraPreset] = useState('isometric');
  const [isDragging, setIsDragging] = useState(false);

  const activeJacket =
    JACKET_COLORS.find((item) => item.id === activeColorId) || JACKET_COLORS[0];
  const activeLayer =
    EXPLODED_LAYERS.find((layer) => layer.id === activeLayerId) ||
    EXPLODED_LAYERS[3];

  const stopMomentum = () => {
    if (momentumRafRef.current) {
      cancelAnimationFrame(momentumRafRef.current);
      momentumRafRef.current = 0;
    }
  };

  useEffect(() => () => stopMomentum(), []);

  // Auto-explode smoothly on first scroll into view
  useEffect(() => {
    const node = sectionRef.current;
    if (!node) return undefined;

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting && !hasAutoExplodedRef.current) {
            hasAutoExplodedRef.current = true;
            setExplodeAmount(0.78);
          }
        });
      },
      { threshold: 0.2 }
    );

    observer.observe(node);
    return () => observer.disconnect();
  }, []);

  // Triggered when user clicks "Exploded View" icon in Navbar
  useEffect(() => {
    if (explodeSignal > 0) {
      hasAutoExplodedRef.current = true;
      setExplodeAmount(0.88);
    }
  }, [explodeSignal]);

  const handleToggleExplode = () => {
    setExplodeAmount((prev) => (prev > 0.25 ? 0 : 0.85));
  };

  const applyCameraPreset = (presetId) => {
    const opt = CAMERA_OPTIONS.find((item) => item.id === presetId) || CAMERA_OPTIONS[0];
    stopMomentum();
    setCameraPreset(opt.id);
    setRotation((prev) => ({
      x: opt.rot.x,
      y: shortestAngleTarget(prev.y, opt.rot.y),
    }));
  };

  const resetAngle = () => {
    applyCameraPreset('isometric');
  };

  const handlePointerDown = (event) => {
    if (event.target.closest('button')) return;
    stopMomentum();
    movedRef.current = 0;
    velRef.current = { vx: 0, vy: 0 };
    setIsDragging(true);
    dragRef.current = {
      lastX: event.clientX,
      lastY: event.clientY,
      curX: rotation.x,
      curY: rotation.y,
    };
    event.currentTarget.setPointerCapture?.(event.pointerId);
  };

  const handlePointerMove = (event) => {
    if (!isDragging || !dragRef.current) return;
    const dx = event.clientX - dragRef.current.lastX;
    const dy = event.clientY - dragRef.current.lastY;
    movedRef.current += Math.hypot(dx, dy);

    const stepY = dx * 0.42;
    const stepX = -dy * 0.34;
    const nextY = Number((dragRef.current.curY + stepY).toFixed(2));
    const nextX = Number(Math.max(-60, Math.min(60, dragRef.current.curX + stepX)).toFixed(2));

    dragRef.current.lastX = event.clientX;
    dragRef.current.lastY = event.clientY;
    dragRef.current.curX = nextX;
    dragRef.current.curY = nextY;

    velRef.current = {
      vx: velRef.current.vx * 0.4 + stepX * 0.6,
      vy: velRef.current.vy * 0.4 + stepY * 0.6,
    };
    setCameraPreset('');
    setRotation({ x: nextX, y: nextY });
  };

  const handlePointerUp = () => {
    if (!isDragging) return;
    setIsDragging(false);
    dragRef.current = null;

    let { vx, vy } = velRef.current;
    if (Math.hypot(vx, vy) < 0.25) return;

    const tick = () => {
      vx *= 0.91;
      vy *= 0.91;
      if (Math.hypot(vx, vy) < 0.05) {
        momentumRafRef.current = 0;
        return;
      }
      setRotation((prev) => ({
        x: Number(Math.max(-60, Math.min(60, prev.x + vx)).toFixed(2)),
        y: Number((prev.y + vy).toFixed(2)),
      }));
      momentumRafRef.current = requestAnimationFrame(tick);
    };
    momentumRafRef.current = requestAnimationFrame(tick);
  };

  const explodePercent = Math.round(explodeAmount * 100);

  return (
    <section id="product" ref={sectionRef} className="section">
      <div className="container">
        <div className="section-header">
          <span className="section-kicker">
            <Layers size={13} />
            PRODUCT OVERVIEW // 3D EXPLODED ARCHITECTURE
          </span>
          <h2 className="section-title">
            5 SIGNATURE LAYERS OF <span style={{ color: 'var(--accent)' }}>MOVA</span>
          </h2>
          <p className="section-subtitle">
            Every MOVA jacket is engineered with five functional layers working in harmony.
            Drag freely to orbit 360° around the stack, switch camera presets, or click any layer to inspect its build.
          </p>
        </div>

        <div className="exploded-layout">
          {/* Left: Interactive 360° Rotatable 3D Exploded Viewport */}
          <div className="exploded-viewport-card">
            <div className="exploded-toolbar">
              <div style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
                <Move3d size={16} color="var(--accent)" />
                <span className="mono-tag">Drag 360° Orbit • Click a layer</span>
              </div>

              <div style={{ display: 'flex', flexWrap: 'wrap', alignItems: 'center', gap: 8 }}>
                <div className="camera-preset-group" role="group" aria-label="Camera angles">
                  {CAMERA_OPTIONS.map((opt) => (
                    <button
                      key={opt.id}
                      type="button"
                      className={`camera-preset-btn ${cameraPreset === opt.id ? 'active' : ''}`}
                      onClick={() => applyCameraPreset(opt.id)}
                    >
                      {opt.label}
                    </button>
                  ))}
                </div>

                <div className="exploded-color-pills" title="Preview color on 3D stack">
                  <span className="mono-tag" style={{ fontSize: '0.68rem', marginRight: 2 }}>
                    COLOR
                  </span>
                  {JACKET_COLORS.map((color) => (
                    <button
                      key={color.id}
                      type="button"
                      aria-label={`Preview ${color.name}`}
                      className={`mini-swatch ${color.id === activeColorId ? 'active' : ''}`}
                      style={{ backgroundColor: color.palette.swatch }}
                      onClick={() => onSelectColor(color.id)}
                    />
                  ))}
                </div>
              </div>
            </div>

            <div
              className={`exploded-stage ${isDragging ? 'dragging' : ''}`}
              onPointerDown={handlePointerDown}
              onPointerMove={handlePointerMove}
              onPointerUp={handlePointerUp}
              onPointerCancel={handlePointerUp}
            >
              <div
                className={`exploded-rig ${isDragging ? '' : 'smooth'}`}
                style={{
                  transform: `rotateX(${rotation.x}deg) rotateY(${rotation.y}deg)`,
                }}
              >
                <div className="exploded-floor-ring" />
                <div
                  className="exploded-rail"
                  style={{
                    opacity: explodeAmount > 0.12 ? 0.85 : 0,
                    transform: `translate(-50%, -50%) rotateX(90deg) scaleY(${Math.max(0.15, explodeAmount)})`,
                  }}
                />

                {EXPLODED_LAYERS.map((layer, index) => {
                  const centered = index - 2; // -2 .. +2
                  const zOffset = centered * 72 * explodeAmount;
                  const isFocused = activeLayerId === layer.id;
                  const isExploded = explodeAmount > 0.12;

                  return (
                    <div
                      key={layer.id}
                      role="button"
                      tabIndex={0}
                      aria-label={`Layer ${layer.code}: ${layer.name}`}
                      className={`exploded-layer ${
                        isFocused ? 'highlighted' : isExploded ? 'dimmed' : ''
                      }`}
                      style={{
                        transform: `translate3d(0px, 0px, ${zOffset}px) scale(${
                          isFocused && isExploded ? 1.03 : 1
                        })`,
                      }}
                      onClick={() => {
                        if (movedRef.current > 6) return;
                        setActiveLayerId(layer.id);
                      }}
                      onKeyDown={(e) => {
                        if (e.key === 'Enter' || e.key === ' ') {
                          e.preventDefault();
                          setActiveLayerId(layer.id);
                        }
                      }}
                    >
                      <JacketLayerSVG
                        layerId={layer.id}
                        palette={activeJacket.palette}
                        isHighlighted={isFocused}
                      />

                      <span
                        className="layer-callout-badge"
                        style={{
                          opacity: explodeAmount > 0.18 ? 1 : 0,
                          transform: `translateY(${(index % 2 === 0 ? -1 : 1) * 14}px)`,
                        }}
                      >
                        <strong style={{ color: 'var(--accent)' }}>{layer.code}</strong>
                        {layer.shortName}
                      </span>
                    </div>
                  );
                })}
              </div>
            </div>

            <div className="exploded-controls-bar">
              <button
                type="button"
                className="btn btn-primary"
                onClick={handleToggleExplode}
              >
                <Layers size={16} />
                {explodeAmount > 0.25 ? 'Assemble' : 'Explode'}
              </button>

              <div className="slider-wrap">
                <div className="slider-header">
                  <span>LAYER SEPARATION</span>
                  <span style={{ color: 'var(--accent)' }}>{explodePercent}%</span>
                </div>
                <input
                  type="range"
                  min={0}
                  max={100}
                  value={explodePercent}
                  aria-label="Exploded view separation percentage"
                  className="explode-slider"
                  onChange={(e) => setExplodeAmount(Number(e.target.value) / 100)}
                />
              </div>

              <button
                type="button"
                className="btn btn-ghost"
                onClick={resetAngle}
                title="Reset 3D camera angle"
              >
                <RotateCcw size={15} />
                Reset View
              </button>
            </div>
          </div>

          {/* Right: 5-Layer List + Active Layer Inspector */}
          <div className="inspector-panel">
            <div className="layer-list" role="tablist" aria-label="Jacket layer list">
              {EXPLODED_LAYERS.map((layer) => {
                const isActive = layer.id === activeLayerId;
                return (
                  <button
                    key={layer.id}
                    type="button"
                    role="tab"
                    aria-selected={isActive}
                    className={`layer-item-btn ${isActive ? 'active' : ''}`}
                    onClick={() => {
                      setActiveLayerId(layer.id);
                      if (explodeAmount < 0.35) {
                        setExplodeAmount(0.78);
                      }
                    }}
                  >
                    <div className="layer-item-left">
                      <span className="layer-code">{layer.code}</span>
                      <div>
                        <div style={{ fontWeight: 700, fontSize: '0.96rem' }}>
                          {layer.name}
                        </div>
                        <div style={{ color: 'var(--muted)', fontSize: '0.82rem' }}>
                          {layer.tagline}
                        </div>
                      </div>
                    </div>
                    <ChevronRight
                      size={18}
                      style={{
                        color: isActive ? 'var(--accent)' : 'var(--muted)',
                        flexShrink: 0,
                      }}
                    />
                  </button>
                );
              })}
            </div>

            <div className="layer-detail-card">
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', gap: 12 }}>
                <span className="mono-tag" style={{ color: 'var(--accent)' }}>
                  LAYER {activeLayer.code} // SPECIFICATIONS
                </span>
                <span className="mono-tag">
                  {activeLayer.metricLabel}:{' '}
                  <strong style={{ color: 'var(--text)' }}>{activeLayer.metricValue}</strong>
                </span>
              </div>

              <div>
                <h3
                  style={{
                    margin: '0 0 8px',
                    fontFamily: 'var(--font-display)',
                    fontSize: '1.32rem',
                  }}
                >
                  {activeLayer.name}
                </h3>
                <p style={{ margin: 0, color: 'var(--muted)', fontSize: '0.94rem', lineHeight: 1.68 }}>
                  {activeLayer.description}
                </p>
              </div>

              <div className="badge-row">
                {activeLayer.badges.map((badge) => (
                  <span key={badge} className="tech-badge">
                    {badge}
                  </span>
                ))}
              </div>
            </div>
          </div>
        </div>

        {/* Technical Specs Strip */}
        <div className="specs-strip">
          {TECHNICAL_SPECS.map((spec) => (
            <div key={spec.label} className="spec-card">
              <span className="spec-value">{spec.value}</span>
              <span className="spec-label">{spec.label}</span>
              <span className="spec-detail">{spec.detail}</span>
            </div>
          ))}
        </div>

        {/* Key Features Bento Grid */}
        <div className="advantages-block">
          <div className="advantages-heading">
            <div>
              <span className="section-kicker" style={{ marginBottom: 12 }}>
                <Sparkles size={13} />
                KEY FEATURES
              </span>
              <h3
                style={{
                  margin: 0,
                  fontFamily: 'var(--font-display)',
                  fontSize: 'clamp(1.6rem, 3vw, 2.25rem)',
                  lineHeight: 1.12,
                }}
              >
                4 Signature Features of MOVA
              </h3>
            </div>
          </div>

          <div className="advantages-grid-4">
            {PRODUCT_ADVANTAGES.map((item) => {
              const IconComponent = ICON_MAP[item.icon] || Sparkles;
              return (
                <article key={item.id} className="advantage-card">
                  <div className="advantage-top">
                    <div className="advantage-icon">
                      <IconComponent size={20} />
                    </div>
                    <span className="feature-number">{item.code}</span>
                  </div>
                  <h4
                    style={{
                      margin: 0,
                      fontFamily: 'var(--font-display)',
                      fontSize: '1.16rem',
                      fontWeight: 700,
                    }}
                  >
                    {item.code}. {item.title}
                  </h4>
                  <p style={{ margin: 0, color: 'var(--muted)', fontSize: '0.94rem', lineHeight: 1.66 }}>
                    {item.description}
                  </p>
                </article>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}

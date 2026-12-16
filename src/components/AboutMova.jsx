import { useRef, useState } from 'react';
import {
  ArrowLeftRight,
  Backpack,
  Pause,
  Play,
  Shirt,
  Sparkles,
} from 'lucide-react';
import { PRODUCT_INFO } from '../data/jackets';

const TRANSFORM_STAGES = [
  { id: 0, code: '01', label: 'Open & Find Inner Zip', seek: 0.2 },
  { id: 1, code: '02', label: 'Tuck Into Inner Zip', seek: 3.7 },
  { id: 2, code: '03', label: 'Becomes a Backpack', seek: 7.2 },
];

export default function AboutMova() {
  const videoRef = useRef(null);
  const [activeStage, setActiveStage] = useState(0);
  const [isPlaying, setIsPlaying] = useState(true);

  const handleTimeUpdate = () => {
    const vid = videoRef.current;
    if (!vid) return;
    const t = vid.currentTime;
    const stageIdx = Math.min(2, Math.floor(t / 3.5));
    if (stageIdx !== activeStage) {
      setActiveStage(stageIdx);
    }
  };

  const handleSelectStage = (stage) => {
    setActiveStage(stage.id);
    const vid = videoRef.current;
    if (vid) {
      vid.currentTime = stage.seek;
    }
  };

  const togglePlay = () => {
    const vid = videoRef.current;
    if (!vid) return;
    if (vid.paused) {
      vid.play().catch(() => { });
      setIsPlaying(true);
    } else {
      vid.pause();
      setIsPlaying(false);
    }
  };

  const currentStage = TRANSFORM_STAGES[activeStage] || TRANSFORM_STAGES[0];

  return (
    <section id="about" className="section">
      <div className="container">
        <div className="about-grid">
          {/* Left Column: Title, Mode Switcher Visual, Tagline Quote */}
          <div style={{ display: 'flex', flexDirection: 'column', gap: 22 }}>
            <span className="section-kicker">
              <Sparkles size={13} />
              WHAT IS MOVA?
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
                <div className="mono-tag">PRICE</div>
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

        {/* 2-in-1 Transformation Video Demo */}
        <div className="transform-showcase-card">
          <div className="transform-header">
            <div>
              <span className="mono-tag" style={{ color: 'var(--accent)' }}>
                LIVE TRANSFORMATION // JACKET → BACKPACK
              </span>
              <h3
                style={{
                  margin: '6px 0 0',
                  fontFamily: 'var(--font-display)',
                  fontSize: 'clamp(1.35rem, 2.5vw, 1.75rem)',
                }}
              >
                See How MOVA Transforms in Seconds
              </h3>
            </div>

            <button type="button" className="btn btn-ghost" onClick={togglePlay}>
              {isPlaying ? <Pause size={15} /> : <Play size={15} />}
              {isPlaying ? 'Pause Demo' : 'Play Demo'}
            </button>
          </div>

          <div className="transform-video-frame">
            <video
              ref={videoRef}
              src="/media/mova-transform.mp4?v=4"
              poster="/media/mova-transform-poster.jpg?v=4"
              autoPlay
              loop
              muted
              playsInline
              onTimeUpdate={handleTimeUpdate}
              className="transform-video"
            />
            <span className="transform-stage-badge">
              <strong>{currentStage.code}</strong>
              <span>{currentStage.label}</span>
            </span>
          </div>

          <div className="transform-steps-grid" role="tablist" aria-label="Transformation stages">
            {TRANSFORM_STAGES.map((stage) => {
              const isActive = activeStage === stage.id;
              return (
                <button
                  key={stage.id}
                  type="button"
                  role="tab"
                  aria-selected={isActive}
                  className={`transform-step-btn ${isActive ? 'active' : ''}`}
                  onClick={() => handleSelectStage(stage)}
                >
                  <span className="feature-number">{stage.code}</span>
                  <span>{stage.label}</span>
                </button>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}

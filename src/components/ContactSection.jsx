import { useState } from 'react';
import {
  CheckCircle2,
  Clock,
  Instagram,
  Mail,
  MapPin,
  MessageCircle,
  Send,
} from 'lucide-react';
import { CONTACT_INFO } from '../data/contact';
import { JACKET_COLORS, SIZES } from '../data/jackets';

export default function ContactSection({
  activeColorId,
  onSelectColor,
  selectedSize,
  onSelectSize,
}) {
  const [name, setName] = useState('');
  const [contact, setContact] = useState('');
  const [message, setMessage] = useState('');
  const [error, setError] = useState('');
  const [submittedOrder, setSubmittedOrder] = useState(null);

  const selectedColor =
    JACKET_COLORS.find((c) => c.id === activeColorId) || JACKET_COLORS[0];

  const handleSubmit = (event) => {
    event.preventDefault();
    if (!name.trim() || !contact.trim()) {
      setError('Please enter your full name and WhatsApp number or email.');
      return;
    }

    setError('');
    setSubmittedOrder({
      name: name.trim(),
      contact: contact.trim(),
      colorName: selectedColor.name,
      size: selectedSize,
      message: message.trim() || 'Pre-order / stock inquiry for MOVA 2-in-1 Convertible Jacket.',
    });
  };

  const handleReset = () => {
    setSubmittedOrder(null);
    setName('');
    setContact('');
    setMessage('');
  };

  return (
    <section id="contact" className="section">
      <div className="container">
        <div className="section-header">
          <span className="section-kicker">
            <MessageCircle size={13} />
            CONTACT & PRE-ORDER
          </span>
          <h2 className="section-title">
            GET IN TOUCH WITH <span style={{ color: 'var(--accent)' }}>MOVA.ID</span>
          </h2>
          <p className="section-subtitle">
            Ready to place an order, request bulk or reseller pricing, or explore a collaboration?
            Reach out via the channels below or send us an inquiry directly.
          </p>
        </div>

        <div className="contact-grid">
          {/* Left: Contact Cards */}
          <div className="contact-info-list">
            <a
              href={CONTACT_INFO.whatsappHref}
              target="_blank"
              rel="noreferrer"
              className="contact-card"
            >
              <div className="contact-icon-box">
                <MessageCircle size={20} />
              </div>
              <div>
                <div className="mono-tag">WHATSAPP</div>
                <div style={{ fontWeight: 700, fontSize: '1.02rem' }}>{CONTACT_INFO.whatsapp}</div>
              </div>
            </a>

            <a
              href={CONTACT_INFO.instagramHref}
              target="_blank"
              rel="noreferrer"
              className="contact-card"
            >
              <div className="contact-icon-box">
                <Instagram size={20} />
              </div>
              <div>
                <div className="mono-tag">INSTAGRAM</div>
                <div style={{ fontWeight: 700, fontSize: '1.02rem' }}>{CONTACT_INFO.instagram}</div>
              </div>
            </a>

            <a href={CONTACT_INFO.emailHref} className="contact-card">
              <div className="contact-icon-box">
                <Mail size={20} />
              </div>
              <div>
                <div className="mono-tag">BUSINESS EMAIL</div>
                <div style={{ fontWeight: 700, fontSize: '1.02rem' }}>{CONTACT_INFO.email}</div>
              </div>
            </a>

            <div className="contact-card">
              <div className="contact-icon-box">
                <MapPin size={20} />
              </div>
              <div>
                <div className="mono-tag">STUDIO & HOURS</div>
                <div style={{ fontWeight: 700, fontSize: '1.02rem' }}>{CONTACT_INFO.location}</div>
                <div style={{ display: 'flex', alignItems: 'center', gap: 6, color: 'var(--muted)', fontSize: '0.84rem', marginTop: 2 }}>
                  <Clock size={13} />
                  {CONTACT_INFO.hours}
                </div>
              </div>
            </div>

            {CONTACT_INFO.note && (
              <p style={{ margin: '4px 0 0', color: 'var(--muted)', fontSize: '0.82rem' }}>
                * {CONTACT_INFO.note}
              </p>
            )}
          </div>

          {/* Right: Order / Business Inquiry Form */}
          <div className="contact-form-card">
            {submittedOrder ? (
              <div style={{ display: 'flex', flexDirection: 'column', gap: 18 }}>
                <div style={{ display: 'flex', alignItems: 'center', gap: 12 }}>
                  <CheckCircle2 size={28} color="var(--accent)" />
                  <h3 style={{ margin: 0, fontFamily: 'var(--font-display)', fontSize: '1.4rem' }}>
                    Inquiry Sent!
                  </h3>
                </div>
                <p style={{ margin: 0, color: 'var(--muted)', lineHeight: 1.65 }}>
                  Thank you, <strong style={{ color: 'var(--text)' }}>{submittedOrder.name}</strong>.
                  Your order details have been recorded and our MOVA.ID team will follow up shortly.
                </p>
                <div
                  style={{
                    padding: 18,
                    borderRadius: 14,
                    background: 'var(--surface-2)',
                    border: '1px solid var(--border-strong)',
                    display: 'grid',
                    gap: 8,
                    fontSize: '0.92rem',
                  }}
                >
                  <div>
                    <span className="mono-tag">CONTACT: </span>
                    <strong>{submittedOrder.contact}</strong>
                  </div>
                  <div>
                    <span className="mono-tag">COLOR & SIZE: </span>
                    <strong>
                      {submittedOrder.colorName} — Size {submittedOrder.size}
                    </strong>
                  </div>
                  <div>
                    <span className="mono-tag">NOTE: </span>
                    <span>{submittedOrder.message}</span>
                  </div>
                </div>
                <button type="button" className="btn btn-secondary" onClick={handleReset}>
                  Send Another Message
                </button>
              </div>
            ) : (
              <form onSubmit={handleSubmit} noValidate>
                <div style={{ marginBottom: 20 }}>
                  <h3 style={{ margin: '0 0 6px', fontFamily: 'var(--font-display)', fontSize: '1.35rem' }}>
                    Order & Business Inquiry
                  </h3>
                  <p style={{ margin: 0, color: 'var(--muted)', fontSize: '0.9rem' }}>
                    Selected color &amp; size automatically sync with the color gallery above.
                  </p>
                </div>

                <div className="form-grid">
                  <div className="form-field">
                    <label htmlFor="mova-name" className="form-label">
                      Full Name *
                    </label>
                    <input
                      id="mova-name"
                      type="text"
                      className="form-input"
                      placeholder="e.g. Nadia Putri"
                      value={name}
                      onChange={(e) => setName(e.target.value)}
                      required
                    />
                  </div>

                  <div className="form-field">
                    <label htmlFor="mova-contact" className="form-label">
                      WhatsApp / Email *
                    </label>
                    <input
                      id="mova-contact"
                      type="text"
                      className="form-input"
                      placeholder="+62 812xxxx or email@domain.com"
                      value={contact}
                      onChange={(e) => setContact(e.target.value)}
                      required
                    />
                  </div>

                  <div className="form-field">
                    <label htmlFor="mova-color" className="form-label">
                      Jacket Color
                    </label>
                    <select
                      id="mova-color"
                      className="form-input"
                      value={activeColorId}
                      onChange={(e) => onSelectColor(e.target.value)}
                    >
                      {JACKET_COLORS.map((c) => (
                        <option key={c.id} value={c.id}>
                          {c.name} ({c.tag})
                        </option>
                      ))}
                    </select>
                  </div>

                  <div className="form-field">
                    <label htmlFor="mova-size" className="form-label">
                      Size
                    </label>
                    <select
                      id="mova-size"
                      className="form-input"
                      value={selectedSize}
                      onChange={(e) => onSelectSize(e.target.value)}
                    >
                      {SIZES.map((s) => (
                        <option key={s.label} value={s.label}>
                          Size {s.label} (Chest {s.chest})
                        </option>
                      ))}
                    </select>
                  </div>

                  <div className="form-field full">
                    <label htmlFor="mova-msg" className="form-label">
                      Message / Order Quantity
                    </label>
                    <textarea
                      id="mova-msg"
                      className="form-input form-textarea"
                      placeholder="e.g. Order 2 pcs Obsidian Black size L, or reseller package inquiry..."
                      value={message}
                      onChange={(e) => setMessage(e.target.value)}
                    />
                  </div>
                </div>

                {error && (
                  <p style={{ color: '#e11d48', fontSize: '0.88rem', margin: '12px 0 0' }}>
                    {error}
                  </p>
                )}

                <button
                  type="submit"
                  className="btn btn-primary"
                  style={{ width: '100%', marginTop: 20 }}
                >
                  <Send size={16} />
                  Send Order / Inquiry
                </button>
              </form>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}

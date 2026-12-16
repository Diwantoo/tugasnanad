export default function Footer() {
  return (
    <footer className="footer">
      <div className="container footer-inner">
        <div style={{ display: 'flex', flexDirection: 'column', gap: 4 }}>
          <span className="brand-logo" style={{ fontSize: '1.15rem' }}>
            <span className="brand-dot" />
            MOVA.ID
          </span>
          <span style={{ color: 'var(--muted)', fontSize: '0.84rem' }}>
            Urban Technical Apparel — Engineered for Every Move.
          </span>
        </div>

        <nav className="footer-links" aria-label="Navigasi footer">
          <a href="#home">Home</a>
          <a href="#tentang">Tentang</a>
          <a href="#produk">Produk</a>
          <a href="#warna">Warna</a>
          <a href="#contact">Contact</a>
        </nav>

        <span className="mono-tag">© 2026 MOVA.ID — All Rights Reserved</span>
      </div>
    </footer>
  );
}

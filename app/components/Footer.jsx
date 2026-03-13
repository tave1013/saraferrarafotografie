'use client';
import Link from 'next/link';

export default function Footer() {
  return (
    <footer>
      <div className="footer-top">
        <div>
          <Link href="/" className="footer-logo">Sara Ferrara</Link>
          <p className="footer-tagline">Fotografia food & beverage. Professionalità e sensibilità al servizio della tua attività.</p>
        </div>
        <div className="footer-col">
          <h5>Servizi</h5>
          <Link href="/servizi/social">Fotografia Social</Link>
          <Link href="/servizi/a-360">Servizio A 360°</Link>
          <Link href="/servizi/eventi">Reportage Eventi</Link>
        </div>
        <div className="footer-col">
          <h5>Contatti</h5>
          <a href="mailto:ferrara.sara97@gmail.com">ferrara.sara97@gmail.com</a>
          <a href="https://instagram.com" target="_blank" rel="noreferrer">Instagram</a>
          <a href="https://facebook.com" target="_blank" rel="noreferrer">Facebook</a>
          <Link href="/#contatti">Prenota la call</Link>
        </div>
      </div>
      <div className="footer-bottom">
        <span className="footer-copy">© 2025 Sara Ferrara Fotografia - P.IVA [da inserire]</span>
        <div className="footer-legal">
          <Link href="/privacy-policy">Privacy Policy</Link>
          <Link href="/cookie-policy">Cookie Policy</Link>
        </div>
      </div>
    </footer>
  );
}

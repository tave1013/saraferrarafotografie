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
          <a className="footer-contact-link" href="mailto:ferrara.sara97@gmail.com">
            <span className="contact-icon" aria-hidden="true">
              <svg viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
                <rect x="3" y="5" width="18" height="14" rx="2" stroke="currentColor" strokeWidth="1.8"/>
                <path d="M4 7l8 6 8-6" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round"/>
              </svg>
            </span>
            ferrara.sara97@gmail.com
          </a>
          <a className="footer-contact-link" href="https://instagram.com" target="_blank" rel="noreferrer">
            <span className="contact-icon" aria-hidden="true">
              <svg viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
                <rect x="4" y="4" width="16" height="16" rx="5" stroke="currentColor" strokeWidth="1.8"/>
                <circle cx="12" cy="12" r="3.6" stroke="currentColor" strokeWidth="1.8"/>
                <circle cx="17.2" cy="6.8" r="1.2" fill="currentColor"/>
              </svg>
            </span>
            Instagram
          </a>
          <a className="footer-contact-link" href="https://facebook.com" target="_blank" rel="noreferrer">
            <span className="contact-icon" aria-hidden="true">
              <svg viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
                <path d="M13.5 20v-6.3h2.4l.5-2.7h-2.9V9.5c0-.9.4-1.6 1.7-1.6h1.3V5.5c-.4-.1-1.3-.2-2.4-.2-2.4 0-4 1.5-4 4.2V11H8v2.7h2.1V20h3.4Z" fill="currentColor"/>
              </svg>
            </span>
            Facebook
          </a>
          <a className="footer-contact-link" href="https://www.whatsapp.com/" target="_blank" rel="noreferrer">
            <span className="contact-icon" aria-hidden="true">
              <svg viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
                <path d="M12 4.2a7.8 7.8 0 0 0-6.8 11.6L4.3 20l4.4-1.1A7.8 7.8 0 1 0 12 4.2Z" stroke="currentColor" strokeWidth="1.8" strokeLinejoin="round"/>
                <path d="M9.3 9.5c.2-.4.4-.4.7-.4h.6c.2 0 .4 0 .5.3l.7 1.7c.1.2.1.4 0 .6l-.4.6c-.1.1-.2.3 0 .5.3.6.9 1.2 1.5 1.5.2.1.3 0 .5 0l.6-.4c.2-.1.4-.1.6 0l1.7.7c.3.1.3.3.3.5v.6c0 .3-.1.5-.4.7-.4.3-1 .5-1.6.4-1.2-.2-2.8-1-4-2.2-1.2-1.2-2-2.8-2.2-4-.1-.6.1-1.2.4-1.6Z" fill="currentColor"/>
              </svg>
            </span>
            WhatsApp
          </a>
          <Link className="footer-contact-link" href="/#contatti">
            <span className="contact-icon" aria-hidden="true">
              <svg viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
                <rect x="4" y="5" width="16" height="15" rx="2" stroke="currentColor" strokeWidth="1.8"/>
                <path d="M8 3.8v2.4M16 3.8v2.4M8 11h8M8 15h5" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round"/>
              </svg>
            </span>
            Prenota la call
          </Link>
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

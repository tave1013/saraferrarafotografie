'use client';

import { useState, useEffect, useRef } from 'react';
import Link from 'next/link';
import Image from 'next/image';
import './styles/sara.css';

// ─── DATI (modifica qui testi, clienti, recensioni ecc.) ─────────────────────

const CLIENTS = [
  'Mare di Vino',
  'Osteria Italia',
  'Ristorante Ponte Sesia',
];

const SERVICES = [
  {
    num: '01', icon: '📱', tag: 'Contenuti Social', name: 'Fotografia Social',
    desc: "Immagini coerenti e costanti per Instagram, Facebook e Google. Scatto mese per mese per mantenere la tua comunicazione sempre fresca e professionale.",
    link: 'Scopri come funziona',
    href: '/servizi/social',
  },
  {
    num: '02', icon: '✨', tag: 'Il pacchetto completo', name: 'A 360°',
    desc: "Il servizio ideale se stai aprendo o rinnovando. Portfolio completo, immagini per tutti i canali, shooting dell'ambiente e dei piatti. Tutto in un'unica sessione strategica.",
    link: 'Scopri il pacchetto completo',
    href: '/servizi/a-360',
  },
  {
    num: '03', icon: '🥂', tag: 'Reportage', name: 'Racconta il tuo evento',
    desc: "Serate speciali, lanci di prodotto, inaugurazioni. Documento ogni momento importante della tua attività con discrezione e occhio professionale.",
    link: 'Racconta il tuo evento',
    href: '/servizi/eventi',
  },
];

const PORTFOLIO_ITEMS = [
  { large: true,  src: '/foto/1.webp',  alt: 'Tavola apparecchiata in ristorante', client: 'Ristorante Ponte Sesia', type: 'Servizio mensile social' },
  { large: false, src: '/foto/2.webp',  alt: 'Dettaglio bicchieri e vino',          client: 'Cantina XYZ',            type: 'A 360°' },
  { large: false, src: '/foto/3.webp',  alt: 'Piatto gourmet in primo piano',       client: 'Ristorante ABC',         type: 'Shooting piatti' },
  { large: false, src: '/foto/4.webp',  alt: 'Momento di evento serale',            client: 'Evento serale',          type: 'Reportage' },
  { large: false, src: '/foto/5.webp',  alt: 'Angolo caffetteria e ambiente',       client: 'Caffè Moderno',          type: 'Branding visivo' },
];

const CAROUSEL_ITEMS = [
  { src: '/foto/6.webp', alt: 'Calice di vino in sala',          client: 'Ristorante Ponte Sesia', title: 'Shooting mensile social',   desc: "Contenuti fotografici mensili per mantenere coerenza sui social. Aumento del 40% nell'engagement dopo 3 mesi." },
  { src: '/foto/7.webp', alt: 'Piatto del nuovo menù',           client: 'Osteria Italia',         title: 'Lancio nuovo menù',         desc: "Servizio completo in occasione del lancio stagionale. Foto piatti, ambiente e personale per comunicazione integrata." },
  { src: '/foto/8.webp', alt: 'Dettaglio ambiente del locale',   client: 'Mare di Vino',           title: 'Identità visiva completa',  desc: "Da zero a portfolio completo. Shooting di 2 giorni che ha ridefinito l'immagine della struttura online." },
  { src: '/foto/9.webp', alt: 'Cocktail in controluce',          client: 'Ristorante Ponte Sesia', title: 'Apertura nuovo locale',     desc: "Servizio A 360° in occasione dell'apertura. Ambiente, cocktail, personale e evento inaugurale." },
  { src: '/foto/10.webp',alt: 'Pizza appena servita al tavolo',  client: 'Osteria Italia',         title: 'Restyling social',          desc: "Rifacimento completo dell'identità Instagram. Nuova palette visiva e shooting mensile." },
];

const REVIEWS = [
  {
    init: 'S',
    name: 'Sophia, Milano Guida',
    text: 'Sara è una vera professionista del settore. Ha la capacità straordinaria di rendere protagoniste le persone che fotografa, come se scomparisse dalla scena per lasciare spazio ai veri soggetti. Il suo talento sta nel catturare l’essenza degli attimi senza sovrapporsi, rendendo ogni scatto autentico ed emozionante.'
  },
  {
    init: 'M',
    name: 'Martina, Vinhood',
    text: 'Professionale, puntuale e disponibile! Abbiamo lavorato molto bene con Sara e il lavoro finale è stato proprio quello che ci aspettavamo.'
  },
  {
    init: 'S',
    name: 'Salvatore, Mare di Vino',
    text: 'Veramente molto brava. Ha capito subito lo stile desiderato e il risultato è stato veramente fantastico. Grande professionista!!!'
  },
];

const FAQS = [
  {
    q: 'Quante foto ricevo dopo il servizio?',
    a: "Non lavoro con un numero fisso, lavoro con una selezione attenta. Il mio obiettivo è consegnarti un set di immagini varie e differenziate, pensate per coprire ogni esigenza: feed, Stories, sito, locandine. Avere contenuti diversificati è quello che mantiene la tua comunicazione dinamica, coerente e sempre fresca nel tempo."
  },
  {
    q: 'In quanto tempo consegni le foto?',
    a: "Generalmente entro due settimane dallo shooting. Nei periodi più intensi, al massimo entro un mese. Ricevi tutto in formato digitale, ottimizzato e pronto per essere pubblicato, senza che tu debba fare nient'altro."
  },
  {
    q: 'Realizzi anche video?',
    a: "Mi occupo principalmente di fotografia, ma se il progetto lo richiede posso affiancare alla parte fotografica brevi video con montaggio essenziale. Se hai esigenze video più articolate, raccontamelo durante la call: ho collaboratori videomaker che posso consigliarti in base al tipo di progetto."
  },
  {
    q: 'Ti occupi anche di Social Media Management?',
    a: 'No, mi concentro su quello che so fare meglio: organizzare e realizzare servizi fotografici di qualità. Se hai bisogno anche di gestione social, posso metterti in contatto con Social Media Manager fidate con cui collaboro regolarmente.'
  },
  {
    q: 'In quali zone lavori?',
    a: 'Sono basata in Brianza e opero principalmente nelle province di Milano, Monza, Como, Lecco e Varese. Mi trovi dove ti serve.'
  },
  {
    q: 'Sei disponibile per trasferte?',
    a: 'Sì, sono disponibile per trasferte nel Nord Italia. Se la tua attività si trova fuori dalle province abituali, scrivimi: valutiamo insieme come organizzare tutto nel modo migliore.'
  },
];

// ─── COMPONENTE ──────────────────────────────────────────────────────────────

export default function HomePage() {
  const [mobileNavOpen, setMobileNavOpen] = useState(false);
  const [openFaq, setOpenFaq]             = useState(null);
  const carouselWrapRef                    = useRef(null);
  const trackRef                           = useRef(null);
  const loopedCarouselItems                = [...CAROUSEL_ITEMS, ...CAROUSEL_ITEMS, ...CAROUSEL_ITEMS];

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => entries.forEach((e) => { if (e.isIntersecting) e.target.classList.add('visible'); }),
      { threshold: 0.1 }
    );
    document.querySelectorAll('.fade-up').forEach((el) => observer.observe(el));
    return () => observer.disconnect();
  }, []);

  const scrollTo = (id) => {
    setMobileNavOpen(false);
    document.getElementById(id)?.scrollIntoView({ behavior: 'smooth' });
  };

  useEffect(() => {
    const wrap = carouselWrapRef.current;
    const track = trackRef.current;
    if (!wrap || !track) return;

    const centerOnMiddleSet = () => {
      const singleSetWidth = track.scrollWidth / 3;
      if (singleSetWidth > 0) wrap.scrollLeft = singleSetWidth;
    };

    const id = requestAnimationFrame(centerOnMiddleSet);
    window.addEventListener('resize', centerOnMiddleSet);
    return () => {
      cancelAnimationFrame(id);
      window.removeEventListener('resize', centerOnMiddleSet);
    };
  }, []);

  useEffect(() => {
    const wrap = carouselWrapRef.current;
    const track = trackRef.current;
    if (!wrap || !track) return;

    let rafId = null;
    const handleLoopingScroll = () => {
      if (rafId) cancelAnimationFrame(rafId);
      rafId = requestAnimationFrame(() => {
        const singleSetWidth = track.scrollWidth / 3;
        if (!singleSetWidth) return;

        if (wrap.scrollLeft <= singleSetWidth * 0.5) {
          wrap.scrollLeft += singleSetWidth;
        } else if (wrap.scrollLeft >= singleSetWidth * 1.5) {
          wrap.scrollLeft -= singleSetWidth;
        }
      });
    };

    wrap.addEventListener('scroll', handleLoopingScroll, { passive: true });
    return () => {
      wrap.removeEventListener('scroll', handleLoopingScroll);
      if (rafId) cancelAnimationFrame(rafId);
    };
  }, []);

  const moveCarousel = (dir) => {
    const wrap = carouselWrapRef.current;
    const track = trackRef.current;
    if (!wrap || !track) return;

    const cards = track.querySelectorAll('.carousel-card');
    if (!cards.length) return;

    const cardGap = parseFloat(window.getComputedStyle(track).gap || '24') || 24;
    const step = cards[0].offsetWidth + cardGap;

    wrap.scrollBy({ left: dir * step, behavior: 'smooth' });
  };

  return (
    <>
      {/* ── NAV ── */}
      <nav className="nav">
        <a href="#" className="nav-logo">Sara Ferrara</a>
        <ul className="nav-links">
          {[['about','Chi sono'],['servizi','Servizi'],['casi-studio','Casi studio'],['contatti','Contatti']].map(([id, label]) => (
            <li key={id}><a onClick={() => scrollTo(id)}>{label}</a></li>
          ))}
        </ul>
        <button className="nav-cta" onClick={() => scrollTo('contatti')}>Prenota la call</button>
        <button className="hamburger" onClick={() => setMobileNavOpen(!mobileNavOpen)}>
          <span /><span /><span />
        </button>
      </nav>

      {/* ── MOBILE NAV ── */}
      <div className={`mobile-nav ${mobileNavOpen ? 'open' : ''}`}>
        {[['about','Chi sono'],['servizi','Servizi'],['casi-studio','Casi studio'],['contatti','Prenota chiamata gratuita']].map(([id, label]) => (
          <a key={id} onClick={() => scrollTo(id)}>{label}</a>
        ))}
      </div>

      {/* ── HERO ── */}
      <section className="hero">
        <div className="hero-text fade-up">
          <div className="hero-eyebrow">Fotografia Food & Beverage</div>
          <div className="urgency-badge">
            <span className="urgency-dot" />
            Solo 2 posti disponibili questo mese
          </div>
          <h1 className="hero-title">
            Le tue foto<br />devono far<br /><em>vendere,</em><br />non solo piacere.
          </h1>
          <p className="hero-sub">
            Trasformo la tua identità visiva in un racconto autentico che parla davvero al tuo pubblico e porta clienti.
          </p>
          <div className="hero-btns">
            <button className="btn-primary" onClick={() => scrollTo('contatti')}>Prenota chiamata gratuita</button>
            <button className="btn-ghost"   onClick={() => scrollTo('portfolio')}>Vedi il portfolio</button>
          </div>
        </div>

        <div className="hero-image">
          <div className="hero-photo-wrap">
            {/*
              PER AGGIUNGERE LA FOTO REALE:
              1. Metti la foto in /public/images/hero.jpg
              2. Sostituisci il div sotto con:
              <Image src="/images/hero.jpg" alt="Sara Ferrara" fill style={{ objectFit: 'cover' }} priority />
              e importa: import Image from 'next/image';
            */}
            <div className="photo-placeholder" style={{ background: 'linear-gradient(160deg, #D4A5A5 0%, #8B3A3A 100%)' }}>
              <div className="ph-icon">📷</div>
              Inserisci qui<br />la tua foto principale
            </div>
          </div>
          <div className="stats-row">
            {[['5+','Anni esperienza'],['80+','Clienti soddisfatti'],['100%','Food & Beverage']].map(([n, l]) => (
              <div key={l} className="stat-item">
                <span className="stat-num">{n}</span>
                <span className="stat-label">{l}</span>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── LOGOS ── */}
      <div className="logos-bar">
        <span className="logos-label">Hanno lavorato con me</span>
        {CLIENTS.map((c) => <span key={c} className="logo-item">{c}</span>)}
      </div>

      {/* ── ABOUT ── */}
      <section className="about" id="about">
        <div className="about-image-wrap fade-up">
          <div className="about-photo">
            {/* Foto: /public/images/about.jpg → <Image src="/images/about.jpg" alt="Sara" fill style={{objectFit:'cover'}} /> */}
            <div className="photo-placeholder" style={{ background: 'linear-gradient(160deg, #C4A0A0 0%, #7A3030 100%)' }}>
              <div className="ph-icon">🍷</div>
              Foto di Sara<br />in azione
            </div>
          </div>
          <div className="about-accent" />
          <div className="about-quote">"Sensibile ai tuoi obiettivi."</div>
        </div>

        <div className="about-text fade-up">
          <div className="section-eyebrow">Chi sono</div>
          <h2 className="section-title">Non sono solo<br />una fotografa.<br /><em>Sono la tua alleata.</em></h2>
          <br />
          <p>Ciao, mi chiamo Sara! Sono una fotografa specializzata nel settore <strong>food & beverage</strong>.</p>
          <p>Grazie ai miei servizi, aiuto <strong>attività</strong> e <strong>liberi professionisti</strong> a trasformare ciò che fanno in un <strong>racconto visivo coerente e riconoscibile</strong>, attraverso <strong>percorsi personalizzati</strong> che raccontano l'anima del locale, ne esprimono il carattere e traducono la loro identità in <strong>immagini che parlano davvero al pubblico</strong>.</p>
          <div className="about-btns">
            <button className="btn-primary" onClick={() => scrollTo('contatti')}>Parliamo del tuo progetto</button>
          </div>
        </div>
      </section>

      {/* ── SERVICES ── */}
      <section className="services" id="servizi">
        <div className="services-header">
          <div>
            <div className="section-eyebrow">Cosa faccio</div>
            <h2 className="section-title services-title">
              <span className="services-title-line1">Servizi pensati per far</span><br />
              <span><em>crescere</em> la tua attività.</span>
            </h2>
          </div>
          <button className="btn-primary" style={{ alignSelf: 'flex-end' }} onClick={() => scrollTo('contatti')}>
            Richiedi un preventivo
          </button>
        </div>
        <div className="services-grid fade-up">
          {SERVICES.map((s) => (
            <Link key={s.num} href={s.href} className="service-card">
              <div className="service-num">{s.num}</div>
              <div className="service-icon">{s.icon}</div>
              <div className="service-tagline">{s.tag}</div>
              <h3 className="service-name">{s.name}</h3>
              <p className="service-desc">{s.desc}</p>
              <span className="service-link">
                {s.link} <span className="service-arrow">→</span>
              </span>
            </Link>
          ))}
        </div>
      </section>

      {/* ── PORTFOLIO ── */}
      <section className="portfolio" id="portfolio">
        <div className="portfolio-header">
          <div>
            <div className="section-eyebrow">Galleria</div>
            <h2 className="section-title">Ogni immagine<br />racconta una <em>storia.</em></h2>
          </div>
        </div>
        <div className="portfolio-grid fade-up">
          {PORTFOLIO_ITEMS.map((item, i) => (
            <div key={i} className={`portfolio-item ${item.large ? 'large' : ''}`}>
              <div className="portfolio-ph">
                <Image
                  src={item.src}
                  alt={item.alt}
                  fill
                  sizes="(max-width: 900px) 100vw, 33vw"
                  style={{ objectFit: 'cover' }}
                />
              </div>
              <div className="portfolio-overlay">
                <div className="portfolio-overlay-text">
                  <h4>{item.client}</h4>
                  <p>{item.type}</p>
                </div>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* ── CAROUSEL ── */}
      <section className="carousel-section" id="casi-studio">
        <div className="carousel-header">
          <div className="section-eyebrow">Casi studio</div>
          <h2 className="section-title">Quello che ho fatto<br />per i miei <em>clienti.</em></h2>
        </div>
        <div className="carousel-track-wrap" ref={carouselWrapRef}>
          <div className="carousel-track" ref={trackRef}>
            {loopedCarouselItems.map((c, i) => (
              <div key={`${c.src}-${i}`} className="carousel-card">
                <div className="carousel-img">
                  <Image
                    src={c.src}
                    alt={c.alt}
                    fill
                    sizes="(max-width: 900px) 100vw, 33vw"
                    style={{ objectFit: 'cover' }}
                  />
                </div>
                <div className="carousel-body">
                  <div className="carousel-client">{c.client}</div>
                  <h4 className="carousel-title">{c.title}</h4>
                  <p className="carousel-desc">{c.desc}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
        <div className="carousel-controls">
          <button className="carousel-btn" onClick={() => moveCarousel(-1)}>←</button>
          <button className="carousel-btn" onClick={() => moveCarousel(1)}>→</button>
        </div>
      </section>

      {/* ── REVIEWS ── */}
      <section className="reviews" id="recensioni">
        <div className="section-eyebrow">Testimonianze</div>
        <h2 className="section-title">Cosa dicono<br />di me i <em>clienti.</em></h2>
        <div className="reviews-grid fade-up">
          {REVIEWS.map((r, i) => (
            <div key={i} className="review-card">
              <div className="review-stars">★★★★★</div>
              <p className="review-text">{r.text}</p>
              <div className="review-author">
                <div className="review-avatar">{r.init}</div>
                <div>
                  <div className="review-name">{r.name}</div>
                  <div className="review-role">{r.role}</div>
                </div>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* ── HOW I WORK ── */}
      <section className="how" id="come-lavoro">
        <div className="section-eyebrow">Il mio processo</div>
        <h2 className="section-title">Come lavoro con <em>te.</em></h2>
        <div className="steps fade-up">
          {[
            { n: '1', title: 'Call conoscitiva',   desc: '30 minuti gratuiti per capire il tuo progetto, i tuoi obiettivi e cosa stai cercando. Senza impegno.' },
            { n: '2', title: 'Piano fotografico',  desc: 'Costruiamo insieme il piano editoriale e lo shooting su misura per la tua attività e i tuoi canali.' },
            { n: '3', title: 'Consegna materiale', desc: 'Ricevi le foto lavorate, ottimizzate per ogni piattaforma, pronte da pubblicare. Senza pensieri.' },
          ].map((s) => (
            <div key={s.n} className="step">
              <div className="step-num">{s.n}</div>
              <h4 className="step-title">{s.title}</h4>
              <p className="step-desc">{s.desc}</p>
            </div>
          ))}
        </div>
      </section>

      {/* ── FAQ ── */}
      <section className="faq" id="faq">
        <div className="section-eyebrow">FAQ</div>
        <h2 className="section-title">Domande <em>frequenti.</em></h2>
        <div className="faq-grid fade-up">
          {[FAQS.slice(0, 3), FAQS.slice(3)].map((group, g) => (
            <div key={g}>
              {group.map((f, i) => {
                const idx = g * 3 + i;
                return (
                  <div key={idx} className="faq-item" onClick={() => setOpenFaq(openFaq === idx ? null : idx)}>
                    <div className="faq-q">
                      {f.q}
                      <span className={`faq-icon ${openFaq === idx ? 'open' : ''}`}>+</span>
                    </div>
                    <div className={`faq-a ${openFaq === idx ? 'open' : ''}`}>{f.a}</div>
                  </div>
                );
              })}
            </div>
          ))}
        </div>
      </section>

      {/* ── CTA ── */}
      <section className="cta-strip" id="contatti">
        <div className="cta-urgency">
          <span className="urgency-dot" />
          Solo 2 posti disponibili questo mese
        </div>
        <h2 className="cta-title">Pronta a far parlare<br />la tua attività?</h2>
        <p className="cta-sub">
          Prenota la tua call conoscitiva gratuita di 30 minuti. Capiamo insieme cosa ti serve e costruiamo il percorso giusto per te.
        </p>
        <a href="https://calendly.com/sara-ferrara" className="btn-white">
          Prenota chiamata gratuita →
        </a>
      </section>

      {/* ── FOOTER ── */}
      <footer>
        <div className="footer-top">
          <div>
            <a href="#" className="footer-logo">Sara Ferrara</a>
            <p className="footer-tagline">Fotografia food & beverage. Professionalità e sensibilità al servizio della tua attività.</p>
          </div>
          <div className="footer-col">
            <h5>Servizi</h5>
            <a onClick={() => scrollTo('servizi')}>Fotografia Social</a>
            <a onClick={() => scrollTo('servizi')}>Servizio A 360°</a>
            <a onClick={() => scrollTo('servizi')}>Reportage Eventi</a>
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
            <a className="footer-contact-link" onClick={() => scrollTo('contatti')}>
              <span className="contact-icon" aria-hidden="true">
                <svg viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
                  <rect x="4" y="5" width="16" height="15" rx="2" stroke="currentColor" strokeWidth="1.8"/>
                  <path d="M8 3.8v2.4M16 3.8v2.4M8 11h8M8 15h5" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round"/>
                </svg>
              </span>
              Prenota la call
            </a>
          </div>
        </div>
        <div className="footer-bottom">
          <span className="footer-copy">© 2025 Sara Ferrara Fotografia - P.IVA [da inserire]</span>
          <div className="footer-legal">
            <a href="/privacy-policy">Privacy Policy</a>
            <a href="/cookie-policy">Cookie Policy</a>
          </div>
        </div>
      </footer>
    </>
  );
}

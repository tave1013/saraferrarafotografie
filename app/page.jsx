'use client';

import { useState, useEffect, useRef } from 'react';
import Link from 'next/link';
import Image from 'next/image';
import './styles/sara.css';

// ─── DATI (modifica qui testi, clienti, recensioni ecc.) ─────────────────────

const CLIENTS = [
  'Don ferrante Hotel',
  'Don ferrante Ristorante',
  'MareDiVino',
  'Osteria Italia',
  'PizzArt',
  'Ponte sesia',
  'Tyver',
];

const SERVICES = [
  {
    num: '01', icon: '📱', tag: 'Contenuti Social', name: 'Fotografia Social',
    desc: "Contenuti fotografici programmati ogni 1 o 2 mesi per mantenere coerente e costante la tua comunicazione social. Scatti mirati, organizzati, pronti per essere pubblicati.",
    name: 'Shot dopo Shot',
    link: 'Scopri come funziona',
    href: '/servizi/social',
  },
  {
    num: '02', icon: '✨', tag: 'Il pacchetto completo', name: 'A 360°',
    desc: "Uno shooting completo per costruire un archivio di immagini che racconta la tua attività a tutto tondo. Dall'atmosfera ai piatti, dai dettagli all'identità.",
    name: 'Il Menu Degustazione',
    accent: true,
    link: 'Scopri il pacchetto completo',
    href: '/servizi/a-360',
  },
  {
    num: '03', icon: '🥂', tag: 'Reportage', name: 'Racconta il tuo evento',
    desc: "Un evento dura poche ore. Le immagini restano per sempre. Documento ogni momento speciale con discrezione e occhio professionale.",
    name: 'I Brindisi',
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
  { 
    slug: 'shooting-mensile-social-ponte-sesia',
    src: '/foto/Ponte-sesia-4.webp', alt: 'Ponte Sesia - cover',          client: 'Ponte sesia', title: 'Shooting mensile social',   
    desc: "Contenuti fotografici mensili per mantenere coerenza sui social. Aumento del 40% nell'engagement dopo 3 mesi.",
    heroText: "Contenuti freschi ogni mese per mantenere il tuo profilo social vivo e coerente. Abbiamo aumentato l'engagement del 40% in 3 mesi.",
    fullDesc: "Un ristorante bella costruito ha bisogno di una comunicazione costante. Grazie a shooting mensili programmati, il Ristorante Ponte Sesia mantiene il suo profilo social sempre fresco e riconoscibile.",
    gallery: ['/foto/Ponte-sesia-1.webp','/foto/Ponte-sesia-2.webp','/foto/Ponte-sesia-3.webp'],
    testimonial: { init: 'M', name: 'Marco, Ristorante Ponte Sesia', rating: 5, text: 'Sara è stata fantastica. Ogni mese arrivano foto perfette per i nostri social, senza stress. Il nostro engagement è cresciuto veramente tanto.' }
  },
  { 
    slug: 'identita-visiva-mare-di-vino',
    src: '/foto/Mare Divino-1.webp', alt: 'Mare Divino - cover', client: 'Mare Divino', title: 'Identità visiva completa',
    desc: "Da zero a portfolio completo. Shooting di 2 giorni che ha ridefinito l'immagine della struttura online.",
    heroText: "Da zero a identità visiva completa in 2 giorni di shooting intenso.",
    fullDesc: "Mare di Vino stava aprendo e aveva bisogno di un'identità visiva forte da zero. Due giorni di shooting strategico hanno prodotto un portfolio completo utilizzabile su tutti i canali.",
    gallery: [
      '/foto/Mare Divino-1.webp',
      '/foto/Mare Divino-2.webp',
      '/foto/Mare Divino-3.webp',
      '/foto/Mare Divino-4.webp'
    ],
    testimonial: { init: 'V', name: 'Valentina, Mare di Vino', rating: 5, text: 'Abbiamo potuto aprire con una comunicazione professionale da subito. Tutte le foto erano pronte, coerenti, e rispecchiavano davvero lo stile del nostro locale. Grazie Sara!' }
  },
  
  { 
    slug: 'restyling-social-osteria',
    src: '/foto/10.webp',alt: 'Pizza appena servita al tavolo',  client: 'Osteria Italia',         title: 'Restyling social',          
    desc: "Rifacimento completo dell'identità Instagram. Nuova palette visiva e shooting mensile.",
    heroText: "Restyling totale: nuova palette, nuovi contenuti, nuovo engagement.",
    fullDesc: "Osteria Italia aveva bisogno di una svolta sul suo profilo Instagram. Abbiamo ripensato completamente l'identità visiva con una nuova palette colore e contenuti freschi programmati mensilmente.",
    gallery: ['/foto/10.webp', '/foto/3.webp', '/foto/7.webp', '/foto/2.webp'],
    testimonial: { init: 'E', name: 'Erica, Social Manager Osteria', rating: 5, text: 'Il cambio di look è stato immediato e positivo. I followers hanno reagito bene, i like sono aumentati e soprattutto sembra che il brand respiri.' }
  },
  { 
    slug: 'don-ferrante-hotel',
    src: '/foto/Don-ferrante-hotel-14.webp', alt: 'Don Ferrante Hotel - cover', client: 'Don ferrante Hotel', title: 'Hospitality e immagine',
    desc: 'Servizio fotografico per struttura ricettiva, immagini per sito e canali.',
    heroText: 'Immagini che raccontano l\'accoglienza e il carattere dell\'hotel.',
    fullDesc: 'Servizio per hotel: camere, ambienti comuni e dettagli per comunicazione web e adv.',
    gallery: ['/foto/Don-ferrante-hotel-14.webp', '/foto/Don-ferrante-hotel-1.webp', '/foto/Don-ferrante-hotel-2.webp'],
    testimonial: { init: 'D', name: 'Don Ferrante Team', rating: 5, text: 'Fotografie che hanno valorizzato la struttura.' }
  },
  { 
    slug: 'don-ferrante-ristorante',
    src: '/foto/Don-ferrante-ristorante-10.webp', alt: 'Don Ferrante Ristorante - cover', client: 'Don ferrante Ristorante', title: 'Menu e storytelling',
    desc: 'Shooting per ristorante: piatti, chef e atmosfera per il lancio del menu.',
    heroText: 'Raccontare il menu attraverso immagini che invogliano.',
    fullDesc: 'Servizio fotografico mirato al lancio del nuovo menu e al materiale per i social.',
    gallery: ['/foto/Don-ferrante-ristorante-10.webp', '/foto/Don-ferrante-ristorante-3.webp'],
    testimonial: { init: 'F', name: 'Francesco, Don Ferrante', rating: 5, text: 'Immagini perfette per il nostro rilancio.' }
  },
  {
    slug: 'pizzart',
    src: '/foto/Pizzart-8.webp', alt: 'PizzArt - cover', client: 'PizzArt', title: 'Street to table',
    desc: 'Servizio per pizzeria con focus su dettaglio e impiattamento.',
    heroText: 'Foto che esaltano la materia prima e il servizio.',
    fullDesc: 'Shooting dedicato a pizzerie e locali informali con contenuti per social e menù.',
    gallery: ['/foto/Pizzart-8.webp', '/foto/Pizzart-1.webp', '/foto/Pizzart-2.webp', '/foto/Pizzart-3.webp', '/foto/Pizzart-4.webp'],
    testimonial: { init: 'P', name: 'Piero, PizzArt', rating: 5, text: 'Nuovi contenuti che funzionano subito.' }
  },
  {
    slug: 'tyver',
    src: '/foto/Tyver-1.webp', alt: 'Tyver - cover', client: 'Tyver', title: 'Identità e immagine',
    desc: 'Servizio completo per definire l\'identità visiva del locale.',
    heroText: 'Costruiamo insieme un linguaggio fotografico distintivo.',
    fullDesc: 'Shooting strategico pensato per comunicazione integrata e materiali promozionali.',
    gallery: ['/foto/Tyver-1.webp', '/foto/Tyver-2.webp', '/foto/Tyver-3.webp', '/foto/Tyver-4.webp'],
    testimonial: { init: 'T', name: 'Team Tyver', rating: 5, text: 'Risultati concreti nella comunicazione.' }
  },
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
    q: 'In quali zone lavori e sei disponibile per trasferte?',
    a: 'Sono basata in Brianza e opero principalmente nelle province di Milano, Monza, Como, Lecco e Varese. Sono disponibile per trasferte nel Nord Italia: se la tua attività si trova fuori da queste zone, scrivimi e valutiamo insieme come organizzare tutto nel modo migliore.'
  },
  {
    q: 'Come devo prepararmi per il giorno dello shooting?',
    a: 'Non devi preoccuparti di niente, ci penso io. Prima dello shooting ti spiego esattamente cosa fare sulla base del servizio che abbiamo costruito insieme. In generale è utile che il locale sia in ordine e che ci sia qualcuno disponibile ad affiancarmi durante la giornata. Per il resto, arrivo preparata e con un piano chiaro: tutto quello che devi fare è essere te stesso.'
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
    document.documentElement.classList.add('js');

    const observer = new IntersectionObserver(
      (entries) => entries.forEach((e) => { if (e.isIntersecting) e.target.classList.add('visible'); }),
      { threshold: 0.1 }
    );
    document.querySelectorAll('.fade-up').forEach((el) => observer.observe(el));
    return () => {
      observer.disconnect();
      document.documentElement.classList.remove('js');
    };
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
        {(() => {
          const allowed = [
            'Don ferrante Hotel',
            'MareDiVino',
            'Osteria Italia',
            'PizzArt',
            'Ponte sesia',
            'Tyver',
          ];
          return allowed.map((c) => <span key={c} className="logo-item">{c}</span>);
        })()}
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
          <p>Ciao, mi chiamo <strong>Sara</strong>! Sono una <strong>fotografa specializzata nel settore food & beverage</strong>. Sono cresciuta in una famiglia in cui il cibo era cultura, tradizione e identità: quella curiosità mi accompagna in ogni locale che fotografo. Ho studiato all'<strong>Accademia di Brera</strong>, mi sono formata in fotografia professionale e ho approfondito il <strong>marketing digitale</strong> perché capire la comunicazione cambia il modo in cui si scatta.</p>

          <p><strong>Le mie foto non devono solo essere belle. Devono funzionare.</strong> Quando arrivo con la macchina fotografica non sei solo un cliente: sei un'attività con una <strong>storia da raccontare</strong> e un pubblico da conquistare.</p>

          <p>Aiuto ristoranti, locali e liberi professionisti a trasformare la loro identità in <strong>immagini coerenti e riconoscibili</strong>, che parlano alle persone giuste e portano <strong>risultati concreti</strong>.</p>
          <div className="about-btns">
            <button className="btn-primary" onClick={() => scrollTo('contatti')}>Parlami della tua attività</button>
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
            <Link key={s.num} href={s.href} className={`service-card ${s.accent ? 'service-card--accent' : ''}`}>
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
                  className="portfolio-img"
                />
              </div>
              <div className="portfolio-overlay" />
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
              <Link 
                key={`${c.src}-${i}`} 
                href={`/casi-studio/${c.slug}`}
                className="carousel-card"
              >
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
              </Link>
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

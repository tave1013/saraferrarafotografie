'use client';

import Link from 'next/link';
import Image from 'next/image';
import Nav from '../../components/Nav';
import Footer from '../../components/Footer';
import '../../styles/sara.css';
import '../../styles/case-study.css';

// Dati caso studio (sincronizzato con page.jsx)
const CASE_STUDIES_DATA = [
  { 
    slug: 'shooting-mensile-social-ponte-sesia',
    client: 'Ristorante Ponte Sesia', 
    title: 'Shooting mensile social',   
    heroText: "Contenuti freschi ogni mese per mantenere il tuo profilo social vivo e coerente. Abbiamo aumentato l'engagement del 40% in 3 mesi.",
    fullDesc: "Un ristorante bella costruito ha bisogno di una comunicazione costante. Grazie a shooting mensili programmati, il Ristorante Ponte Sesia mantiene il suo profilo social sempre fresco e riconoscibile.",
    painPoints: [
      'Pubblicazioni discontinue e feed poco coerente nel tempo.',
      'Pochi contenuti verticali utili per Reels e Stories.',
      'Difficoltà nel raccontare atmosfera e qualità del locale.',
    ],
    solutionTitle: 'La strategia che abbiamo applicato',
    solutionText:
      'Abbiamo impostato uno shooting ricorrente con piano contenuti condiviso: piatti, sala, dettagli e momenti reali del servizio. Così ogni uscita social aveva già materiale pronto, coerente e pubblicabile subito.',
    metrics: [
      ['+40%', 'Engagement'],
      ['3 mesi', 'Tempo risultati'],
      ['100%', 'Contenuti su misura'],
    ],
    gallery: [
      '/foto/Ponte-sesia-4.webp',
      '/foto/Ponte-sesia-1.webp',
      '/foto/Ponte-sesia-2.webp',
      '/foto/Ponte-sesia-3.webp',
      '/foto/Ponte-sesia-5.webp',
      '/foto/Ponte-sesia-6.webp',
      '/foto/Ponte-sesia-7.webp',
      '/foto/Ponte-sesia-8.webp',
      '/foto/Ponte-sesia-9.webp',
      '/foto/Ponte-sesia-10.webp',
      '/foto/Ponte-sesia-11.webp',
      '/foto/Ponte-sesia-12.webp',
      '/foto/Ponte-sesia-13.webp',
      '/foto/Ponte-sesia-14.webp',
      '/foto/Ponte-sesia-15.webp'
    ],
    testimonial: { init: 'M', name: 'Marco, Ristorante Ponte Sesia', rating: 5, text: 'Sara è stata fantastica. Ogni mese arrivano foto perfette per i nostri social, senza stress. Il nostro engagement è cresciuto veramente tanto.' }
  },
  { 
    slug: 'lancio-nuovo-menu-osteria',
    client: 'Osteria Italia',
    title: 'Lancio nuovo menù',
    heroText: "Lancio stagionale: piatti protagonisti, ambiente valorizzato, comunicazione integrata.",
    fullDesc: "Quando Osteria Italia ha deciso di lanciare il nuovo menù stagionale, serviva comunicarlo con stile. Abbiamo fotografato ogni piatto, l'ambiente e il team, creando una storia visiva coerente.",
    painPoints: [
      'Nuovo menù da lanciare in tempi rapidi.',
      'Mancanza di immagini coordinate per tutti i canali.',
      'Bisogno di comunicare novità e identità del locale insieme.',
    ],
    solutionTitle: 'Come abbiamo strutturato il lavoro',
    solutionText:
      'Abbiamo creato un servizio completo: hero shots dei piatti, immagini ambientali e contenuti lifestyle. In questo modo il lancio è stato uniforme tra social, sito e materiali promozionali.',
    metrics: [
      ['1 lancio', 'Comunicazione integrata'],
      ['360°', 'Copertura visuale'],
      ['0 stress', 'Gestione contenuti'],
    ],
    gallery: [
      '/foto/Osteria-italia-1.webp',
      '/foto/Osteria-italia-2.webp',
      '/foto/Osteria-italia-3.webp',
      '/foto/Osteria-italia-4.webp',
      '/foto/Osteria-italia-5.webp',
      '/foto/Osteria-italia-6.webp',
      '/foto/Osteria-italia-7.webp',
      '/foto/Osteria-italia-8.webp',
      '/foto/Osteria-italia-9.webp',
      '/foto/Osteria-italia-10.webp',
      '/foto/Osteria-italia-11.webp',
      '/foto/Osteria-italia-12.webp',
      '/foto/Osteria-italia-13.webp',
      '/foto/Osteria-italia-14.webp',
      '/foto/Osteria-italia-15.webp',
      '/foto/Osteria-italia-16.webp'
    ],
    testimonial: { init: 'L', name: 'Laura, Osteria Italia', rating: 5, text: 'Le foto del lancio sono state perfette. I clienti vedevano i piatti nuovi sui social e arrivavano subito a provare. Decisamente investimento che conta.' }
  },
  { 
    slug: 'identita-visiva-mare-di-vino',
    client: 'Mare Divino',
    title: 'Identità visiva completa',
    heroText: "Da zero a identità visiva completa in 2 giorni di shooting intenso.",
    fullDesc: "Mare di Vino stava aprendo e aveva bisogno di un'identità visiva forte da zero. Due giorni di shooting strategico hanno prodotto un portfolio completo utilizzabile su tutti i canali.",
    painPoints: [
      'Nuova apertura senza archivio fotografico utilizzabile.',
      'Bisogno di comunicare subito uno stile distintivo.',
      'Necessità di contenuti pronti per social, sito e stampa.',
    ],
    solutionTitle: 'Lavoro realizzato in 2 giorni',
    solutionText:
      'Abbiamo pianificato ogni slot: ambienti, prodotti, persone e dettagli. In due giornate abbiamo costruito una libreria completa, coerente e già organizzata per canale.',
    metrics: [
      ['2 giorni', 'Shooting completo'],
      ['Multi-canale', 'Utilizzo immediato'],
      ['1 identità', 'Visual coerente'],
    ],
    gallery: [
      '/foto/Mare Divino-1.webp',
      '/foto/Mare Divino-2.webp',
      '/foto/Mare Divino-3.webp',
      '/foto/Mare Divino-4.webp',
      '/foto/Mare Divino-5.webp',
      '/foto/Mare Divino-6.webp',
      '/foto/Mare Divino-7.webp',
      '/foto/Mare Divino-8.webp',
      '/foto/Mare Divino-9.webp',
      '/foto/Mare Divino-10.webp',
      '/foto/Mare Divino-11.webp',
      '/foto/Mare Divino-12.webp',
      '/foto/Mare Divino-13.webp',
      '/foto/Mare Divino-14.webp',
      '/foto/Mare Divino-15.webp'
    ],
    testimonial: { init: 'V', name: 'Valentina, Mare di Vino', rating: 5, text: 'Abbiamo potuto aprire con una comunicazione professionale da subito. Tutte le foto erano pronte, coerenti, e rispecchiavano davvero lo stile del nostro locale. Grazie Sara!' }
  },
  { 
    slug: 'apertura-nuovo-locale-ponte-sesia',
    client: 'Ristorante Ponte Sesia', 
    title: 'Apertura nuovo locale',     
    heroText: "Apertura importante: ambiente, cocktail, persone. Una sessione strategica A 360°.",
    fullDesc: "L'apertura di una nuova location è un momento cruciale. Abbiamo documentato tutto: l'atmosfera, i dettagli, i piatti signature, il team. Una story visiva completa.",
    painPoints: [
      'Evento di apertura da comunicare in modo forte e rapido.',
      'Tanti elementi da raccontare nella stessa narrativa visuale.',
      'Necessità di contenuti per fase pre, live e post evento.',
    ],
    solutionTitle: 'Produzione visuale A 360°',
    solutionText:
      'Abbiamo coperto l’intero percorso: anteprima ambiente, servizio inaugurale e contenuti hero. Così il locale ha comunicato in maniera professionale prima, durante e dopo l’apertura.',
    metrics: [
      ['Apertura', 'Copertura completa'],
      ['Pre/Live/Post', 'Contenuti pronti'],
      ['Alta qualità', 'Per tutti i canali'],
    ],
    gallery: [
      '/foto/9.webp',
      '/foto/6.webp',
      '/foto/4.webp',
      '/foto/1.webp',
      '/foto/2.webp',
      '/foto/3.webp',
      '/foto/5.webp',
      '/foto/7.webp',
      '/foto/8.webp',
      '/foto/10.webp',
      '/foto/1.webp',
      '/foto/2.webp',
      '/foto/3.webp',
      '/foto/4.webp',
      '/foto/6.webp'
    ],
    testimonial: { init: 'R', name: 'Roberto, Ristorante Ponte Sesia', rating: 5, text: 'L\'apertura è andata perfettamente anche grazie alle foto. I social hanno funzionato benissimo e da subito avevamo tavoli prenotati. Perfetto.' }
  },
  { 
    slug: 'restyling-social-osteria',
    client: 'Osteria Italia',         
    title: 'Restyling social',          
    heroText: "Restyling totale: nuova palette, nuovi contenuti, nuovo engagement.",
    fullDesc: "Osteria Italia aveva bisogno di una svolta sul suo profilo Instagram. Abbiamo ripensato completamente l'identità visiva con una nuova palette colore e contenuti freschi programmati mensilmente.",
    painPoints: [
      'Feed visivamente confuso e poco riconoscibile.',
      'Calo di interazione e scarso interesse ai post.',
      'Assenza di una direzione creativa costante.',
    ],
    solutionTitle: 'Restyling visuale + piano editoriale',
    solutionText:
      'Abbiamo definito palette, tono e stile fotografico. Poi abbiamo trasformato il piano in contenuti ricorrenti, così il profilo è tornato riconoscibile e orientato alla conversione.',
    metrics: [
      ['Nuova palette', 'Brand più forte'],
      ['Più interazioni', 'Contenuti mirati'],
      ['Costanza', 'Shooting mensili'],
    ],
    gallery: [
      '/foto/Osteria-italia-1.webp',
      '/foto/Osteria-italia-2.webp',
      '/foto/Osteria-italia-3.webp',
      '/foto/Osteria-italia-4.webp',
      '/foto/Osteria-italia-5.webp',
      '/foto/Osteria-italia-6.webp',
      '/foto/Osteria-italia-7.webp',
      '/foto/Osteria-italia-8.webp',
      '/foto/Osteria-italia-9.webp',
      '/foto/Osteria-italia-10.webp',
      '/foto/Osteria-italia-11.webp',
      '/foto/Osteria-italia-12.webp',
      '/foto/Osteria-italia-13.webp',
      '/foto/Osteria-italia-14.webp',
      '/foto/Osteria-italia-15.webp',
      '/foto/Osteria-italia-16.webp'
    ],
    testimonial: { init: 'E', name: 'Erica, Social Manager Osteria', rating: 5, text: 'Il cambio di look è stato immediato e positivo. I followers hanno reagito bene, i like sono aumentati e soprattutto sembra che il brand respiri.' }
  },
  { 
    slug: 'don-ferrante-hotel',
    client: 'Don ferrante Hotel',
    title: 'Hospitality e immagine',
    heroText: 'Immagini che raccontano l\'accoglienza e il carattere dell\'hotel.',
    fullDesc: 'Servizio per hotel: camere, ambienti comuni e dettagli per comunicazione web e adv. Fotografie pensate per mostrare esperienza e ospitalità.',
    painPoints: [
      'Materiale visivo non coerente tra camere e aree comuni.',
      'Assenza di immagini per canali di prenotazione e sito.',
      'Necessità di trasmettere l\'esperienza dell\'ospite attraverso le foto.'
    ],
    solutionTitle: 'Raccontare l\'ospitalità con le immagini',
    solutionText: 'Abbiamo fotografato camere, ambienti comuni, dettagli e momenti di servizio, creando una libreria visiva utilizzabile su sito, OTA e social, pensata per la conversione.',
    metrics: [
      ['+30%', 'Conversioni prenotazioni'],
      ['2 giorni', 'Shooting completo'],
      ['100%', 'Materiale multi-canale']
    ],
    gallery: [
      '/foto/Don-ferrante-hotel-14.webp',
      '/foto/Don-ferrante-hotel-1.webp',
      '/foto/Don-ferrante-hotel-2.webp',
      '/foto/Don-ferrante-hotel-3.webp',
      '/foto/Don-ferrante-hotel-5.webp',
      '/foto/Don-ferrante-hotel-6.webp',
      '/foto/Don-ferrante-hotel-7.webp',
      '/foto/Don-ferrante-hotel-8.webp',
      '/foto/Don-ferrante-hotel-9.webp',
      '/foto/Don-ferrante-hotel-10.webp',
      '/foto/Don-ferrante-hotel-11.webp',
      '/foto/Don-ferrante-hotel-13.webp',
      '/foto/Don-ferrante-hotel-14.webp',
      '/foto/Don-ferrante-hotel-15.webp',
      '/foto/Don-ferrante-hotel-16.webp'
    ],
    testimonial: { init: 'D', name: 'Don Ferrante Team', rating: 5, text: 'Le foto hanno migliorato la presentazione online e le prenotazioni sono aumentate.' }
  },
  {
    slug: 'pizzart',
    client: 'PizzArt',
    title: 'Street to table',
    heroText: 'Foto che esaltano la materia prima e il servizio.',
    fullDesc: 'Servizio per pizzeria con focus su dettaglio e impiattamento. Immagini pensate per social, menu e campagne.',
    painPoints: [
      'Foto non valorizzanti della materia prima.',
      'Assenza di immagini per il menu e i canali social.',
      'Immagini non coerenti tra loro.'
    ],
    solutionTitle: 'Visual che mette fame',
    solutionText: 'Shooting mirato su preparazione, impiattamento e servizio per creare un archivio coerente e appetibile.',
    metrics: [
      ['+20%', 'Click al menu'],
      ['1 giorno', 'Shooting base'],
      ['50+', 'Immagini pronte']
    ],
    gallery: [
      '/foto/Pizzart-1.webp', '/foto/Pizzart-2.webp', '/foto/Pizzart-3.webp', '/foto/Pizzart-4.webp',
      '/foto/Pizzart-5.webp', '/foto/Pizzart-6.webp', '/foto/Pizzart-7.webp', '/foto/Pizzart-8.webp',
      '/foto/Pizzart-9.webp', '/foto/Pizzart-10.webp', '/foto/Pizzart-11.webp', '/foto/Pizzart-12.webp',
      '/foto/Pizzart-13.webp', '/foto/Pizzart-14.webp', '/foto/Pizzart-15.webp'
    ],
    testimonial: { init: 'P', name: 'Piero, PizzArt', rating: 5, text: 'Le foto hanno fatto la differenza: più ordini e più visibilità.' }
  },
  {
    slug: 'don-ferrante-ristorante',
    client: 'Don Ferrante Ristorante',
    title: 'Ristorante — Food & Atmosphere',
    heroText: 'Immagini che raccontano i piatti, l\'atmosfera e il servizio del ristorante.',
    fullDesc: 'Servizio fotografico per il ristorante: piatti hero, dettagli del servizio e atmosfera serale, ottimizzati per menu, sito e social.',
    painPoints: [
      'Foto piatto poco appetitose o incoerenti tra loro.',
      'Mancanza di immagini per menù online e social media.',
      'Difficoltà a mostrare l\'esperienza culinaria in poche immagini.'
    ],
    solutionTitle: 'Valorizzare il cibo e l\'esperienza',
    solutionText: 'Shooting mirato su piatti, mise en place e atmosfera: immagini pronte per menu, sito e campagne social che incentivano la prenotazione.',
    metrics: [
      ['+25%', 'Click al menu'],
      ['1 giorno', 'Shooting tavola + piatti'],
      ['100+', 'Immagini pronte all\'uso']
    ],
    gallery: [
      '/foto/Don-ferrante-ristorante-10.webp',
      '/foto/Don-ferrante-ristorante-1.webp',
      '/foto/Don-ferrante-ristorante-2.webp',
      '/foto/Don-ferrante-ristorante-3.webp',
      '/foto/Don-ferrante-ristorante-5.webp',
      '/foto/Don-ferrante-ristorante-6.webp',
      '/foto/Don-ferrante-ristorante-7.webp',
      '/foto/Don-ferrante-ristorante-8.webp',
      '/foto/Don-ferrante-ristorante-9.webp',
      '/foto/Don-ferrante-ristorante-10.webp',
      '/foto/Don-ferrante-ristorante-11.webp',
      '/foto/Don-ferrante-ristorante-12.webp'
    ],
    testimonial: { init: 'F', name: 'Francesco, Chef', rating: 5, text: 'Le foto hanno trasformato la nostra presentazione online: più prenotazioni e clienti curiosi.' }
  },
  {
    slug: 'tyver',
    client: 'Tyver',
    title: 'Identità e immagine',
    heroText: 'Costruiamo insieme un linguaggio fotografico distintivo.',
    fullDesc: 'Shooting strategico pensato per comunicazione integrata e materiali promozionali per Tyver.',
    painPoints: [
      'Immagini non coerenti con l\'identità del locale.',
      'Mancanza di contenuti per promozioni e social.',
      'Difficoltà a comunicare l\'esperienza del locale.'
    ],
    solutionTitle: 'Immagini con personalità',
    solutionText: 'Abbiamo fotografato ambiente, staff e piatti per costruire una libreria coerente che funziona su tutti i canali.',
    metrics: [
      ['+18%', 'Coinvolgimento social'],
      ['1 giorno', 'Shooting essenziale'],
      ['40+', 'Immagini consegnate']
    ],
    gallery: [
      '/foto/Tyver-1.webp',
      '/foto/Tyver-2.webp',
      '/foto/Tyver-3.webp',
      '/foto/Tyver-4.webp',
      '/foto/Tyver-5.webp',
      '/foto/Tyver-6.webp',
      '/foto/Tyver-7.webp',
      '/foto/Tyver-8.webp',
      '/foto/Tyver-9.webp'
    ],
    testimonial: { init: 'T', name: 'Team Tyver', rating: 5, text: 'Risultati concreti nella comunicazione.' }
  },
];

export default function CaseStudyPage({ params }) {
  const caseStudy = CASE_STUDIES_DATA.find(cs => cs.slug === params.slug);

  if (!caseStudy) {
    return (
      <div style={{ padding: '4rem 5%', textAlign: 'center' }}>
        <h1>Caso studio non trovato</h1>
        <Link href="/#casi-studio">← Torna ai casi studio</Link>
      </div>
    );
  }

  return (
    <>
      <Nav />

      {/* ── HERO ── */}
      <section className="cs-hero">
        <div className="cs-hero-left">
          <Link href="/#casi-studio" className="cs-back">← Torna ai casi studio</Link>
          <div className="hero-eyebrow">Caso studio · {caseStudy.client}</div>
          <h1 className="hero-title">{caseStudy.title}</h1>
          <p className="hero-sub">{caseStudy.heroText}</p>
          <div className="hero-btns">
            <a href="https://calendly.com/sara-ferrara" className="btn-primary">Prenota chiamata gratuita</a>
            <Link href="/#portfolio" className="btn-ghost">Guarda altri lavori</Link>
          </div>
          <div className="stats-row cs-stats-row">
            {caseStudy.metrics.map(([value, label]) => (
              <div key={label} className="stat-item">
                <span className="stat-num">{value}</span>
                <span className="stat-label">{label}</span>
              </div>
            ))}
          </div>
        </div>

        <div className="cs-hero-right">
          <div className="cs-hero-photo">
            <Image
              src={caseStudy.gallery[0]}
              alt={`${caseStudy.title} - cover`}
              fill
              priority
              style={{ objectFit: 'cover' }}
            />
          </div>
        </div>
      </section>

      {/* ── PROBLEMA + SOLUZIONE ── */}
      <section className="cs-problem-solution">
        <div>
          <span className="cs-badge">Il contesto iniziale</span>
          <h2 className="cs-problem-title">
            Cosa bloccava la <em>crescita</em> prima del progetto.
          </h2>
          <ul className="cs-problem-list">
            {caseStudy.painPoints.map((point) => (
              <li key={point}>
                <span className="cs-list-emoji">•</span>
                <span>{point}</span>
              </li>
            ))}
          </ul>
        </div>

        <div className="cs-dark-box">
          <div className="section-eyebrow">Soluzione applicata</div>
          <h3 className="cs-dark-box-title">{caseStudy.solutionTitle}</h3>
          <p className="cs-dark-box-text">{caseStudy.solutionText}</p>
          <a href="https://calendly.com/sara-ferrara" className="btn-primary">
            Voglio questo risultato →
          </a>
        </div>
      </section>

      {/* ── TESTO CENTRALE ── */}
      <section className="cs-story">
        <div className="cs-story-inner">
          <div className="section-eyebrow">Dietro al progetto</div>
          <h2 className="section-title">Una strategia visuale fatta per <em>convertire.</em></h2>
          <p>{caseStudy.fullDesc}</p>
          <p>
            L'obiettivo non era solo “fare belle foto”, ma creare contenuti utili a guidare la scelta del cliente:
            più fiducia, più desiderio, più prenotazioni.
          </p>
        </div>
      </section>

      {/* ── TESTIMONIAL ── */}
      <section className="cs-testimonial">
        <div className="cs-testimonial-card">
          <div className="cs-testimonial-stars">
            {'★'.repeat(caseStudy.testimonial.rating)}<span className="cs-stars-empty">{'★'.repeat(5 - caseStudy.testimonial.rating)}</span>
          </div>
          <p className="cs-testimonial-text">"{caseStudy.testimonial.text}"</p>
          <div className="cs-testimonial-author">
            <div className="cs-testimonial-avatar">{caseStudy.testimonial.init}</div>
            <div className="cs-testimonial-name">{caseStudy.testimonial.name}</div>
          </div>
        </div>
      </section>

      {/* ── GALLERY ── */}
      <section className="cs-gallery-section">
        <h2 className="section-title" style={{ textAlign: 'center', marginBottom: '3rem' }}>
          Le immagini del <em>progetto.</em>
        </h2>
        <div className="cs-gallery">
          {caseStudy.gallery.map((img, i) => (
            <div key={i} className={`cs-gallery-item cs-gallery-item-${i % 3}`}>
              <Image
                src={img}
                alt={`Immagine ${i + 1}`}
                width={800}
                height={1000}
                style={{ objectFit: 'cover', width: '100%', height: '100%' }}
              />
            </div>
          ))}
        </div>
      </section>

      <section className="cs-final-cta">
        <div className="cs-final-cta-inner">
          <div className="cs-final-cta-badge">Vuoi risultati simili per il tuo locale?</div>
          <h2 className="cs-final-cta-title">
            Costruiamo il tuo prossimo <em>caso studio.</em>
          </h2>
          <p className="cs-final-cta-sub">
            Prenota una call di 30 minuti: definiamo obiettivo, contenuti e strategia per creare immagini che portano clienti.
          </p>
          <a href="https://calendly.com/sara-ferrara" className="btn-white">Prenota chiamata gratuita →</a>
        </div>
      </section>

      <Footer />
    </>
  );
}

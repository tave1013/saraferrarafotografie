'use client';

import Link from 'next/link';
import Image from 'next/image';
import { useState } from 'react';
import Nav from '../../components/Nav';
import Footer from '../../components/Footer';
import StoryCarousel from '../../components/StoryCarousel';
import '../../styles/sara.css';
import '../../styles/servizio.css';

const STORIES = [
  { src: '/foto/1.webp',  tag: 'Social Monthly', title: 'Risotto al tartufo nero',   alt: 'Piatto gourmet per contenuti social' },
  { src: '/foto/2.webp',  tag: 'Cocktail List',  title: "Negroni d'autore",          alt: 'Cocktail d’autore in primo piano' },
  { src: '/foto/3.webp',  tag: 'Ambiente',       title: 'La sala principale',         alt: 'Vista ambiente del locale' },
  { src: '/foto/4.webp',  tag: 'Chef in azione', title: 'La magia in cucina',         alt: 'Chef al lavoro in cucina' },
  { src: '/foto/5.webp',  tag: 'Dettagli',       title: 'Il pane fatto in casa',      alt: 'Dettagli food per storytelling social' },
  { src: '/foto/9.webp',  tag: 'Wine Pairing',   title: 'Selezione vini della casa',  alt: 'Calici e pairing vino' },
  { src: '/foto/10.webp', tag: 'Dessert',        title: 'Tiramisù della tradizione',  alt: 'Dessert servito al tavolo' },
];

const FAQS_LEFT = [
  {
    q: 'Con quale frequenza scatti?',
    a: "Generalmente ogni 1 o 2 mesi, in base al volume di contenuti che vuoi produrre. Lo definiamo insieme durante la call in base ai tuoi obiettivi e alla frequenza di pubblicazione."
  },
  {
    q: 'Chi decide cosa fotografare?',
    a: "Lo decidiamo insieme. Prima di ogni shooting costruiamo il piano dei contenuti in base all'identità del locale, alla stagionalità e ai tuoi obiettivi. La direzione creativa è sempre condivisa."
  },
  {
    q: 'Realizzi anche Reels e video?',
    a: "Sì, posso affiancare alla fotografia la realizzazione di brevi video e Reels ottimizzati per Instagram e Facebook. Te lo dico in anticipo nel preventivo così sai esattamente cosa aspettarti."
  },
];

const FAQS_RIGHT = [
  {
    q: 'Quante foto ricevo per sessione?',
    a: "Dipende dalla durata dello shooting e dalla varietà di soggetti. Indicativamente ogni sessione produce tra 30 e 60 foto lavorate, pronte da pubblicare senza ritocchi aggiuntivi."
  },
  {
    q: 'Posso smettere quando voglio?',
    a: "Il servizio è impostato su base ricorrente, ma è adattabile. Parliamoci durante la call per trovare la formula più adatta alla tua situazione attuale, senza impegni che non ti convincono."
  },
  {
    q: 'Posso usare le foto anche offline?',
    a: "Certo. Le foto sono tue e puoi usarle dove vuoi, menù, locandine, volantini, sito. Consegno anche i file in alta risoluzione pronti per la stampa."
  },
];

export default function SocialPage() {
  const [openFaq, setOpenFaq] = useState(null);

  return (
    <>
      <Nav />

      {/* ═══ HERO ═══ */}
      <section className="sv-hero">
        <div className="sv-hero-left">
          <Link href="/#servizi" className="sv-back">← Torna ai servizi</Link>
          <div className="hero-eyebrow">Servizio Fotografia Social</div>
          <h1 className="hero-title">
            I tuoi social<br />meritano foto<br />che fanno <em>venire</em><br /><em>voglia.</em>
          </h1>
          <p className="hero-sub">
            Contenuti fotografici programmati ogni 1 o 2 mesi. Un profilo coerente, riconoscibile, che racconta davvero chi sei e fa riempire i tavoli.
          </p>
          <div className="hero-btns">
            <a href="https://calendly.com/sara-ferrara" className="btn-primary">Prenota chiamata gratuita</a>
            <Link href="/#portfolio" className="btn-ghost">Vedi il portfolio</Link>
          </div>
          <div className="urgency-badge">
            <span className="urgency-dot" />
            Solo 2 posti disponibili questo mese
          </div>
        </div>

        <div className="sv-hero-right">
          <div className="sv-hero-photo">
            <Image
              src="/foto/6.webp"
              alt="Fotografia social per ristorante"
              fill
              style={{ objectFit: 'cover' }}
              priority
            />
          </div>
        </div>
      </section>

      {/* ═══ TI RICONOSCI ═══ */}
      <section className="sv-riconosci">
        <div className="sv-riconosci-inner">

          <div>
            <span className="sv-badge">Ti riconosci in questa situazione?</span>
            <h2 className="sv-riconosci-title">
              Il tuo locale è bellissimo.<br /><em>Le tue foto non lo mostrano.</em>
            </h2>
            <ul className="sv-list">
              <li>
                <span className="sv-list-emoji">👉🏻</span>
                <span>Hai un locale e vuoi promuoverlo sui social, ma tra una cosa e l'altra non riesci mai a trovare il tempo e l'energia per farlo bene.</span>
              </li>
              <li>
                <span className="sv-list-emoji">📲</span>
                <span>Non sei costante nella pubblicazione. Mancano i contenuti, manca il tempo, manca la voglia di mettersi a fotografare l'ennesimo piatto con il cellulare.</span>
              </li>
              <li>
                <span className="sv-list-emoji">📸</span>
                <span>Le foto che fai tu non comunicano la qualità di quello che offri. Lo sai. Le guardi e pensi: "meriteremmo di meglio".</span>
              </li>
              <li>
                <span className="sv-list-emoji">😩</span>
                <span>Il tuo profilo sembra una vetrina spenta invece di un locale che vale la pena visitare. E sai benissimo che la prima impressione si fa online, non alla porta.</span>
              </li>
            </ul>
          </div>

          <div className="sv-dark-box">
            <div className="section-eyebrow">Questo servizio fa al caso tuo</div>
            <h3 className="sv-dark-box-title">
              Smetti di improvvisare.<br />Inizia a <em>comunicare davvero.</em>
            </h3>
            <p className="sv-dark-box-text">
              Grazie a shooting programmati ogni 1 o 2 mesi avrai sempre contenuti freschi e coerenti con cui aggiornare il profilo. Niente più post improvvisati, niente più mesi di silenzio.
            </p>
            <p className="sv-dark-box-text">
              Insieme, in base ai valori e all'identità del tuo locale, decidiamo cosa creare. Alla realizzazione ci penso io. Ottieni foto che comunicano chi sei, cosa fai, e soprattutto perché lo fai.
            </p>
            <a href="https://calendly.com/sara-ferrara" className="btn-primary">
              Parliamo del tuo locale →
            </a>
          </div>

        </div>
      </section>

      {/* ═══ STORY CAROUSEL ═══ */}
      <StoryCarousel
        stories={STORIES}
        eyebrow="Esempi di contenuti social"
        title="Foto che fermano<br />il <em>pollice.</em>"
      />

      {/* ═══ COSA OTTIENI ═══ */}
      <section className="sv-ottieni">
        <div className="sv-ottieni-intro">
          <div className="section-eyebrow">Cosa è incluso</div>
          <h2 className="section-title">Tutto quello che<br />ottieni con il <em>servizio social.</em></h2>
          <p>Un profilo curato non è un optional, è il primo motivo per cui un cliente sceglie te e non il locale dall'altra parte della strada.</p>
        </div>

        <div className="sv-benefits">
          {[
            { n: '01', title: 'Shooting ricorrente programmato', text: 'Sessioni ogni 1-2 mesi calendarizzate in anticipo. Materiale sempre fresco, stagionale e coerente con i tuoi obiettivi.' },
            { n: '02', title: 'Piano contenuti condiviso',        text: 'Prima di ogni shooting definiamo insieme cosa creare. Ogni foto ha uno scopo, niente improvvisazioni dell\'ultimo minuto.' },
            { n: '03', title: 'Formati pronti per ogni canale',   text: 'Post quadrati, verticali per le Stories, Reels. Ricevi i file già ottimizzati, pubblichi subito senza fare niente.' },
            { n: '04', title: 'Post-produzione coerente',         text: 'Colori, luce e tono del feed pensati per creare un\'identità visiva forte e riconoscibile su tutti i canali.' },
            { n: '05', title: 'Video e Reels inclusi',            text: 'Affianco alla fotografia la produzione video breve per potenziare la tua visibilità su Instagram e aumentare la reach.' },
            { n: '06', title: 'Profilo che converte davvero',     text: "Un feed curato fa venire voglia di prenotare. Le foto giuste sono il motivo per cui il tavolo si riempie, non solo si guarda." },
          ].map((b) => (
            <div key={b.n} className="sv-benefit">
              <div className="sv-benefit-num">{b.n}</div>
              <h4 className="sv-benefit-title">{b.title}</h4>
              <p className="sv-benefit-text">{b.text}</p>
            </div>
          ))}
        </div>
      </section>


      {/* ═══ FAQ ═══ */}
      <section className="sv-faq">
        <div className="section-eyebrow">Hai domande?</div>
        <h2 className="section-title">Quello che mi<br />chiedono di <em>solito.</em></h2>

        <div className="sv-faq-cols">
          <div>
            {FAQS_LEFT.map((f, i) => (
              <div key={i} className="faq-item" onClick={() => setOpenFaq(openFaq === i ? null : i)}>
                <div className="faq-q">{f.q}<span className={`faq-icon ${openFaq === i ? 'open' : ''}`}>+</span></div>
                <div className={`faq-a ${openFaq === i ? 'open' : ''}`}>{f.a}</div>
              </div>
            ))}
          </div>
          <div>
            {FAQS_RIGHT.map((f, i) => {
              const idx = i + FAQS_LEFT.length;
              return (
                <div key={idx} className="faq-item" onClick={() => setOpenFaq(openFaq === idx ? null : idx)}>
                  <div className="faq-q">{f.q}<span className={`faq-icon ${openFaq === idx ? 'open' : ''}`}>+</span></div>
                  <div className={`faq-a ${openFaq === idx ? 'open' : ''}`}>{f.a}</div>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* ═══ CTA ═══ */}
      <section className="sv-cta" id="contatti">
        <div className="sv-cta-inner">
          <div className="sv-cta-badge">
            <span className="urgency-dot" />
            Solo 2 posti disponibili questo mese
          </div>
          <h2 className="sv-cta-title">
            Il tuo profilo può<br /><em>fare molto di più.</em>
          </h2>
          <p className="sv-cta-sub">
            Prenota chiamata gratuita di 30 minuti. Parliamo del tuo locale e costruiamo insieme la strategia visiva che fa la differenza.
          </p>
          <a href="https://calendly.com/sara-ferrara" className="btn-white">
            Prenota chiamata gratuita →
          </a>
          <p className="sv-cta-note">Nessun impegno · Gratuita · 30 minuti</p>
        </div>
      </section>

      <Footer />
    </>
  );
}

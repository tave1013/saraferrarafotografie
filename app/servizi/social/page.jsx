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
    q: 'In quali zone lavori e sei disponibile per trasferte?',
    a: 'Sono basata in Brianza e opero principalmente nelle province di Milano, Monza, Como, Lecco e Varese. Sono disponibile per trasferte nel Nord Italia: se la tua attività si trova fuori da queste zone, scrivimi e valutiamo insieme come organizzare tutto nel modo migliore.'
  },
  {
    q: 'Come devo prepararmi per il giorno dello shooting?',
    a: 'Non devi preoccuparti di niente, ci penso io. Prima dello shooting ti spiego esattamente cosa fare sulla base del servizio che abbiamo costruito insieme. In generale è utile che il locale sia in ordine e che ci sia qualcuno disponibile ad affiancarmi durante la giornata. Per il resto, arrivo preparata e con un piano chiaro: tutto quello che devi fare è essere te stesso.'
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
          <div className="hero-eyebrow">Servizio Fotografico Social</div>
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
                <span>Hai un locale e vuoi promuoverlo sui social, ma tra una cosa e l'altra non riesci mai a farlo bene davvero.</span>
              </li>
              <li>
                <span className="sv-list-emoji">📲</span>
                <span>Non sei costante nella pubblicazione. Mancano i contenuti, manca il tempo, manca la voglia di mettersi a fotografare l'ennesimo piatto con il telefono.</span>
              </li>
              <li>
                <span className="sv-list-emoji">📸</span>
                <span>Le foto che fai tu non comunicano la qualità di quello che offri. Lo sai. Le guardi e pensi: "meriteremmo di meglio."</span>
              </li>
              <li>
                <span className="sv-list-emoji">😩</span>
                <span>Il tuo profilo sembra una vetrina spenta invece di un locale che vale la pena visitare. E la prima impressione si fa online, non alla porta.</span>
              </li>
            </ul>
          </div>

          <div className="sv-dark-box">
            <div className="section-eyebrow">La soluzione è qui</div>
            <h3 className="sv-dark-box-title">Sei un social media manager?</h3>
            <p className="sv-dark-box-text">Segui la comunicazione di un locale e hai bisogno di una fotografa che entri nel piano editoriale senza che tu debba spiegare tutto da capo. Conosco le esigenze di chi lavora con una strategia social, so cosa significa avere scadenze fisse, un cliente esigente e la necessità di contenuti sempre freschi e coerenti. Non parto da zero, e tu non devi formarmi.</p>

            <p className="sv-dark-box-text">Quello che ottieni lavorando con me:</p>
            <p className="sv-dark-box-text">• Contenuti prodotti con la varietà di formati che ti serve, pronti per ogni placement</p>
            <p className="sv-dark-box-text">• Una fotografa che conosce la differenza tra un contenuto per il feed e uno per le Stories</p>
            <p className="sv-dark-box-text">• Materiale coerente mese dopo mese, che costruisce un'identità visiva riconoscibile</p>
            <p className="sv-dark-box-text">• Zero spiegazioni iniziali: entro nel tuo piano editoriale senza attrito</p>

            <div style={{ height: '0.75rem' }} />
            <a href="https://calendly.com/sara-ferrara" className="btn-primary">Parliamo di come collaborare →</a>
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
          <p>Un profilo curato non è un optional. È il primo motivo per cui un cliente sceglie te e non il locale dall'altra parte della strada.</p>
        </div>

        <div className="sv-benefits">
          {[
            { n: '01', title: 'Shooting ricorrente programmato', text: 'Sessioni ogni 1 o 2 mesi calendarizzate in anticipo. Materiale sempre fresco, stagionale e coerente con i tuoi obiettivi.' },
            { n: '02', title: 'Piano contenuti condiviso',        text: 'Prima di ogni shooting definiamo insieme cosa creare. Ogni foto ha uno scopo. Niente improvvisazioni dell\'ultimo minuto.' },
            { n: '03', title: 'Formati pronti per ogni canale',   text: 'Post, Stories, Reels. Ricevi i file già ottimizzati. Pubblichi subito senza fare nient\'altro.' },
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
            Prenota la call gratuita di 30 minuti. Parliamo del tuo locale e costruiamo insieme la strategia visiva che fa la differenza.
          </p>
          <a href="https://calendly.com/sara-ferrara" className="btn-white">
            Prenota la chiamata gratuita
          </a>
          <p className="sv-cta-note">Nessun impegno · Gratuita · 30 minuti</p>
        </div>
      </section>

      <Footer />
    </>
  );
}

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
  { src: '/foto/10.webp', tag: 'Dessert', title: 'Tiramisù della tradizione', alt: 'Dessert servito al tavolo' },
  { src: '/foto/3.webp', tag: 'Ambiente', title: 'La sala principale', alt: 'Vista ambiente del locale' },
  { src: '/foto/1.webp', tag: 'Social Monthly', title: 'Risotto al tartufo nero', alt: 'Piatto gourmet per contenuti social' },
  { src: '/foto/4.webp', tag: 'Chef in azione', title: 'La magia in cucina', alt: 'Chef al lavoro in cucina' },
  { src: '/foto/9.webp', tag: 'Wine Pairing', title: 'Selezione vini della casa', alt: 'Calici e pairing vino' },
  { src: '/foto/2.webp', tag: 'Cocktail List', title: "Negroni d'autore", alt: 'Cocktail d’autore in primo piano' },
  { src: '/foto/5.webp', tag: 'Dettagli', title: 'Il pane fatto in casa', alt: 'Dettagli food per storytelling social' },
];

const FAQS_LEFT = [
  {
    q: 'Quante ore dura lo shooting?',
    a: "Dipende dalla complessità del progetto. In genere un servizio A 360° richiede da mezza giornata a due giorni. Lo pianifichiamo insieme durante la call in base ai tuoi spazi e ai soggetti da fotografare."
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

const FAQS_RIGHT = [
  {
    q: 'Quante foto ricevo?',
    a: "Un servizio A 360° completo produce generalmente tra 80 e 200+ foto lavorate, in base alla durata e ai soggetti. Numero e soggetti li stabiliamo in fase di briefing."
  },
  {
    q: 'Posso richiedere revisioni?',
    a: "Sì. Dopo la prima consegna hai la possibilità di richiedere aggiustamenti di post-produzione. Il mio obiettivo è che tu sia completamente soddisfatto del risultato finale."
  },
  {
    q: 'Questo servizio è adatto anche a un nuovo locale?',
    a: "È perfetto per aperture e rinnovi. Ti permette di partire con un patrimonio visivo completo invece di improvvisare foto per mesi. Un investimento fatto bene dall'inizio."
  },
];

export default function A360Page() {
  const [openFaq, setOpenFaq] = useState(null);

  return (
    <>
      <Nav />

      {/* ═══ HERO ═══ */}
      <section className="sv-hero">
        <div className="sv-hero-left">
          <Link href="/#servizi" className="sv-back">← Torna ai servizi</Link>
          <div className="hero-eyebrow">Servizio Fotografico A 360°</div>
          <h1 className="hero-title">
            La tua attività<br />merita un'identità<br />visiva che <em>fa la</em><br /><em>differenza.</em>
          </h1>
          <p className="hero-sub">
            Uno shooting completo per costruire un archivio di immagini che racconta la tua attività a tutto tondo. Dall'atmosfera ai piatti, dai dettagli all'identità. Tutto in una sessione strategica pensata su misura.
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
              src="/foto/1.webp"
              alt="Servizio fotografico A 360 in locale food & beverage"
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
              Hai un'attività.<br />Ma la tua comunicazione<br /><em>non la racconta.</em>
            </h2>
            <ul className="sv-list">
              <li>
                <span className="sv-list-emoji">👉🏻</span>
                <span>Hai avviato la tua attività nel settore food & beverage, o vorresti rinnovarla, e non hai ancora materiale fotografico all'altezza di quello che offri.</span>
              </li>
              <li>
                <span className="sv-list-emoji">🤳🏻</span>
                <span>Desideri foto che comunichino l'identità del tuo brand, non scatti anonimi intercambiabili con quelli di qualsiasi altro locale nella tua città.</span>
              </li>
              <li>
                <span className="sv-list-emoji">👩🏻‍💻</span>
                <span>Vorresti una raccolta completa di immagini da usare su sito, social, locandine e menù, senza dover improvvisare ogni volta che ti serve qualcosa.</span>
              </li>
              <li>
                <span className="sv-list-emoji">🎯</span>
                <span>Senti che la tua comunicazione non ti differenzia davvero dalla concorrenza e vuoi finalmente un'identità forte che faccia capire subito perché scegliere te.</span>
              </li>
            </ul>
          </div>

          <div className="sv-dark-box">
            <div className="section-eyebrow">La soluzione è qui</div>
            <h3 className="sv-dark-box-title">Sei un social media manager?</h3>
            <p className="sv-dark-box-text">Gestisci la strategia di un locale che non ha ancora una base fotografica solida. Sai già che senza materiale all'altezza la comunicazione non va da nessuna parte, e convincere il cliente a investirci è già metà del lavoro. Un solo shooting risolve tutto.</p>

            <p className="sv-dark-box-text">Quello che ottieni lavorando con me:</p>
            <p className="sv-dark-box-text">• Un archivio fotografico completo da cui attingere per mesi su ogni canale</p>
            <p className="sv-dark-box-text">• Una fotografa che produce materiale pensato per la tua strategia, non per il suo portfolio</p>

            <div style={{ height: '0.75rem' }} />
            <a href="https://calendly.com/sara-ferrara" className="btn-primary">Parliamo di come collaborare →</a>
          </div>

        </div>
      </section>

      {/* ═══ STORY CAROUSEL ═══ */}
      <StoryCarousel
        stories={STORIES}
        eyebrow="Cosa fotografo nel servizio A 360°"
        title="Ogni angolo del tuo<br />locale, al <em>meglio.</em>"
      />

      {/* ═══ COSA OTTIENI ═══ */}
      <section className="sv-ottieni">
        <div className="sv-ottieni-intro">
          <div className="section-eyebrow">Cosa è incluso</div>
          <h2 className="section-title">Tutto quello che<br />ottieni con il <em>servizio A 360°.</em></h2>
          <p>Non uno shooting generico. Una sessione strategica costruita attorno all'identità della tua attività, con un risultato che puoi usare ovunque per anni.</p>
        </div>

        <div className="sv-benefits">
          {[
            { n: '01', title: 'Shooting ambienti completo',     text: 'Sala, cucina, terrazza, bar, dettagli architettonici. Ogni spazio del tuo locale fotografato per raccontare l\'atmosfera che offri.' },
            { n: '02', title: 'Shooting piatti e prodotti',     text: 'Food photography professionale che valorizza ogni elemento del menù. Colori, texture, presentazione. Tutto al suo meglio.' },
            { n: '03', title: 'Shooting staff e persone',       text: 'Il team che dà vita al locale. Ritratti autentici che trasmettono professionalità e umanità, il cuore di ogni attività.' },
            { n: '04', title: 'Formati per tutti i canali',     text: 'Formati per web, social e stampa. Un solo shooting produce materiale ottimizzato per ogni uso.' },
            { n: '05', title: 'Identità visiva coerente',       text: 'Colori, luce e stile pensati per un\'identità forte. Ogni foto è immediatamente riconoscibile come tua.' },
            { n: '06', title: 'Diritti d\'uso completi',         text: 'Le foto sono tue, per sempre, su tutti i canali, senza limitazioni. Investimento una tantum, utilizzo illimitato.' },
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
            Pronto a dare una voce<br />visiva alla tua <em>attività?</em>
          </h2>
          <p className="sv-cta-sub">
            Prenota la call gratuita di 30 minuti. Parliamo del progetto e costruiamo insieme i punti forti da comunicare.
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

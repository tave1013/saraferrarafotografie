'use client';

import Link from 'next/link';
import Image from 'next/image';
import { useState } from 'react';
import Nav from '../../components/Nav';
import Footer from '../../components/Footer';
import '../../styles/sara.css';
import '../../styles/servizio.css';

const FAQS_LEFT = [
  {
    q: 'Che tipo di eventi fotografi?',
    a: "Serate a tema, inaugurazioni, lanci di prodotto, cene speciali, eventi privati, anniversari del locale. Se hai qualcosa in programma, parliamone, troveremo il modo giusto per raccontarlo."
  },
  {
    q: 'Devo mandarti un brief in anticipo?',
    a: "Non è obbligatorio, ma una chiacchierata prima dell'evento mi aiuta moltissimo. Capisco il tono, le emozioni che vuoi catturare e i momenti chiave da non perdere. È parte del mio processo."
  },
  {
    q: 'Quante foto ricevo?',
    a: "Dipende dalla durata e dalla complessità dell'evento. Indicativamente un evento di 3-4 ore produce tra 80 e 150 foto lavorate. Lo stabiliamo insieme nella call gratuita."
  },
];

const FAQS_RIGHT = [
  {
    q: 'In quanto tempo ricevo le foto?',
    a: "Generalmente entro 7-14 giorni dall'evento. Se hai bisogno di qualcosa entro 48 ore per i social, possiamo concordare una selezione rapida dei momenti migliori."
  },
  {
    q: 'Posso condividere le foto sui social?',
    a: "È uno degli obiettivi principali! Ricevi il materiale già ottimizzato per Instagram, Facebook e Stories, pronto da pubblicare senza ridimensionamenti o ritocchi extra."
  },
  {
    q: 'Come mai non hai un listino prezzi fisso?',
    a: "Ogni evento è diverso per durata, tipo, location e numero di soggetti. La call gratuita di 30 minuti serve esattamente a capire le tue esigenze e costruire un preventivo su misura."
  },
];

const GALLERY_ITEMS = [
  { src: '/foto/8.webp',  alt: 'Serata inaugurazione nel locale' },
  { src: '/foto/9.webp',  alt: 'Dettagli tavola e cocktail' },
  { src: '/foto/10.webp', alt: 'Atmosfera serale con clienti' },
  { src: '/foto/7.webp',  alt: 'Momenti con i clienti durante evento' },
];

export default function EventiPage() {
  const [openFaq, setOpenFaq] = useState(null);

  return (
    <>
      <Nav />

      {/* ═══ HERO ═══ */}
      <section className="sv-hero">
        <div className="sv-hero-left">
          <Link href="/#servizi" className="sv-back">← Torna ai servizi</Link>
          <div className="hero-eyebrow">Servizio Reportage</div>
          <h1 className="hero-title">
            Il tuo evento<br />merita di essere<br /><em>ricordato</em><br />per sempre.
          </h1>
          <p className="hero-sub">
            Hai organizzato qualcosa di speciale. Non lasciare che quei momenti restino solo nella memoria, lascia che diventino storie da raccontare ai tuoi clienti.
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
              src="/foto/4.webp"
              alt="Reportage fotografico evento serale"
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
              Hai organizzato un evento<br />nel tuo locale. Vuoi foto che<br /><em>lo raccontino davvero.</em>
            </h2>
            <ul className="sv-list">
              <li>
                <span className="sv-list-emoji">🗓️</span>
                <span>Hai in programma una serata speciale, un'inaugurazione o un evento importante per il tuo locale, e vuoi che resti nel tempo, non solo nel ricordo.</span>
              </li>
              <li>
                <span className="sv-list-emoji">✨</span>
                <span>Vorresti fotografie che catturino le emozioni vissute insieme ai tuoi clienti, non scatti sfocati e bui fatti con il telefono nell'oscurità del locale.</span>
              </li>
              <li>
                <span className="sv-list-emoji">😅</span>
                <span>Finora hai lasciato fare <em>"a mio cugggino"</em>. Ogni volta sei rimasto deluso. Stavolta vuoi fare le cose per bene, una volta per tutte.</span>
              </li>
              <li>
                <span className="sv-list-emoji">📲</span>
                <span>Vorresti materiale professionale da condividere con i tuoi clienti affezionati, da pubblicare sui social e usare per promuovere il prossimo evento.</span>
              </li>
            </ul>
          </div>

          <div className="sv-dark-box">
            <div className="section-eyebrow">La soluzione è qui</div>
            <h3 className="sv-dark-box-title">
              Lascia che le <em>emozioni</em><br />parlino nelle foto.
            </h3>
            <p className="sv-dark-box-text">
              Raccontami l'evento che vorresti organizzare, i dettagli, l'atmosfera, le emozioni che desideri rivivere guardando le foto. Con gentilezza e attenzione realizzerò un reportage che narri ogni momento indimenticabile.
            </p>
            <p className="sv-dark-box-text">
              Non otterrai solo un album fotografico digitale con cui rivivere i ricordi, avrai materiale professionale pronto da condividere con i tuoi clienti affezionati e da usare per promuovere i tuoi prossimi eventi.
            </p>
            <a href="https://calendly.com/sara-ferrara" className="btn-primary">
              Parliamo del tuo evento →
            </a>
          </div>

        </div>
      </section>

      {/* ═══ GALLERY ═══ */}
      <section className="sv-gallery">
        <div className="sv-gallery-header">
          <div>
            <div className="section-eyebrow">Dal portfolio</div>
            <h2 className="section-title">Ogni serata ha<br />la sua <em>atmosfera.</em></h2>
          </div>
          <a href="https://calendly.com/sara-ferrara" className="btn-ghost">Prenota la tua call</a>
        </div>

        <div className="sv-gallery-grid">
          <div className="sv-img sv-tall">
            <Image src={GALLERY_ITEMS[0].src} alt={GALLERY_ITEMS[0].alt} fill style={{ objectFit: 'cover' }} />
          </div>
          <div className="sv-img">
            <Image src={GALLERY_ITEMS[1].src} alt={GALLERY_ITEMS[1].alt} fill style={{ objectFit: 'cover' }} />
          </div>
          <div className="sv-img">
            <Image src={GALLERY_ITEMS[2].src} alt={GALLERY_ITEMS[2].alt} fill style={{ objectFit: 'cover' }} />
          </div>
        </div>
      </section>

      {/* ═══ COSA OTTIENI ═══ */}
      <section className="sv-ottieni">
        <div className="sv-ottieni-intro">
          <div className="section-eyebrow">Cosa è incluso</div>
          <h2 className="section-title">Tutto quello che<br />ottieni con il <em>servizio eventi.</em></h2>
          <p>Un reportage professionale non è solo scattare foto, è capire il tuo evento, viverlo con discrezione e restituirtelo come un racconto visivo che emoziona.</p>
        </div>

        <div className="sv-benefits">
          {[
            { n: '01', title: 'Reportage completo', text: "Fotografo l'intero arco dell'evento, preparativi, momenti salienti, emozioni spontanee, dettagli curati. Non perdo un istante." },
            { n: '02', title: 'Album digitale lavorato', text: "Foto post-prodotte in alta risoluzione, ottimizzate per la stampa e per il digitale. Ogni immagine racconta qualcosa." },
            { n: '03', title: 'Materiale per i social', text: "Formati già pronti per Instagram, Facebook e Stories. Pubblichi subito, senza perdere tempo in conversioni o ritocchi." },
            { n: '04', title: 'Coerenza con il brand', text: "Colori, luce e stile sono pensati per essere in linea con l'identità del tuo locale. Ogni foto è riconoscibilmente tua." },
            { n: '05', title: 'Selezione rapida 48h', text: "Hai bisogno di qualche scatto entro 48 ore per cavalcare l'onda social dell'evento? Lo gestiamo insieme prima di iniziare." },
            { n: '06', title: "Diritti d'uso completi", text: "Le foto sono tue. Puoi usarle su tutti i canali, per sempre, senza limitazioni, royalty o copyright da gestire." },
          ].map((b) => (
            <div key={b.n} className="sv-benefit">
              <div className="sv-benefit-num">{b.n}</div>
              <h4 className="sv-benefit-title">{b.title}</h4>
              <p className="sv-benefit-text">{b.text}</p>
            </div>
          ))}
        </div>
      </section>

      {/* ═══ COME FUNZIONA ═══ */}
      <section className="sv-process">
        <div className="section-eyebrow">Come funziona</div>
        <h2 className="section-title">Dal primo contatto<br />alle foto <em>consegnate.</em></h2>

        <div className="sv-steps">
          {[
            { n: '1', title: 'Call gratuita',        text: "Raccontami l'evento: data, tipo, atmosfera, emozioni che vuoi catturare. 30 minuti, nessun impegno." },
            { n: '2', title: 'Briefing pre-evento',  text: "Definiamo i momenti chiave, il tono del reportage e le priorità fotografiche. Arrivo preparata." },
            { n: '3', title: 'Shooting il giorno X', text: "Sono presente dall'inizio alla fine con discrezione. Mi fondo con l'evento senza interromperlo." },
            { n: '4', title: 'Consegna materiale',   text: "Ricevi le foto lavorate, ottimizzate per ogni uso. Pronte da pubblicare e condividere subito." },
          ].map((s) => (
            <div key={s.n} className="sv-step">
              <div className="sv-step-circle">{s.n}</div>
              <h4 className="sv-step-title">{s.title}</h4>
              <p className="sv-step-text">{s.text}</p>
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
            Il tuo prossimo evento<br />merita foto che <em>restano.</em>
          </h2>
          <p className="sv-cta-sub">
            Prenota chiamata gratuita di 30 minuti. Raccontami l'evento, costruiamo insieme il reportage perfetto.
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

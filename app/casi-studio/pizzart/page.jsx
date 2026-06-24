import Nav from '../../components/Nav';
import Footer from '../../components/Footer';
import Image from 'next/image';
import Link from 'next/link';
import '../../styles/sara.css';
import '../../styles/case-study.css';

const caseStudy = {
  slug: 'pizzart',
  client: 'PizzArt',
  title: 'Street to table',
  heroText: 'Foto che esaltano la materia prima e il servizio.',
  fullDesc: 'Servizio per pizzeria con focus su dettaglio e impiattamento. Immagini pensate per social, menu e campagne.',
  metrics: [['+20%', 'Click al menu'], ['1 giorno', 'Shooting base'], ['50+', 'Immagini pronte']],
  gallery: [
    '/foto/Pizzart-1.webp','/foto/Pizzart-2.webp','/foto/Pizzart-3.webp','/foto/Pizzart-4.webp',
    '/foto/Pizzart-5.webp','/foto/Pizzart-6.webp','/foto/Pizzart-7.webp','/foto/Pizzart-8.webp',
    '/foto/Pizzart-9.webp','/foto/Pizzart-10.webp','/foto/Pizzart-11.webp','/foto/Pizzart-12.webp',
    '/foto/Pizzart-13.webp','/foto/Pizzart-14.webp','/foto/Pizzart-15.webp'
  ],
  testimonial: { init: 'P', name: 'Piero, PizzArt', rating: 5, text: 'Le foto hanno fatto la differenza: più ordini e più visibilità.' }
};

export default function PizzartCase() {
  return (
    <>
      <Nav />
      <section className="cs-hero">
        <div className="cs-hero-left">
          <Link href="/#casi-studio" className="cs-back">← Torna ai casi studio</Link>
          <div className="hero-eyebrow">Caso studio · {caseStudy.client}</div>
          <h1 className="hero-title">{caseStudy.title}</h1>
          <p className="hero-sub">{caseStudy.heroText}</p>
          <div className="hero-btns">
            <a href="https://calendly.com/sara-ferrara" className="btn-primary">Prenota chiamata gratuita</a>
          </div>
          <div className="stats-row cs-stats-row">
            {caseStudy.metrics.map(([v, l]) => (
              <div key={l} className="stat-item"><span className="stat-num">{v}</span><span className="stat-label">{l}</span></div>
            ))}
          </div>
        </div>
        <div className="cs-hero-right">
          <div className="cs-hero-photo">
            <Image src={caseStudy.gallery[0]} alt="cover" fill style={{objectFit:'cover'}} priority />
          </div>
        </div>
      </section>

      <section className="cs-story">
        <div className="cs-story-inner">
          <div className="section-eyebrow">Dietro al progetto</div>
          <h2 className="section-title">Una strategia visuale per PizzArt</h2>
          <p>{caseStudy.fullDesc}</p>
        </div>
      </section>

      <section className="cs-gallery-section">
        <h2 className="section-title" style={{textAlign:'center', marginBottom:'3rem'}}>Le immagini del progetto.</h2>
        <div className="cs-gallery">
          {caseStudy.gallery.map((img, i) => (
            <div key={i} className={`cs-gallery-item cs-gallery-item-${i % 3}`}>
              <Image src={img} alt={`img ${i+1}`} width={800} height={1000} style={{objectFit:'cover', width:'100%', height:'100%'}} />
            </div>
          ))}
        </div>
      </section>

      <Footer />
    </>
  );
}

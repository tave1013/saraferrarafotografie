'use client';
import { useState } from 'react';
import Link from 'next/link';

export default function Nav() {
  const [open, setOpen] = useState(false);

  const scrollTo = (id) => {
    setOpen(false);
    if (typeof window === 'undefined') return;
    const el = document.getElementById(id);
    if (el) {
      el.scrollIntoView({ behavior: 'smooth' });
    } else {
      window.location.href = '/#' + id;
    }
  };

  return (
    <>
      <nav className="nav">
        <Link href="/" className="nav-logo">Sara Ferrara</Link>
        <ul className="nav-links">
          <li><Link href="/#about">Chi sono</Link></li>
          <li><Link href="/#servizi">Servizi</Link></li>
          <li><Link href="/#casi-studio">Casi studio</Link></li>
          <li><Link href="/#contatti">Contatti</Link></li>
        </ul>
        <button className="nav-cta" onClick={() => scrollTo('contatti')}>Prenota la call</button>
        <button className="hamburger" onClick={() => setOpen(!open)}>
          <span /><span /><span />
        </button>
      </nav>

      <div className={`mobile-nav ${open ? 'open' : ''}`}>
        <Link href="/#about"    onClick={() => setOpen(false)}>Chi sono</Link>
        <Link href="/#servizi"  onClick={() => setOpen(false)}>Servizi</Link>
        <Link href="/#casi-studio"onClick={() => setOpen(false)}>Casi studio</Link>
        <Link href="/#contatti" onClick={() => setOpen(false)}>Prenota chiamata gratuita</Link>
      </div>
    </>
  );
}

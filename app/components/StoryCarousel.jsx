'use client';

import { useState, useRef, useEffect, useCallback } from 'react';
import Image from 'next/image';

export default function StoryCarousel({ stories, eyebrow, title }) {
  const outerRef   = useRef(null);
  const trackRef   = useRef(null);
  const startX     = useRef(0);
  const curX       = useRef(0);
  const dragging   = useRef(false);
  const base       = useRef(0);
  const [active, setActive] = useState(0);

  const MAX_IDX = stories.length - 1;

  const getStride = useCallback(() => {
    if (!trackRef.current) return 0;
    const firstCard = trackRef.current.querySelector('.sv-story-card');
    if (!firstCard) return 0;
    const trackStyles = getComputedStyle(trackRef.current);
    const gap = parseFloat(trackStyles.gap || trackStyles.columnGap || '0') || 0;
    return firstCard.getBoundingClientRect().width + gap;
  }, []);

  const snapTo = useCallback((idx) => {
    const i = Math.max(0, Math.min(idx, MAX_IDX));
    setActive(i);
    base.current = i * getStride();
    if (trackRef.current) {
      trackRef.current.style.transition = 'transform 0.38s cubic-bezier(0.4,0,0.2,1)';
      trackRef.current.style.transform  = `translateX(-${base.current}px)`;
    }
  }, [MAX_IDX, getStride]);

  const onStart = (x) => {
    dragging.current = true;
    startX.current = x;
    curX.current   = x;
    if (trackRef.current) trackRef.current.style.transition = 'none';
  };
  const onMove = (x) => {
    if (!dragging.current) return;
    curX.current = x;
    if (trackRef.current) trackRef.current.style.transform = `translateX(-${base.current - (x - startX.current)}px)`;
  };
  const onEnd = () => {
    if (!dragging.current) return;
    dragging.current = false;
    const diff = curX.current - startX.current;
    snapTo(Math.abs(diff) > 50 ? (diff < 0 ? active + 1 : active - 1) : active);
  };

  useEffect(() => {
    const el = outerRef.current;
    if (!el) return;
    const mm = (e) => onMove(e.clientX);
    const mu = () => onEnd();
    el.addEventListener('mousemove', mm);
    el.addEventListener('mouseup',   mu);
    el.addEventListener('mouseleave',mu);
    return () => { el.removeEventListener('mousemove', mm); el.removeEventListener('mouseup', mu); el.removeEventListener('mouseleave', mu); };
  }, [active, onEnd]);

  useEffect(() => {
    snapTo(active);
    const onResize = () => snapTo(active);
    window.addEventListener('resize', onResize);
    return () => window.removeEventListener('resize', onResize);
  }, [active, snapTo]);

  return (
    <section className="sv-story-section">
      <div className="sv-story-header">
        <div>
          <div className="section-eyebrow">{eyebrow}</div>
          <h2 className="section-title" dangerouslySetInnerHTML={{ __html: title }} />
        </div>
        <span className="sv-story-hint">← trascina per scorrere →</span>
      </div>

      <div
        ref={outerRef}
        className="sv-story-outer"
        onMouseDown={(e) => { e.preventDefault(); onStart(e.clientX); }}
        onTouchStart={(e) => onStart(e.touches[0].clientX)}
        onTouchMove={(e)  => onMove(e.touches[0].clientX)}
        onTouchEnd={() => onEnd()}
      >
        <div ref={trackRef} className="sv-story-track">
          {stories.map((s, i) => (
            <div key={i} className={`sv-story-card ${i === active ? 'sv-active' : ''}`}>
              <div className="sv-story-bg" style={{ background: s.bg }}>
                {s.src ? (
                  <Image
                    src={s.src}
                    alt={s.alt || s.title}
                    fill
                    sizes="(max-width: 600px) 78vw, (max-width: 900px) 210px, 260px"
                    style={{ objectFit: 'cover' }}
                  />
                ) : (
                  <div className="sv-story-ph-emoji">{s.emoji}</div>
                )}
                <div className="sv-story-info">
                  <span className="sv-story-tag">{s.tag}</span>
                  <div className="sv-story-title">{s.title}</div>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>

      <div className="sv-dots">
        {stories.map((_, i) => (
          <button key={i} className={`sv-dot ${i === active ? 'sv-dot-active' : ''}`} onClick={() => snapTo(i)} aria-label={`Foto ${i + 1}`} />
        ))}
      </div>
    </section>
  );
}

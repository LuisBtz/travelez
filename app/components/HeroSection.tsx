'use client';

import { useEffect, useRef } from 'react';
import { openWA, scrollToSection } from '../../lib/utils';

function generateStars(container: HTMLElement) {
  container.innerHTML = '';
  for (let i = 0; i < 24; i++) {
    const star = document.createElement('div');
    const size = Math.random() * 2.5 + 1;
    star.style.cssText = [
      'position:absolute',
      'border-radius:50%',
      `width:${size}px`,
      `height:${size}px`,
      `background:rgba(255,255,255,${Math.random() * 0.35 + 0.08})`,
      `top:${Math.random() * 100}%`,
      `left:${Math.random() * 100}%`,
      `animation:twinkle ${2 + Math.random() * 3}s ${Math.random() * 4}s ease-in-out infinite`,
    ].join(';');
    container.appendChild(star);
  }
}

export default function HeroSection() {
  const starsRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    if (!starsRef.current) return;
    generateStars(starsRef.current);
  }, []);

  return (
    <section className="hero" aria-label="Propuesta principal">
      <div className="hero__bg" aria-hidden="true" />
      <div className="hero__grid" aria-hidden="true" />
      <div className="hero__stars" ref={starsRef} aria-hidden="true" />
      <div className="hero__circle hero__circle--1" aria-hidden="true" />
      <div className="hero__circle hero__circle--2" aria-hidden="true" />

      <div className="hero__content">
        <div className="hero__trust" aria-label="Respaldado por">
          <span className="hero__trust-dot" aria-hidden="true" />
          <span className="hero__trust-txt">Archer Travel · 70+ años · Evolution Travel</span>
        </div>

        <span className="hero__eyebrow">Certifícate · Crea contenido · Genera ingresos</span>

        <h1 className="hero__h1">
          <span className="hero__h1-sm">Tu pasión por los viajes</span>
          <span className="hero__h1-big">
            puede
            <br />
            <em>pagarte.</em>
          </span>
        </h1>

        <div className="hero__proof" aria-label="Testimonio destacado">
          <div className="hero__proof-av" aria-hidden="true">
            CG
          </div>
          <p className="hero__proof-txt">
            <strong>"Vendí mi primer crucero en la primera semana."</strong>
            <br />— Cris G., Travel Coven · Monterrey
          </p>
        </div>

        <div className="hero__btns">
          <button
            className="hero__btn-main"
            onClick={() => openWA('hero-main')}
            aria-label="Contactar a Macy por WhatsApp"
          >
            <span className="hero__btn-ico" aria-hidden="true">
              W
            </span>
            Escríbeme y te cuento todo
          </button>
          <button
            className="hero__btn-ghost"
            onClick={() => scrollToSection('section-testimonios')}
            aria-label="Ver resultados reales"
          >
            <span className="hero__btn-arrow" aria-hidden="true">
              ↓
            </span>
            Ver resultados reales del Coven
          </button>
        </div>
        <p className="hero__micro">Sin compromiso · Respondo en menos de 2 hrs</p>
      </div>

      <div className="hero__photo" aria-hidden="true">
        <div className="hero__photo-grad" />
        <div className="hero__avatar-zone">
          <div className="hero__avatar-ring">
            <div className="hero__avatar">M</div>
          </div>
          <p className="hero__avatar-lbl">📸 Foto de Macy aquí</p>
        </div>
        <div className="hero__deco-float">
          <div className="hero__deco-item">
            <span>✈</span> Trabajo remoto
          </div>
          <div className="hero__deco-item">
            <span>💰</span> 5+ ingresos
          </div>
          <div className="hero__deco-item">
            <span>🔮</span> Travel Coven
          </div>
        </div>
      </div>
    </section>
  );
}

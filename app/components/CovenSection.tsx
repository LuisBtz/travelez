'use client';

import { useEffect, useRef, useState } from 'react';
import { CONFIG } from '../../lib/config';

export default function CovenSection() {
  const [count, setCount] = useState(0);
  const counterRef = useRef<HTMLDivElement | null>(null);
  const target = CONFIG.covenCount || 0;

  useEffect(() => {
    if (!counterRef.current) return;

    const el = counterRef.current;
    let observer: IntersectionObserver | null = null;

    function animateCount() {
      const duration = 1600;
      const start = performance.now();
      const initial = 0;

      function tick(now: number) {
        const progress = Math.min(1, (now - start) / duration);
        setCount(Math.floor(initial + (target - initial) * progress));
        if (progress < 1) {
          requestAnimationFrame(tick);
        }
      }

      requestAnimationFrame(tick);
    }

    if ('IntersectionObserver' in window) {
      observer = new IntersectionObserver(
        (entries) => {
          entries.forEach((entry) => {
            if (entry.isIntersecting) {
              animateCount();
              observer?.disconnect();
            }
          });
        },
        { threshold: 0.4 },
      );
      observer.observe(el);
    } else {
      setCount(target);
    }

    return () => observer?.disconnect();
  }, [target]);

  return (
    <section className="coven-sec" aria-label="The Travel Coven">
      <div className="coven-sec__d1" aria-hidden="true" />
      <div className="coven-sec__d2" aria-hidden="true" />
      <div className="coven-sec__top">
        <img
          className="coven-sec__logo"
          src="/LOGO_the_travel_coven.png"
          alt="The Travel Coven"
        />
        <div>
          <span className="coven-sec__label">¿Qué es el Coven?</span>
          <h2 className="coven-sec__title">
            The Travel <em>Coven</em>
          </h2>
        </div>
      </div>
      <p className="coven-sec__body">
        El Coven es una comunidad de agentes que monetizan su pasión por los viajes con
        mentoría real, herramientas y una estrategia probada. Aquí se construye talento,
        marca personal y un ingreso recurrente.
      </p>

      <div className="coven-sec__counter">
        <div>
          <div className="coven-sec__num" id="cvCount" ref={counterRef}>
            {count.toLocaleString('es-MX')}
          </div>
          <div className="coven-sec__num-lbl">
            <strong>Agentes activas</strong>
            <span>en el Coven</span>
          </div>
        </div>
        <div className="coven-sec__tags">
          <span className="coven-tag">Mentoría real</span>
          <span className="coven-tag">Instrucción paso a paso</span>
          <span className="coven-tag">Comunidad activa</span>
        </div>
      </div>
    </section>
  );
}

'use client';

import { openWA } from '../../lib/utils';
import { CONFIG } from '../../lib/config';

export default function PriceSection() {
  const spotsLeft = CONFIG.spotsLeft ?? 0;

  return (
    <section className="price-sec" aria-label="Precio e inversión">
      <div className="price-sec__d1" aria-hidden="true" />
      <div className="price-sec__d2" aria-hidden="true" />
      <div className="price-sec__star" style={{ top: '10%', left: '20%' }} aria-hidden="true">
        ✨
      </div>
      <div className="price-sec__star" style={{ top: '35%', right: '15%' }} aria-hidden="true">
        ✨
      </div>
      <div className="price-sec__star" style={{ bottom: '12%', left: '22%' }} aria-hidden="true">
        ✨
      </div>

      <span className="price-sec__tag">Únete al Coven</span>
      <div className="price-sec__amount">
        <span className="price-sec__usd">USD</span> 9
      </div>
      <div className="price-sec__period">por mes</div>
      <div className="price-sec__day">~ $2 USD al día</div>

      <div className="urgency">
        <div className="urgency__top">
          <div className="urgency__fire" aria-hidden="true">
            🔥
          </div>
          <div>
            <h3 className="urgency__title">Quedan pocos lugares</h3>
            <p className="urgency__sub">El precio y el cupo pueden cambiar sin aviso.</p>
          </div>
        </div>
        <div className="urgency__spots">
          <div className="urgency__spots-l">
            <div className="urgency__spots-lbl">Lugares disponibles</div>
            <div className="urgency__spots-n">{spotsLeft}</div>
            <div className="urgency__spots-s">actualizado en tiempo real</div>
          </div>
          <div className="urgency__bar-wrap">
            <div className="urgency__bar-track">
              <div className="urgency__bar-fill" style={{ width: '73%' }} />
            </div>
            <div className="urgency__bar-taken">{spotsLeft} lugares tomados</div>
          </div>
        </div>
        <div className="webinar-row">
          <div className="webinar-row__ico" aria-hidden="true">
            🗓️
          </div>
          <div>
            <h4 className="webinar-row__t">Webinar en vivo</h4>
            <p className="webinar-row__times">Lun–Vie 12pm · 8pm</p>
            <p className="webinar-row__s">Pregunta en vivo, resolución de dudas y cupo limitado</p>
          </div>
        </div>
      </div>

      <button
        className="price-btn"
        onClick={() => openWA('price')}
        aria-label="Apartar lugar en el Travel Coven"
      >
        <span className="price-btn__ico" aria-hidden="true">
          W
        </span>
        Aparta tu lugar ahora
      </button>
      <div className="price-sec__note">La membresía es mensual, puedes salir en cualquier momento.</div>
    </section>
  );
}

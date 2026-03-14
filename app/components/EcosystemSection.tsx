'use client';

import { useMemo, useState } from 'react';

type AccItem = {
  icon: string;
  name: string;
  pills: string[];
  description: string;
  how: string;
  color: string;
  variant?: 'lila' | 'blue' | 'lev';
};

const ACCORDION_DATA: AccItem[] = [
  {
    icon: '💰',
    name: 'Afiliaciones',
    pills: ['Comisiones', 'Contenido', 'Continua'],
    description: 'Recomiendas productos de viaje y cobras comisión por cada venta desde tu contenido.',
    how: 'listas "esenciales para crucero" y hauls que convierten naturalmente.',
    color: '#B39DDB',
    variant: 'lila',
  },
  {
    icon: '🏷️',
    name: 'Códigos de descuento',
    pills: ['Comisión recurrente', 'Clientes felices', 'Recompra'],
    description: 'Códigos de descuento para tus clientes. Comisión recurrente cada vez que los usan.',
    how: 'mini-guías de preparación de viaje con productos integrados.',
    color: '#5B8FA8',
    variant: 'blue',
  },
  {
    icon: '📣',
    name: 'Tu canal principal',
    pills: ['Audiencia', 'Contenido', 'Publicidad'],
    description: 'El canal que multiplica todos los demás ingresos. Clientes, afiliados y Coven en uno.',
    how: '9 años de publicidad digital al servicio de tu marca y voz.',
    color: '#B39DDB',
    variant: 'lev',
  },
];

const DESTINATIONS = [
  { emoji: '🌊', label: 'Cruceros' },
  { emoji: '🏰', label: 'Disney' },
  { emoji: '🌍', label: 'Europa' },
  { emoji: '🛫', label: 'Viajes internacionales' },
];

export default function EcosystemSection() {
  const [openIndex, setOpenIndex] = useState<number | null>(0);
  const [activeDest, setActiveDest] = useState(0);

  const accordionItems = useMemo(() => ACCORDION_DATA, []);

  return (
    <section className="eco" aria-label="Ecosistema de ingresos">
      <div className="eco__header">
        <div className="eco__header-grid" aria-hidden="true" />
        <div className="eco__header-circle" aria-hidden="true" />
        <div className="eco__header-content">
          <h2 className="eco__h">
            <span>Tu ecosistema</span> de ingresos
          </h2>
          <p className="eco__sub">
            El Coven te ayuda a activar 5 fuentes de ingreso desde una sola cosa: tu
            contenido + tu voz.
          </p>
        </div>
      </div>
      <div className="eco__fade" aria-hidden="true" />
      <div className="eco__body">
        <div className="eco-label eco-label--main">
          <div className="eco-label__line" />
          <div className="eco-label__txt">Ingreso principal</div>
        </div>

        <div className="mc" role="region" aria-label="Principal fuente de ingresos">
          <div className="mc__top">
            <div className="mc__badge">Principal</div>
            <div className="mc__title">Tu contenido + tu comunidad</div>
            <p className="mc__body">
              Tu canal se convierte en una máquina que trae clientes, afiliados y reservas.
            </p>
          </div>
          <div className="mc__commission">
            <div className="mc__comm-num">$120</div>
            <div className="mc__comm-txt">
              <strong>Comisión promedio por venta</strong>
              <span>Dependiendo del producto y canal</span>
            </div>
          </div>
          <div className="mc__chips">
            <span className="mc__chip">TikTok</span>
            <span className="mc__chip">Instagram</span>
            <span className="mc__chip">WhatsApp</span>
            <span className="mc__chip">Blog</span>
          </div>
        </div>

        <div className="eco-label eco-label--comp">
          <div className="eco-label__line" />
          <div className="eco-label__txt">Ingresos complementarios</div>
        </div>

        <div className="acc-stack" role="list">
          {accordionItems.map((item, idx) => {
            const isOpen = openIndex === idx;
            return (
              <div
                key={item.name}
                className={`acc${isOpen ? ' is-open' : ''}`}
                role="listitem"
              >
                <button
                  type="button"
                  className="acc__q"
                  onClick={() => setOpenIndex(isOpen ? null : idx)}
                  aria-expanded={isOpen}
                  aria-controls={`acc-body-${idx}`}
                >
                  <div className={`acc__ico acc__ico--${item.variant ?? 'l'}`}>{item.icon}</div>
                  <div className="acc__main">
                    <h3 className="acc__name">{item.name}</h3>
                    <div className="acc__pills">
                      {item.pills.map((pill) => (
                        <span key={pill} className="acc__pill">
                          {pill}
                        </span>
                      ))}
                    </div>
                  </div>
                  <div className="acc__arr" aria-hidden="true">
                    ▾
                  </div>
                </button>
                <div className="acc__body" id={`acc-body-${idx}`} role="region">
                  <div className="acc__inner">
                    <p className="acc__desc">{item.description}</p>
                    <div className="acc__how">
                      <div
                        className="acc__dot"
                        style={{ background: item.color || '#B39DDB' }}
                      />
                      <p className="acc__how-txt">
                        <strong style={{ color: item.color || '#B39DDB' }}>
                          Cómo lo potenciamos:
                        </strong>{' '}
                        {item.how}
                      </p>
                    </div>
                  </div>
                </div>
              </div>
            );
          })}
        </div>

        <div className="eco-label eco-label--opt">
          <div className="eco-label__line" />
          <div className="eco-label__txt">Opcional (genial para tu marca)</div>
        </div>
        <div className="opt">
          <div className="opt__ico">🏝️</div>
          <div>
            <div className="opt__tag">Destino</div>
            <div className="opt__title">Marca tus favoritos</div>
            <div className="opt__desc">
              Señala qué destinos y experiencias te inspiran y hazlos parte de tu mensaje.
            </div>
          </div>
        </div>

        <div className="dest-bar" aria-label="Selección de destinos">
          <div className="dest-bar__line" />
          <div className="dest-bar__txt">Toca para ver</div>
          <div className="dest-bar__line" />
        </div>
        <div className="dest-strip" role="list">
          {DESTINATIONS.map((dest, idx) => (
            <button
              key={dest.label}
              type="button"
              className={`dest dest--${idx + 1}`}
              role="listitem"
              onClick={() => setActiveDest(idx)}
              onKeyDown={(event) => {
                if (event.key === 'Enter' || event.key === ' ') {
                  setActiveDest(idx);
                  event.preventDefault();
                }
              }}
              style={{ flex: activeDest === idx ? 1.7 : 1 }}
            >
              <div className="dest__bg" aria-hidden="true" />
              <div className="dest__overlay" aria-hidden="true" />
              <div className="dest__content">
                <span className="dest__emoji">{dest.emoji}</span>
                <span className="dest__name">{dest.label}</span>
              </div>
            </button>
          ))}
        </div>
      </div>
    </section>
  );
}

'use client';

const waMessages = [
  {
    id: 'cg',
    name: 'Cris G.',
    city: 'Monterrey',
    gradient: 'linear-gradient(135deg,#C41E1E,#e85555)',
    message:
      '🚢 ¡Macy! ¡Cerré mi primera reserva de crucero! No lo puedo creer, pensé que tardaría meses 😭✨',
    time: 'hace 3 semanas · ✓✓',
  },
  {
    id: 'ys',
    name: 'Yess S.',
    city: 'CDMX',
    gradient: 'linear-gradient(135deg,#B39DDB,#5B8FA8)',
    message:
      '🏰 ¡Esta semana cerré 3 paquetes Disney! La mentoría de contenido lo cambió todo, empecé a atraer clientes sola 🎉',
    time: 'hace 1 semana · ✓✓',
  },
  {
    id: 'ch',
    name: 'Chelito R.',
    city: 'Guadalajara',
    gradient: 'linear-gradient(135deg,#C8960A,#e8a020)',
    message:
      '🌊 ¡Llegamos a 300 agentes en el equipo! Gracias Macy por enseñarme a liderar. Esto es real 🔥💪',
    time: 'hace 2 días · ✓✓',
  },
];

const cards = [
  {
    id: 'cg',
    label: 'CG',
    name: 'Cris G.',
    role: 'Agente Travel Coven · Monterrey, NL',
    tag: '✈ Viajes generales',
    tagStyle: 'tcard__tag--r',
    stripe: 'tcard__stripe--r',
    stars: 5,
    text:
      '"Empecé sin saber nada de viajes. En mi primer mes vendí un crucero y recuperé toda mi inversión. La mentoría va más allá de la certificación — Macy me enseñó a crear contenido, armar mi marca y monetizarla de más de una forma."',
    result: {
      ico: '🏆',
      title: 'Recuperó su inversión en el primer mes',
      subtitle: 'Primera venta: crucero · Monterrey',
    },
  },
  {
    id: 'ys',
    label: 'YS',
    name: 'Yess S.',
    role: 'Agente Travel Coven · Equipo de 42+ agentes',
    tag: '🏰 Especialista Disney',
    tagStyle: 'tcard__tag--l',
    stripe: 'tcard__stripe--l',
    stars: 5,
    text:
      '"Siempre fui la que sabía todo de Disney en mi grupo de amigas. Nunca imaginé que ese conocimiento podía convertirse en un negocio real. Con la mentoría aprendí a posicionarme, crear contenido que atrae clientes y cerrar reservas consistentemente."',
    result: {
      ico: '⭐',
      title: 'Lidera un equipo de 42+ agentes',
      subtitle: 'Especialista Disney · Travel Coven',
    },
  },
];

function StarRating({ count }: { count: number }) {
  return (
    <div className="stars" aria-label={`${count} estrellas`}>
      {Array.from({ length: count }).map((_, i) => (
        <div key={i} className="star" />
      ))}
    </div>
  );
}

export default function TestimonialsSection() {
  return (
    <section className="testi-sec" aria-label="Testimonios reales">
      <span className="sec__tag">El Coven habla por sí solo</span>
      <h2 className="sec__h2">
        Resultados <em>reales.</em>
      </h2>

      <div className="wa-strip" aria-label="Mensajes de WhatsApp reales">
        {waMessages.map((msg) => (
          <div key={msg.id} className="wa-card">
            <div className="wa-card__bar" />
            <div className="wa-card__inner">
              <div className="wa-card__head">
                <div
                  className="wa-card__av"
                  style={{ background: msg.gradient }}
                >
                  {msg.id.toUpperCase()}
                </div>
                <span className="wa-card__name">{msg.name}</span>
                <span className="wa-card__city">· {msg.city}</span>
              </div>
              <div className="wa-card__bubble">
                {msg.message}
                <div className="wa-card__time">{msg.time}</div>
              </div>
            </div>
          </div>
        ))}
      </div>

      <div className="testi-grid" style={{ marginTop: 20 }}>
        {cards.map((card) => (
          <article key={card.id} className="tcard">
            <div className={`tcard__stripe ${card.stripe}`} />
            <div className="tcard__head">
              <div className={`tcard__av ${card.tagStyle}`}>{card.label}</div>
              <div>
                <div className="tcard__name">{card.name}</div>
                <div className="tcard__role">{card.role}</div>
                <span className={`tcard__tag ${card.tagStyle}`}>{card.tag}</span>
              </div>
            </div>
            <StarRating count={card.stars} />
            <p className="tcard__txt">{card.text}</p>
            <div className="tcard__result">
              <span className="tcard__result-ico">{card.result.ico}</span>
              <div>
                <div className="tcard__result-t">{card.result.title}</div>
                <div className="tcard__result-s">{card.result.subtitle}</div>
              </div>
            </div>
          </article>
        ))}
      </div>
    </section>
  );
}

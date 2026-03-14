'use client';

const painCards = [
  {
    icon: '😔',
    before: '"Organizo todos los viajes del grupo y no cobro nada."',
    after: 'Cobras comisión en cada crucero y paquete que reservas.',
  },
  {
    icon: '😔',
    before: '"Creo contenido de viajes pero el algoritmo es el único que gana."',
    after: 'Tu contenido genera ingresos de 5 fuentes mientras duermes.',
  },
  {
    icon: '😔',
    before: '"Tengo talento pero no sé cómo convertirlo en algo que pague."',
    after: 'Marca personal, clientes y agenda propia. Trabajas desde donde quieras.',
  },
  {
    icon: '😔',
    before: '"Quiero más para mi vida pero no sé por dónde empezar."',
    after: 'Empiezas con 1 hora al día. Pronto tienes clientes, contenido y una comunidad.',
  },
];

export default function PainSection() {
  return (
    <section className="pain-sec" aria-label="Transformaciones del Coven">
      <span
        className="pain-sec__sticker"
        style={{ top: 10, right: 12, transform: 'rotate(12deg)' }}
        aria-hidden="true"
      >
        ✦
      </span>
      <span
        className="pain-sec__sticker"
        style={{ bottom: 16, left: 8, transform: 'rotate(-8deg)' }}
        aria-hidden="true"
      >
        🔮
      </span>
      <span className="sec__tag">¿Te suena familiar?</span>
      <h2 className="sec__h2">
        Esto cambia
        <br />
        con el <em>Coven.</em>
      </h2>
      <div className="pain-cards">
        {painCards.map((card) => (
          <article key={card.before} className="pain-card">
            <div className="pain-card__top">
              <span className="pain-card__ico" aria-hidden="true">
                {card.icon}
              </span>
              <p className="pain-card__before">{card.before}</p>
            </div>
            <div className="pain-card__bot">
              <div className="pain-card__check" aria-hidden="true">
                ✦
              </div>
              <p className="pain-card__after">{card.after}</p>
            </div>
          </article>
        ))}
      </div>
    </section>
  );
}

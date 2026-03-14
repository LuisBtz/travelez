'use client';

export default function OfferSection() {
  const items = [
    {
      icon: '🎓',
      title: 'Certificación Archer Travel',
      description: 'Todo el conocimiento para vender viajes desde cero.',
    },
    {
      icon: '📱',
      title: 'Mentoría en contenido',
      description: 'Plantillas y estrategia para convertir cada publicación en clientes.',
    },
    {
      icon: '🤝',
      title: 'Acceso al Coven',
      description: 'Comunidad activa + apoyos para cerrar tu primera venta.',
    },
    {
      icon: '💡',
      title: 'Estrategia publicitaria',
      description: '9 años de experiencia en ads para acelerar tu crecimiento.',
    },
  ];

  return (
    <section className="offer-sec" aria-label="Qué incluye la membresía">
      <span className="sec__tag">Esto está incluido</span>
      <h2 className="sec__h2">
        Una membresía hecha para que <em>ganes</em>.
      </h2>
      <div className="offer-grid">
        {items.map((item) => (
          <div key={item.title} className="offer-item">
            <div className="offer-item__ico" aria-hidden="true">
              {item.icon}
            </div>
            <div>
              <h3 className="offer-item__t">{item.title}</h3>
              <p className="offer-item__d">{item.description}</p>
            </div>
          </div>
        ))}
      </div>
      <div className="archer">
        <div className="archer__ico" aria-hidden="true">
          🛡️
        </div>
        <div>
          <h3 className="archer__t">Acreditado por Archer Travel</h3>
          <p className="archer__d">
            El respaldo de una agencia con presencia internacional y más de 70 años en la industria.
          </p>
        </div>
      </div>
    </section>
  );
}

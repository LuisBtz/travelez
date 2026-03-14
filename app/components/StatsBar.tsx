'use client';

const stats = [
  { value: '9', label: 'USD/mes\nmembresía' },
  { value: '5+', label: 'fuentes de\ningreso' },
  { value: '9', label: 'años de\nmentoría' },
  { value: '24h', label: 'activa y\nvendiendo' },
];

export default function StatsBar() {
  return (
    <div className="stats" role="list" aria-label="Métricas clave">
      {stats.map((stat) => (
        <div key={stat.value} className="stat" role="listitem">
          <div className="stat__num">{stat.value}</div>
          <div className="stat__lbl">
            {stat.label.split('\n').map((line, index) => (
              <span key={index}>
                {line}
                {index < stat.label.split('\n').length - 1 ? <br /> : null}
              </span>
            ))}
          </div>
        </div>
      ))}
    </div>
  );
}

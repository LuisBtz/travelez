'use client';

const STEPS = [
  {
    number: 1,
    title: 'Empieza con tu certificación',
    body: 'Completa la certificación de Archer Travel y recibe material listo para publicar.',
  },
  {
    number: 2,
    title: 'Publica y posiciona',
    body: 'Aprende a crear contenido que atrae clientes y convierte en ventas.',
  },
  {
    number: 3,
    title: 'Cobra y repite',
    body: 'Cobra comisión desde tu primer cliente y multiplica tus ingresos con cada venta.',
  },
];

export default function StepsSection() {
  return (
    <section className="steps-sec" aria-label="Cómo empezar">
      <span className="sec__tag sec__tag--lila">Tu plan paso a paso</span>
      <h2 className="sec__h2">
        Empieza hoy y <em>crece</em> desde el primer mes.
      </h2>

      <div className="steps">
        <div className="steps__line" aria-hidden="true" />
        {STEPS.map((step) => (
          <div key={step.number} className="step">
            <div className={`step__num step__num--${step.number}`}>{step.number}</div>
            <div>
              <h3 className="step__title">{step.title}</h3>
              <p className="step__body">{step.body}</p>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}

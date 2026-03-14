'use client';

import { useState } from 'react';

const FAQ_ITEMS = [
  {
    question: '¿Necesito experiencia en viajes?',
    answer:
      'Para nada. La certificación de Archer Travel te da todo lo que necesitas. La mayoría del Coven empezó desde cero — yo te acompaño los primeros meses.',
  },
  {
    question: '¿Cuánto tiempo tardaré en ver resultados?',
    answer:
      'Cada persona es distinta, pero muchas agentes cierran su primera venta en las primeras semanas con el método del Coven.',
  },
  {
    question: '¿Puedo hacerlo desde cualquier país?',
    answer:
      'Sí. Mientras tengas internet y acceso a WhatsApp, puedes vender paquetes, cruceros y servicios a clientes en todo el mundo.',
  },
];

export default function FaqSection() {
  const [openIndex, setOpenIndex] = useState<number | null>(null);

  return (
    <section className="faq-sec" aria-label="Preguntas frecuentes">
      <span className="sec__tag">FAQ</span>
      <h2 className="sec__h2">
        Preguntas <em>frecuentes</em>
      </h2>
      <div className="faq" id="faqList">
        {FAQ_ITEMS.map((item, index) => {
          const isOpen = openIndex === index;
          return (
            <div
              key={item.question}
              className={`faq-item${isOpen ? ' is-open' : ''}`}
            >
              <button
                type="button"
                className="faq-item__q"
                onClick={() => setOpenIndex(isOpen ? null : index)}
                aria-expanded={isOpen}
                aria-controls={`faq-body-${index}`}
              >
                {item.question}
                <span className="faq-item__arr" aria-hidden="true">
                  ▾
                </span>
              </button>
              <div className="faq-item__body" id={`faq-body-${index}`} role="region">
                <div className="faq-item__inner">{item.answer}</div>
              </div>
            </div>
          );
        })}
      </div>
    </section>
  );
}

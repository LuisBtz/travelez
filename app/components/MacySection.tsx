'use client';

export default function MacySection() {
  return (
    <section className="macy-sec" aria-label="Tu mentora Macy">
      <div className="macy-sec__d1" aria-hidden="true" />
      <div className="macy-sec__d2" aria-hidden="true" />
      <div className="macy-sec__grid">
        <div className="macy-sec__col-left">
          <div className="macy-sec__head">
            <div className="macy-sec__av-wrap">
              <div className="macy-sec__av">M</div>
              <div className="macy-sec__av-badge" aria-hidden="true">
                ⭐
              </div>
            </div>
            <div>
              <div className="macy-sec__name">
                Macy <em>—</em>
              </div>
              <div className="macy-sec__handle">@travelezviajes</div>
              <div className="macy-sec__role">Agente de viajes certificada · Mentora digital</div>
            </div>
          </div>
          <div className="macy-sec__quote">
            "Te acompaño en cada paso: desde tu primera venta hasta que tengas un flujo constante de ingresos."
          </div>
        </div>
        <div className="macy-sec__col-right">
          <div className="tiktok-embed">
            <div className="tiktok-embed__top">
              <div className="tiktok-embed__av">M</div>
              <div className="tiktok-embed__handle">@travelezviajes</div>
              <div className="tiktok-embed__tag">Live</div>
            </div>
            <div className="tiktok-embed__screen">
              <div className="tiktok-embed__play">▶</div>
              <div className="tiktok-embed__deco">✨</div>
            </div>
            <div className="tiktok-embed__caption">
              Esta mentoría está pensada para agentes soñadores que quieren resultados reales.
            </div>
          </div>
          <div className="brands-title">Nos han visto en</div>
          <div className="brands">
            <span className="brand">TikTok</span>
            <span className="brand">Instagram</span>
            <span className="brand">YouTube</span>
            <span className="brand">Facebook</span>
          </div>
        </div>
      </div>
    </section>
  );
}

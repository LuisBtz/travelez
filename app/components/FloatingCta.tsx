'use client';

import { useMemo } from 'react';
import { openWA } from '../../lib/utils';
import { CONFIG } from '../../lib/config';

export default function FloatingCta() {
  const spotsText = useMemo(() => {
    if (typeof CONFIG.spotsLeft === 'number') {
      return `Aparta tu lugar — solo quedan ${CONFIG.spotsLeft}`;
    }
    return 'Aparta tu lugar';
  }, []);

  return (
    <div className="fcta" role="complementary" aria-label="Contacto rápido">
      <button
        className="fcta__btn"
        onClick={() => openWA('float')}
        aria-label="Escribir por WhatsApp"
      >
        <span className="fcta__ico" aria-hidden="true">
          W
        </span>
        {spotsText}
      </button>
      <div className="fcta__note">Webinar gratis · Lun–Vie 12pm y 8pm · @travelezviajes</div>
    </div>
  );
}

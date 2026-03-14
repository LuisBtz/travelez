'use client';

import { openWA } from '../../lib/utils';

export default function Header() {
  return (
    <header>
      <nav className="nav" role="navigation" aria-label="Navegación principal">
        <div className="nav__logo">
          <div className="nav__wordmark">
            travel<span>ez</span>
          </div>
          <div className="nav__sep" aria-hidden="true" />
          <div className="nav__sub">The Travel Coven</div>
        </div>
        <button
          className="nav__btn"
          aria-label="Únete al Travel Coven"
          onClick={() => openWA('nav')}
        >
          Únete ✨
        </button>
      </nav>
    </header>
  );
}

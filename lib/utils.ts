import { CONFIG } from './config';

export function openWA(source: keyof typeof CONFIG.waMessages | 'default' = 'default') {
  const msg = CONFIG.waMessages[source] ?? CONFIG.waMessages.default;
  const url = `https://wa.me/${CONFIG.waNumber}?text=${encodeURIComponent(msg)}`;
  window.open(url, '_blank', 'noopener,noreferrer');
}

export function scrollToSection(id: string) {
  const el = document.getElementById(id);
  if (el) {
    el.scrollIntoView({ behavior: 'smooth', block: 'start' });
  }
}

'use client';

const items = [
  'Cruceros',
  'Disney',
  'Europa',
  'TikTok Shop',
  'Amazon',
  'Holafly',
  'Marca Personal',
  'Travel Coven',
];

export default function Ticker() {
  const renderedItems = [...items, ...items];
  return (
    <div className="ticker" aria-hidden="true">
      <div className="ticker__inner">
        {renderedItems.map((item, index) => (
          <span key={`${item}-${index}`} className="ticker__item">
            {item}
            <span className="ticker__dot" />
          </span>
        ))}
      </div>
    </div>
  );
}

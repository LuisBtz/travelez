import './globals.css';
import type { Metadata } from 'next';
import { Inter, Syne, Playfair_Display } from 'next/font/google';

const inter = Inter({ subsets: ['latin'], variable: '--font-body', display: 'swap' });
const syne = Syne({ subsets: ['latin'], variable: '--font-sans', weight: ['700', '800'], display: 'swap' });
const playfair = Playfair_Display({ subsets: ['latin'], variable: '--font-serif', weight: ['700', '900'], display: 'swap' });

export const metadata: Metadata = {
  title: 'Travelez · The Travel Coven — Certifícate como Agente de Viajes y genera ingresos reales',
  description:
    'Únete a The Travel Coven. Certifícate como agente de viajes con Archer Travel, construye tu marca personal y genera ingresos de 5 fuentes. Mentoría de 9 años en publicidad incluida. Por menos de $2 USD al día.',
  metadataBase: new URL('https://travelez.com.mx'),
  openGraph: {
    type: 'website',
    url: 'https://travelez.com.mx/agentes',
    title: 'Travelez · The Travel Coven — Convierte tu amor por los viajes en tu negocio',
    description:
      'Certifícate como agente de viajes, construye tu marca personal y genera ingresos de 5 fuentes. Mentoría real incluida. Solo quedan 4 lugares disponibles este mes.',
    images: [
      {
        url: 'https://travelez.com.mx/og-image.jpg',
        width: 1200,
        height: 630,
        alt: 'The Travel Coven — Travelez con Macy',
      },
    ],
    locale: 'es_MX',
    siteName: 'Travelez · The Travel Coven',
  },
  twitter: {
    card: 'summary_large_image',
    site: '@travelezviajes',
    creator: '@travelezviajes',
    title: 'The Travel Coven — Convierte tu amor por los viajes en tu negocio',
    description:
      'Certifícate, crea contenido y genera ingresos de 5 fuentes. Mentoría real de 9 años en publicidad. Solo 4 lugares disponibles.',
    images: ['https://travelez.com.mx/og-image.jpg'],
  },
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="es-MX" className={`${inter.variable} ${syne.variable} ${playfair.variable}`}>
      <body>{children}</body>
    </html>
  );
}

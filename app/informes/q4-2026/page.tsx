import type { Metadata, Viewport } from 'next';
import InformeQ4 from '@/components/informes/informe-q4';
import '../informes.css';

export const metadata: Metadata = {
  title: { absolute: 'De Google al WhatsApp · Informe SEO Q4 2026 | Saints & Sinners × RCO Labs' },
  description: 'Resultados SEO del último trimestre de 2026 y plan para enero–marzo de 2027.',
  alternates: { canonical: '/informes/q4-2026' },
  robots: { index: false, follow: false, nocache: true, googleBot: { index: false, follow: false } },
};

export const viewport: Viewport = {
  themeColor: '#0b0b0c',
  width: 'device-width',
  initialScale: 1,
};

export default function InformeQ4Page() {
  return <InformeQ4 />;
}

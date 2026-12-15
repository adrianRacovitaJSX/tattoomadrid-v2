'use client';

import { usePathname } from 'next/navigation';
import Header from '@/components/site/header';
import Footer from '@/components/site/footer';
import MobileCtaBar from '@/components/site/mobile-cta-bar';

export default function SiteFrame({
  children,
}: {
  children: React.ReactNode;
}) {
  const pathname = usePathname();
  const isAdmin = pathname?.startsWith('/admin');
  const isPanel = pathname?.startsWith('/panel');
  const isLanding = pathname?.startsWith('/landing');
  const isAutomations = pathname?.startsWith('/automations');
  const isInforme = pathname?.startsWith('/informes');

  if (isAdmin || isPanel || isLanding || isAutomations || isInforme) {
    // Studio embebido, panel de clientes, panel técnico, informes y landings:
    // pantalla completa, sin cabecera ni pie.
    return <>{children}</>;
  }

  // En su propia landing la franja de financiación sobra.
  const showFinancing = pathname !== '/financiar-tatuaje';

  return (
    <div className="flex min-h-screen flex-col">
      <Header financingBar={showFinancing} />
      <main id="contenido" className={showFinancing ? 'flex-grow pt-10' : 'flex-grow'}>
        {children}
      </main>
      <Footer />
      <MobileCtaBar />
    </div>
  );
}

import Image from 'next/image';
import Link from 'next/link';
import { ArrowUpRight, Check } from 'lucide-react';
import JsonLd from '@/components/json-ld';
import { buildMetadata, SITE_URL } from '@/lib/seo';
import { PIECES } from '@/lib/portfolio';
import {
  FINANCING_FAQS,
  FINANCING_FEE_LABEL,
  FINANCING_PROVIDER,
  FINANCING_STEPS,
  FINANCING_WHATSAPP_MESSAGE,
} from '@/lib/financing';
import { Breadcrumbs, Container, CtaBand, FaqList, Section, SectionHeader } from '@/components/site/blocks';
import { WhatsAppLink } from '@/components/site/cta-link';
import { LocationSection } from '@/components/site/sections';
import FinancingCalculator from '@/components/site/financing-calculator';

export const metadata = buildMetadata({
  title: 'Financiar Tatuaje en Madrid: 3 o 4 Cuotas',
  description:
    'Financia tu tatuaje en Madrid con Scalapay: paga en 3 o 4 cuotas, sin señal y tatúate tras la primera. Calcula tus cuotas y pide presupuesto por WhatsApp.',
  path: '/financiar-tatuaje',
  mdSlug: 'financiar-tatuaje',
  ogTitle: 'Financia tu tatuaje en Madrid',
  ogKicker: 'En 3 o 4 cuotas con Scalapay',
  keywords: [
    'financiar tatuaje Madrid',
    'tatuaje a plazos Madrid',
    'pagar tatuaje a plazos',
    'tatuaje en cuotas',
    'financiación tatuajes',
    'tatuaje Scalapay',
  ],
});

const HERO_POINTS = [
  'Paga en 3 o 4 cuotas mensuales',
  'Te tatúas tras pagar la primera',
  'Sin señal aparte',
];

const TERMS = [
  { term: 'Cargo de financiación', detail: `${FINANCING_FEE_LABEL}, una sola vez, incluido en la primera cuota.` },
  { term: 'Resto de cuotas', detail: 'El precio del tatuaje dividido entre 3 o 4. Sin intereses ni extras.' },
  { term: 'Señal', detail: 'No hace falta. La primera cuota ya reserva tu sesión.' },
  { term: 'Antes de aceptar', detail: `${FINANCING_PROVIDER} te enseña cada fecha y cada importe. Si no te encaja, no aceptas.` },
];

const findPiece = (id: string) => PIECES.find((p) => p.id === id);
const HERO_PIECE = findPiece('manga-realismo-muerte-buho');
const BIG_PIECES = ['espalda-realismo-clasico', 'manga-japonesa-dragon-hannya', 'manga-realismo-payaso']
  .map(findPiece)
  .filter((p) => p !== undefined);

export default function FinanciarTatuajePage() {
  return (
    <>
      <JsonLd
        id="ld-service-financiacion"
        data={{
          '@context': 'https://schema.org',
          '@type': 'Service',
          name: 'Financiación de tatuajes en Madrid',
          serviceType: 'Tatuaje con pago a plazos',
          description: `Tatuajes pagados en 3 o 4 cuotas mensuales con ${FINANCING_PROVIDER} en Saints & Sinners, Ciudad Lineal (Madrid).`,
          url: `${SITE_URL}/financiar-tatuaje`,
          provider: { '@id': `${SITE_URL}/#business` },
          areaServed: { '@type': 'City', name: 'Madrid' },
          offers: {
            '@type': 'Offer',
            priceCurrency: 'EUR',
            acceptedPaymentMethod: { '@type': 'PaymentMethod', name: `${FINANCING_PROVIDER} (pago en 3 o 4 cuotas)` },
          },
        }}
      />

      {/* Hero */}
      <section aria-labelledby="financiar-h1" className="pt-28 lg:pt-36">
        <Container>
          <Breadcrumbs items={[{ name: 'Financiar tu tatuaje', path: '/financiar-tatuaje' }]} />
          <div className="grid gap-12 lg:grid-cols-12 lg:items-center lg:gap-16">
            <div className="lg:col-span-7">
              <h1
                id="financiar-h1"
                className="font-display text-5xl leading-[1.02] tracking-tight text-balance text-bone sm:text-7xl"
              >
                Financia tu tatuaje en Madrid
              </h1>
              <p data-tldr className="mt-6 max-w-2xl text-xl leading-relaxed text-bone/90">
                En Saints &amp; Sinners puedes pagar tu tatuaje en <strong className="font-medium text-gold">3 o 4 cuotas</strong> con{' '}
                {FINANCING_PROVIDER}. Pagas la primera, vienes a tatuarte y el resto lo pagas mes a mes. El único extra es un cargo de{' '}
                {FINANCING_FEE_LABEL} en la primera cuota.
              </p>
              <ul className="mt-8 flex flex-col gap-3 sm:flex-row sm:flex-wrap sm:gap-x-8">
                {HERO_POINTS.map((point) => (
                  <li key={point} className="flex items-center gap-2 text-bone">
                    <Check aria-hidden className="size-5 shrink-0 text-gold" strokeWidth={2} />
                    {point}
                  </li>
                ))}
              </ul>
              <div className="mt-10 flex flex-col gap-3 sm:flex-row">
                <WhatsAppLink placement="financiar-hero" size="lg" message={FINANCING_WHATSAPP_MESSAGE}>
                  Quiero financiar mi tatuaje
                </WhatsAppLink>
                <a
                  href="#calculadora"
                  className="inline-flex h-14 items-center justify-center gap-2 rounded-[4px] border border-bone/25 px-7 text-base font-medium text-bone transition-colors duration-200 hover:border-gold hover:text-gold focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-gold"
                >
                  Calcular mis cuotas
                </a>
              </div>
            </div>
            {HERO_PIECE && (
              <figure className="relative lg:col-span-5">
                <div className="relative aspect-[4/5] overflow-hidden rounded-[4px] bg-surface-1">
                  <Image
                    src={HERO_PIECE.src}
                    alt={HERO_PIECE.alt}
                    fill
                    priority
                    sizes="(min-width: 1024px) 40vw, 100vw"
                    className="object-cover"
                  />
                </div>
                <figcaption className="mt-3 flex justify-between gap-4 text-sm text-ash">
                  <span>{HERO_PIECE.title}</span>
                  <span>{HERO_PIECE.placement}</span>
                </figcaption>
              </figure>
            )}
          </div>
        </Container>
      </section>

      {/* Calculadora */}
      <Section id="calculadora" labelledBy="calculadora-title" className="scroll-mt-20">
        <SectionHeader
          id="calculadora-title"
          title="¿Cuánto pagarías al mes?"
          intro="Pon el precio de tu tatuaje y elige 3 o 4 cuotas. Te enseñamos qué pagas hoy y qué pagas cada mes."
        />
        <FinancingCalculator />
      </Section>

      {/* Cómo funciona */}
      <Section labelledBy="como-title" className="border-t border-line">
        <SectionHeader
          id="como-title"
          title="Cómo funciona la financiación"
          intro={`Todo se hace desde el móvil con ${FINANCING_PROVIDER}, en unos minutos.`}
        />
        <ol className="grid gap-px overflow-hidden rounded-[4px] border border-line bg-line sm:grid-cols-2 lg:grid-cols-4">
          {FINANCING_STEPS.map((step, i) => (
            <li key={step.title} className="bg-ink p-6 sm:p-8">
              <span className="font-display tabular text-5xl text-gold" aria-hidden>
                {i + 1}
              </span>
              <h3 className="mt-6 text-xl font-medium text-bone">
                <span className="sr-only">Paso {i + 1}: </span>
                {step.title}
              </h3>
              <p className="mt-2 leading-relaxed text-ash">{step.text}</p>
            </li>
          ))}
        </ol>
      </Section>

      {/* Condiciones */}
      <section aria-labelledby="condiciones-title" className="border-y border-line bg-surface-1 py-20 lg:py-28">
        <Container>
          <div className="grid gap-10 lg:grid-cols-[1fr_2fr] lg:gap-16">
            <SectionHeader
              id="condiciones-title"
              title="Lo que pagas, sin letra pequeña"
              intro="Las condiciones son las mismas para cualquier tatuaje que financies."
            />
            <dl className="divide-y divide-line border-y border-line">
              {TERMS.map((t) => (
                <div key={t.term} className="grid gap-1 py-5 sm:grid-cols-[14rem_1fr] sm:gap-8">
                  <dt className="font-medium text-bone">{t.term}</dt>
                  <dd className="leading-relaxed text-ash">{t.detail}</dd>
                </div>
              ))}
            </dl>
          </div>
        </Container>
      </section>

      {/* Piezas grandes */}
      <Section labelledBy="piezas-title">
        <SectionHeader
          id="piezas-title"
          title="Para esa pieza grande que llevas tiempo esperando"
          intro="Mangas, espaldas y proyectos a medida son lo que más se financia. Diseño incluido y presupuesto cerrado antes de empezar."
          action={
            <Link href="/tatuajes" className="inline-flex shrink-0 items-center gap-1 font-medium text-gold hover:underline">
              Ver trabajos del estudio <ArrowUpRight aria-hidden className="size-4" />
            </Link>
          }
        />
        <ul className="grid grid-cols-2 gap-3 sm:gap-4 lg:grid-cols-3">
          {BIG_PIECES.map((piece, i) => (
            <li key={piece.id} className={i === 2 ? 'hidden lg:block' : undefined}>
              <figure>
                <div className="relative aspect-[3/4] overflow-hidden rounded-[4px] bg-surface-1">
                  <Image src={piece.src} alt={piece.alt} fill sizes="(min-width: 1024px) 33vw, 50vw" className="object-cover" />
                </div>
                <figcaption className="mt-3 text-sm text-ash">
                  <span className="text-bone">{piece.title}</span> · {piece.placement}
                </figcaption>
              </figure>
            </li>
          ))}
        </ul>
        <p className="mt-10 max-w-2xl text-lg leading-relaxed text-ash">
          ¿Buscas una media manga? La{' '}
          <Link href="/landing/mangas" className="text-bone underline decoration-gold underline-offset-4 hover:text-gold">
            oferta de media manga por 850 €
          </Link>{' '}
          también se puede financiar. Consulta el resto de{' '}
          <Link href="/precios" className="text-bone underline decoration-gold underline-offset-4 hover:text-gold">
            precios de tatuajes en Madrid
          </Link>
          .
        </p>
      </Section>

      {/* FAQ */}
      <Section labelledBy="faq-title" className="border-t border-line">
        <div className="grid gap-10 lg:grid-cols-[1fr_2fr] lg:gap-16">
          <SectionHeader id="faq-title" title="Preguntas sobre la financiación" />
          <FaqList items={[...FINANCING_FAQS]} schemaId="ld-faq-financiacion" />
        </div>
      </Section>

      <div className="border-t border-line">
        <LocationSection placement="financiar-ubicacion" />
      </div>

      <CtaBand
        placement="financiar-final"
        title="Tu tatuaje hoy, pagado en cuotas"
        text="Escríbenos con tu idea y dinos que lo quieres financiar. Te damos precio cerrado y te mandamos el enlace."
        message={FINANCING_WHATSAPP_MESSAGE}
      />
    </>
  );
}

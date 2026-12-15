import { ArrowRight } from 'lucide-react';
import {
  FINANCING_EXAMPLE,
  FINANCING_FEE_LABEL,
  FINANCING_PROVIDER,
  FINANCING_WHATSAPP_MESSAGE,
} from '@/lib/financing';
import { WhatsAppLink } from './cta-link';
import FinancingLink from './financing-link';
import { Container } from './blocks';
import { buttonClasses } from './button-classes';

const WHEN = ['Hoy', 'En 1 mes', 'En 2 meses', 'En 3 meses'];

/** Banner completo: la media manga en oferta repartida en 4 cuotas, con el cargo a la vista. */
export function FinancingBanner({ placement }: { placement: string }) {
  const id = `financiacion-${placement}`;
  return (
    <section aria-labelledby={id} className="py-16 lg:py-20">
      <Container>
        <div className="grid gap-10 rounded-[4px] border border-gold/40 bg-gold/[0.06] p-6 sm:p-10 lg:grid-cols-2 lg:items-center lg:gap-16">
          <div>
            <h2 id={id} className="font-display text-4xl leading-[1.05] tracking-tight text-balance text-bone sm:text-5xl">
              Tatúate ahora y págalo en 3 o 4 cuotas
            </h2>
            <p className="mt-5 max-w-xl text-lg leading-relaxed text-bone/80">
              Con {FINANCING_PROVIDER} pagas la primera cuota, vienes a tatuarte y el resto lo pagas mes a mes. Sin señal aparte. El único
              extra es un cargo de {FINANCING_FEE_LABEL} en la primera cuota.
            </p>
            <div className="mt-8 flex flex-col gap-3 sm:flex-row">
              <FinancingLink placement={placement} href="/financiar-tatuaje#calculadora" className={buttonClasses('primary', 'lg')}>
                Calcular mis cuotas
              </FinancingLink>
              <WhatsAppLink placement={`financiacion-${placement}`} message={FINANCING_WHATSAPP_MESSAGE} variant="secondary" size="lg">
                Preguntar por WhatsApp
              </WhatsAppLink>
            </div>
          </div>

          <div>
            <p className="text-bone">
              Ejemplo: {FINANCING_EXAMPLE.item}, <span className="tabular">{FINANCING_EXAMPLE.total}</span>
            </p>
            <ol className="mt-4 grid grid-cols-2 gap-px overflow-hidden rounded-[4px] border border-line bg-line sm:grid-cols-4 lg:grid-cols-2">
              {WHEN.map((when, i) => (
                <li key={when} className="bg-ink p-4 sm:p-5">
                  <p className="text-sm text-ash">{when}</p>
                  <p className="font-display tabular mt-1 text-2xl whitespace-nowrap text-bone">{FINANCING_EXAMPLE.installment}</p>
                  {i === 0 && <p className="mt-1 text-sm text-gold">+ {FINANCING_FEE_LABEL} de cargo</p>}
                </li>
              ))}
            </ol>
          </div>
        </div>
      </Container>
    </section>
  );
}

/** Versión compacta para páginas donde la financiación es un apoyo, no el tema. */
export function FinancingNote({ placement, className }: { placement: string; className?: string }) {
  return (
    <aside aria-label="Financiación" className={className}>
      <div className="flex flex-col gap-5 rounded-[4px] border border-gold/40 bg-gold/[0.06] p-6 sm:p-8 lg:flex-row lg:items-center lg:justify-between lg:gap-12">
        <div className="max-w-2xl">
          <p className="font-display text-2xl leading-tight text-balance text-bone sm:text-3xl">También puedes pagarlo en 3 o 4 cuotas</p>
          <p className="mt-2 leading-relaxed text-bone/80">
            Con {FINANCING_PROVIDER}, sin señal aparte y tatuándote tras la primera cuota, que lleva un cargo único de {FINANCING_FEE_LABEL}.
          </p>
        </div>
        <FinancingLink placement={placement} className={buttonClasses('secondary', 'lg', 'shrink-0')}>
          Cómo financiarlo <ArrowRight aria-hidden className="size-4" />
        </FinancingLink>
      </div>
    </aside>
  );
}

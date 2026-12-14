'use client';

import { useId, useState } from 'react';
import { cn } from '@/lib/utils';
import { FINANCING_FEE_LABEL, FINANCING_INSTALLMENTS, FINANCING_PROVIDER } from '@/lib/financing';
import { WhatsAppLink } from './cta-link';

// Cifras de ejemplo neutras; solo la media manga es un precio real (lib/promos.ts).
const PRESETS: { label?: string; value: number }[] = [
  { value: 300 },
  { value: 600 },
  { label: 'Media manga en oferta', value: 850 },
  { value: 1500 },
];

const MIN = 70;
const MAX = 5000;

const eurWhole = new Intl.NumberFormat('es-ES', { style: 'currency', currency: 'EUR', maximumFractionDigits: 0 });
const eurCents = new Intl.NumberFormat('es-ES', { style: 'currency', currency: 'EUR', minimumFractionDigits: 2, maximumFractionDigits: 2 });
/** 850 € sin decimales; 212,50 € siempre con dos (nunca "212,5 €"). */
const eur = { format: (n: number) => (Number.isInteger(n) ? eurWhole : eurCents).format(n) };

/** Reparte el total en n cuotas a céntimo exacto; la última absorbe el redondeo. */
function split(total: number, n: number) {
  const cents = Math.round(total * 100);
  const base = Math.floor(cents / n);
  return Array.from({ length: n }, (_, i) => (i === n - 1 ? cents - base * (n - 1) : base) / 100);
}

const whenLabel = (i: number) => (i === 0 ? 'Hoy, al aceptar' : i === 1 ? 'En 1 mes' : `En ${i} meses`);

export default function FinancingCalculator() {
  const [raw, setRaw] = useState('850');
  const [count, setCount] = useState<(typeof FINANCING_INSTALLMENTS)[number]>(4);
  const inputId = useId();
  const hintId = useId();

  const parsed = Number.parseInt(raw.replace(/\D/g, ''), 10);
  const valid = Number.isFinite(parsed) && parsed >= MIN && parsed <= MAX;
  const total = valid ? parsed : null;
  const cuotas = total ? split(total, count) : [];

  const message = total
    ? `Hola, quiero financiar un tatuaje de unos ${eur.format(total)} en ${count} cuotas con ${FINANCING_PROVIDER}.`
    : `Hola, quiero financiar un tatuaje con ${FINANCING_PROVIDER}.`;

  return (
    <div className="grid overflow-hidden rounded-[4px] border border-line bg-line gap-px lg:grid-cols-[5fr_7fr]">
      {/* Entradas */}
      <div className="flex flex-col gap-8 bg-surface-1 p-6 sm:p-8">
        <div>
          <label htmlFor={inputId} className="block text-sm font-medium text-bone">
            Precio del tatuaje
          </label>
          <div className="mt-3 flex items-center rounded-[4px] border border-bone/25 bg-ink focus-within:border-gold">
            <input
              id={inputId}
              inputMode="numeric"
              autoComplete="off"
              value={raw}
              onChange={(e) => setRaw(e.target.value.replace(/[^\d]/g, '').slice(0, 5))}
              aria-describedby={hintId}
              aria-invalid={!valid}
              className="font-display tabular h-16 w-full min-w-0 bg-transparent px-4 text-4xl text-bone outline-none"
            />
            <span aria-hidden className="pr-4 text-2xl text-ash">
              €
            </span>
          </div>
          <p id={hintId} className={cn('mt-2 text-sm', valid ? 'text-ash' : 'text-gold-strong')}>
            {valid
              ? 'Pon el presupuesto que te hayamos dado o una cifra aproximada.'
              : `Escribe un importe entre ${eur.format(MIN)} y ${eur.format(MAX)}.`}
          </p>
          <ul className="mt-4 flex flex-wrap gap-2" aria-label="Importes de ejemplo">
            {PRESETS.map((p) => {
              const active = total === p.value;
              return (
                <li key={p.value}>
                  <button
                    type="button"
                    onClick={() => setRaw(String(p.value))}
                    aria-pressed={active}
                    className={cn(
                      'min-h-11 rounded-[4px] border px-3 text-sm transition-colors duration-150 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-gold',
                      active ? 'border-gold bg-gold/10 text-bone' : 'border-line text-ash hover:border-bone/40 hover:text-bone'
                    )}
                  >
                    <span className="tabular">{eur.format(p.value)}</span>
                    {p.label && <span className="text-bone/70"> · {p.label}</span>}
                  </button>
                </li>
              );
            })}
          </ul>
        </div>

        <fieldset>
          <legend className="text-sm font-medium text-bone">Número de cuotas</legend>
          <div className="mt-3 grid grid-cols-2 gap-2">
            {FINANCING_INSTALLMENTS.map((n) => (
              <label
                key={n}
                className={cn(
                  'flex h-14 cursor-pointer items-center justify-center rounded-[4px] border text-base transition-colors duration-150 has-[:focus-visible]:outline-2 has-[:focus-visible]:outline-offset-2 has-[:focus-visible]:outline-gold',
                  count === n ? 'border-gold bg-gold text-ink font-medium' : 'border-bone/25 text-bone hover:border-gold'
                )}
              >
                <input type="radio" name="cuotas" value={n} checked={count === n} onChange={() => setCount(n)} className="sr-only" />
                {n} cuotas
              </label>
            ))}
          </div>
        </fieldset>
      </div>

      {/* Resultado */}
      <div className="flex flex-col bg-ink p-6 sm:p-8" aria-live="polite">
        {total ? (
          <>
            <p className="text-ash">
              Pagas <span className="text-bone">{eur.format(total)}</span> en {count} meses
            </p>
            <p className="font-display tabular mt-2 text-6xl leading-none text-bone sm:text-7xl">
              {eur.format(cuotas[1])}
              <span className="ml-2 font-sans text-lg text-ash">/ mes</span>
            </p>

            <ol className="mt-8 divide-y divide-line border-y border-line">
              {cuotas.map((amount, i) => (
                <li key={i} className="flex items-baseline justify-between gap-4 py-4">
                  <div>
                    <p className="text-bone">{whenLabel(i)}</p>
                    {i === 0 && <p className="mt-0.5 text-sm text-ash">Después de esta cuota ya puedes tatuarte</p>}
                  </div>
                  <p className="tabular shrink-0 text-right text-lg text-bone">
                    {eur.format(amount)}
                    {i === 0 && <span className="block text-sm text-gold">+ {FINANCING_FEE_LABEL} de cargo</span>}
                  </p>
                </li>
              ))}
            </ol>

            <p className="mt-6 text-sm leading-relaxed text-ash">
              Cálculo orientativo. {FINANCING_PROVIDER} te muestra la fecha y el importe exacto de cada cuota antes de aceptar.
            </p>
            <div className="mt-6 lg:mt-auto lg:pt-8">
              <WhatsAppLink placement="financiar-calculadora" message={message} size="lg" className="w-full sm:w-auto">
                Quiero financiarlo así
              </WhatsAppLink>
            </div>
          </>
        ) : (
          <div className="flex flex-1 flex-col justify-center gap-3 py-10">
            <p className="font-display text-3xl text-bone">Pon un importe para ver tus cuotas</p>
            <p className="text-ash">Los tatuajes empiezan en {eur.format(MIN)}. Si aún no tienes presupuesto, pídelo por WhatsApp.</p>
          </div>
        )}
      </div>
    </div>
  );
}

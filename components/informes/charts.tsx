'use client';

import { useEffect, useRef, useState, type CSSProperties, type ReactNode } from 'react';

// useGrouping 'always': en es-ES Intl no agrupa números de 4 cifras (1602 → 1.602)
const nf = new Intl.NumberFormat('es-ES', { useGrouping: 'always' } as unknown as Intl.NumberFormatOptions);
export const fmt = (n: number) => nf.format(n);
export const fmt1 = (n: number) =>
  n.toLocaleString('es-ES', { minimumFractionDigits: 1, maximumFractionDigits: 1 });

export function cambio(ahora: number, antes: number) {
  if (!antes) return null;
  return Math.round(((ahora - antes) / antes) * 100);
}

export function Delta({ ahora, antes }: { ahora: number; antes: number }) {
  const pct = cambio(ahora, antes);
  if (pct === null) return <span className="text-[var(--muted)]">nuevo</span>;
  // A partir de ×5 el porcentaje deja de leerse bien
  if (ahora >= antes * 5) return <span className="text-[var(--up)]">▲ ×{fmt(Math.round(ahora / antes))}</span>;
  return (
    <span className={pct > 0 ? 'text-[var(--up)]' : pct < 0 ? 'text-[var(--down)]' : 'text-[var(--muted)]'}>
      {pct > 0 ? '▲ +' : pct < 0 ? '▼ ' : '= '}
      {fmt(pct)} %
    </span>
  );
}

/** Marca la figura como visible una sola vez; el CSS hace crecer las barras. */
function Figure({ children }: { children: ReactNode }) {
  const ref = useRef<HTMLElement>(null);
  const [visible, setVisible] = useState<boolean | null>(null);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    // Lo que ya está en pantalla al cargar no se anima
    if (el.getBoundingClientRect().top < window.innerHeight) return;
    setVisible(false);
    const io = new IntersectionObserver(
      ([entry]) => {
        if (!entry.isIntersecting) return;
        setVisible(true);
        io.disconnect();
      },
      { rootMargin: '0px 0px -15% 0px' }
    );
    io.observe(el);
    return () => io.disconnect();
  }, []);

  return (
    <figure ref={ref} className="informe-figure" data-visible={visible === null ? undefined : visible}>
      {children}
    </figure>
  );
}

const barStyle = (pct: number, i: number) => ({ width: `${pct}%`, '--i': i }) as CSSProperties;

type CompareRow = { label: string; ahora: number; antes: number };

/** Barras agrupadas: periodo anterior (gris) frente al actual (dorado). */
export function CompareBars({ rows, caption }: { rows: CompareRow[]; caption: string }) {
  const max = Math.max(...rows.flatMap((r) => [r.ahora, r.antes]));
  const w = (v: number) => Math.max(0.6, (v / max) * 100) * 0.76;

  return (
    <Figure>
      <figcaption className="flex flex-wrap items-baseline justify-between gap-x-6 gap-y-2">
        <span className="text-[15px] font-semibold text-[var(--ink)]">{caption}</span>
        <span className="flex items-center gap-4 text-[13px] text-[var(--muted)]">
          <span className="flex items-center gap-1.5">
            <i className="inline-block h-2 w-4 rounded-full bg-[var(--prev)]" aria-hidden /> 19 jul–30 sep
          </span>
          <span className="flex items-center gap-1.5">
            <i className="inline-block h-2 w-4 rounded-full bg-[var(--gold)]" aria-hidden /> 1 oct–13 dic
          </span>
        </span>
      </figcaption>
      <ul className="mt-5 space-y-3.5">
        {rows.map((r, i) => (
          <li
            key={r.label}
            className="grid grid-cols-[minmax(0,10rem)_minmax(0,1fr)_5rem] items-center gap-x-4 max-sm:grid-cols-[minmax(0,1fr)_auto] max-sm:gap-y-1.5"
          >
            <span className="text-[14px] text-[var(--ink-2)]">{r.label}</span>
            <span className="flex flex-col gap-[3px] max-sm:order-3 max-sm:col-span-2">
              <span className="flex items-center gap-2">
                <span className="informe-bar h-[7px] rounded-r-full bg-[var(--prev)]" style={barStyle(w(r.antes), i)} />
                <span className="text-[12px] tabular-nums text-[var(--muted)]">{fmt(r.antes)}</span>
              </span>
              <span className="flex items-center gap-2">
                <span className="informe-bar h-[11px] rounded-r-full bg-[var(--gold)]" style={barStyle(w(r.ahora), i)} />
                <span className="text-[13px] font-semibold tabular-nums text-[var(--ink)]">{fmt(r.ahora)}</span>
              </span>
            </span>
            <span className="whitespace-nowrap text-right text-[13px] tabular-nums">
              <Delta ahora={r.ahora} antes={r.antes} />
            </span>
          </li>
        ))}
      </ul>
    </Figure>
  );
}

/** Ranking de una sola serie, con una fila destacada. */
export function RankBars({
  rows,
  caption,
  highlight = [],
}: {
  rows: { label: string; value: number }[];
  caption: string;
  highlight?: string[];
}) {
  const max = Math.max(...rows.map((r) => r.value));
  return (
    <Figure>
      <figcaption className="text-[15px] font-semibold text-[var(--ink)]">{caption}</figcaption>
      <ul className="mt-5 space-y-3">
        {rows.map((r, i) => {
          const hot = highlight.includes(r.label);
          return (
            <li
              key={r.label}
              className="grid grid-cols-[minmax(0,10rem)_minmax(0,1fr)] items-center gap-x-4 max-sm:grid-cols-1 max-sm:gap-y-1.5"
            >
              <span className={`text-[14px] ${hot ? 'font-semibold text-[var(--ink)]' : 'text-[var(--ink-2)]'}`}>
                {r.label}
              </span>
              <span className="flex items-center gap-2">
                <span
                  className={`informe-bar h-[11px] rounded-r-full ${hot ? 'bg-[var(--gold)]' : 'bg-[var(--gold-dim)]'}`}
                  style={barStyle(Math.max(0.8, (r.value / max) * 100) * 0.85, i)}
                />
                <span className="text-[13px] font-semibold tabular-nums text-[var(--ink)]">{fmt(r.value)}</span>
              </span>
            </li>
          );
        })}
      </ul>
    </Figure>
  );
}

/** Apariciones por semana, con la semana de la web nueva marcada. */
export function WeekChart({ weeks, marker }: { weeks: [string, number, number][]; marker: string }) {
  const [hover, setHover] = useState(weeks.length - 1);
  const max = Math.max(...weeks.map((w) => w[1]));
  const markerIdx = weeks.findIndex((w) => w[0] === marker);
  const [label, apariciones, clicsSemana] = weeks[hover];

  return (
    <Figure>
      <figcaption className="flex flex-wrap items-baseline justify-between gap-x-6 gap-y-1">
        <span className="text-[15px] font-semibold text-[var(--ink)]">Apariciones en Google por semana</span>
        <span className="text-[13px] tabular-nums text-[var(--muted)]" aria-live="polite">
          Semana del {label}: <span className="font-semibold text-[var(--ink)]">{fmt(apariciones)}</span> apariciones,{' '}
          {clicsSemana} clics
        </span>
      </figcaption>
      <div className="relative mt-10">
        <div
          className="flex h-56 items-end gap-[3px] border-b border-[var(--line-strong)] sm:gap-1.5"
          onMouseLeave={() => setHover(weeks.length - 1)}
        >
          {weeks.map((w, i) => (
            <button
              key={w[0]}
              type="button"
              onMouseEnter={() => setHover(i)}
              onFocus={() => setHover(i)}
              onClick={() => setHover(i)}
              aria-label={`Semana del ${w[0]}: ${fmt(w[1])} apariciones y ${w[2]} clics`}
              className="relative flex h-full min-w-0 flex-1 cursor-default items-end"
            >
              {i === markerIdx && (
                <span
                  aria-hidden
                  className="absolute -top-6 bottom-0 left-1/2 border-l border-dashed border-[var(--line-strong)]"
                >
                  <span className="absolute -top-1 right-2 whitespace-nowrap text-[12px] text-[var(--gold-text)]">
                    Web nueva
                  </span>
                </span>
              )}
              <span
                className={`relative block w-full rounded-t-[3px] transition-colors duration-150 ${
                  i >= markerIdx
                    ? hover === i
                      ? 'bg-[var(--gold-text)]'
                      : 'bg-[var(--gold)]'
                    : hover === i
                      ? 'bg-[var(--muted)]'
                      : 'bg-[var(--prev)]'
                }`}
                style={{ height: `${(w[1] / max) * 100}%` }}
              />
            </button>
          ))}
        </div>
        <div className="mt-2 flex justify-between text-[12px] tabular-nums text-[var(--muted)]" aria-hidden>
          <span>{weeks[0][0]}</span>
          <span>{weeks[weeks.length - 1][0]}</span>
        </div>
      </div>
    </Figure>
  );
}

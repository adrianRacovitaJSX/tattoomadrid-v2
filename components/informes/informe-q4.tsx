'use client';

import { useEffect, useRef, useState, type ReactNode } from 'react';
import dynamic from 'next/dynamic';
import Image from 'next/image';
import { animate, motion, useInView, useReducedMotion, useScroll, useTransform, type MotionValue } from 'framer-motion';
import { CompareBars, Delta, RankBars, WeekChart, fmt, fmt1 } from './charts';
import {
  clics,
  contactos,
  embudo,
  ia,
  landings,
  objetivos,
  oportunidades,
  periodo,
  plan,
  visibilidad,
  visitas,
} from '@/lib/informes/seo-q4-2026';

const FunnelScene = dynamic(() => import('./funnel-scene'), { ssr: false });
const STAGES = embudo.map((e) => e.valor);

const NAV = [
  ...embudo.map((e, i) => ({ id: `etapa-${i + 1}`, label: e.etapa })),
  { id: 'objetivos', label: 'Objetivos' },
  { id: 'plan', label: 'Plan ene–mar' },
];

const ESTADO = {
  camino: { texto: 'En camino', clase: 'text-[var(--gold-text)]' },
  no: { texto: 'No cumplido', clase: 'text-[var(--down)]' },
  cumplido: { texto: 'Cumplido', clase: 'text-[var(--up)]' },
} as const;

function useIsDesktop() {
  const [desk, setDesk] = useState<boolean | null>(null);
  useEffect(() => {
    const mq = window.matchMedia('(min-width: 1024px)');
    const on = () => setDesk(mq.matches);
    on();
    mq.addEventListener('change', on);
    return () => mq.removeEventListener('change', on);
  }, []);
  return desk;
}

function Logos({ compact = false }: { compact?: boolean }) {
  return (
    <div className={`inline-flex items-center ${compact ? 'gap-4' : 'gap-5'}`}>
      <Image
        src="/images/logo-gamboa.png"
        alt="Saints & Sinners Tattoo"
        width={600}
        height={300}
        className={`w-auto ${compact ? 'h-14' : 'h-20'}`}
        priority={!compact}
      />
      <span className="text-[14px] text-[var(--muted)]" aria-hidden>
        ×
      </span>
      <Image
        src="/informes/rco.png"
        alt="RCO Labs"
        width={480}
        height={188}
        className={`w-auto brightness-0 invert ${compact ? 'h-4' : 'h-6'}`}
      />
    </div>
  );
}

/** Cifra que sube al entrar en pantalla. El HTML inicial ya lleva el valor final. */
function CountUp({ to, className }: { to: number; className?: string }) {
  const ref = useRef<HTMLSpanElement>(null);
  const inView = useInView(ref, { once: true });
  const reduced = useReducedMotion();

  useEffect(() => {
    const el = ref.current;
    if (!el || !inView || reduced) return;
    const controls = animate(0, to, {
      duration: 1.4,
      ease: [0.16, 1, 0.3, 1],
      onUpdate: (v) => {
        el.textContent = fmt(Math.round(v));
      },
    });
    return () => {
      controls.stop();
      el.textContent = fmt(to);
    };
  }, [inView, reduced, to]);

  return (
    <span ref={ref} className={className}>
      {fmt(to)}
    </span>
  );
}

function Word({ progress, range, children }: { progress: MotionValue<number>; range: [number, number]; children: string }) {
  const opacity = useTransform(progress, range, [0.16, 1]);
  return <motion.span style={{ opacity }}>{children} </motion.span>;
}

/** Titular que se enciende palabra a palabra con el scroll. */
function Statement({ children }: { children: string }) {
  const ref = useRef<HTMLHeadingElement>(null);
  const reduced = useReducedMotion();
  // El servidor no conoce la preferencia de movimiento: texto plano hasta montar
  const [mounted, setMounted] = useState(false);
  useEffect(() => setMounted(true), []);
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start 92%', 'end 62%'] });
  const words = children.split(' ');
  return (
    <h2
      ref={ref}
      className="mt-10 max-w-[34rem] font-display text-[clamp(1.6rem,2.8vw,2.3rem)] leading-[1.22] tracking-[-0.01em] text-[var(--ink)]"
    >
      {reduced || !mounted
        ? children
        : words.map((w, i) => (
            <Word key={i} progress={scrollYProgress} range={[i / words.length, (i + 1) / words.length]}>
              {w}
            </Word>
          ))}
    </h2>
  );
}

function FunnelPanel({ active, labelRoom, className }: { active: number; labelRoom?: number; className?: string }) {
  const labelRefs = useRef<(HTMLElement | null)[]>([]);
  return (
    <div className={className} aria-hidden>
      <FunnelScene stages={STAGES} active={active} labels={labelRefs} labelRoom={labelRoom} className="absolute inset-0" />
      <ol className="pointer-events-none absolute inset-0">
        {embudo.map((e, i) => (
          <li
            key={e.id}
            ref={(el) => {
              labelRefs.current[i] = el;
            }}
            className="absolute left-0 top-0 will-change-transform"
          >
            <span
              className={`flex items-center gap-3 pl-2 transition-opacity duration-500 ${
                i === active || active < 0 || active >= embudo.length ? 'opacity-100' : 'opacity-40'
              }`}
            >
              <i className={`h-px w-6 max-sm:w-3 ${i === active ? 'bg-[var(--gold-text)]' : 'bg-[var(--line-strong)]'}`} />
              <span>
                <span className="block text-[20px] font-semibold leading-tight tracking-[-0.02em] tabular-nums text-[var(--ink)] max-sm:text-[16px]">
                  {fmt(e.valor)}
                </span>
                <span className="block whitespace-nowrap text-[12.5px] text-[var(--muted)] max-sm:text-[11.5px]">{e.unidad}</span>
              </span>
            </span>
          </li>
        ))}
      </ol>
    </div>
  );
}

function Chapter({ id, index, children }: { id: string; index: number; children: ReactNode }) {
  return (
    <section id={id} data-stage={index} className="informe-chapter scroll-mt-14 border-t border-[var(--line)] py-24 lg:py-32">
      {children}
    </section>
  );
}

function StageHead({ i, statement }: { i: number; statement: string }) {
  const e = embudo[i];
  return (
    <header>
      <p className="text-[14px] font-medium text-[var(--gold-text)]">
        Etapa {i + 1} de 4 · {e.etapa}
      </p>
      <p className="mt-4 flex flex-wrap items-baseline gap-x-4 gap-y-1">
        <CountUp
          to={e.valor}
          className="text-[clamp(3.5rem,9vw,6rem)] font-semibold leading-none tracking-[-0.04em] tabular-nums text-[var(--ink)]"
        />
        <span className="text-[18px] text-[var(--ink-2)]">{e.unidad}</span>
      </p>
      {e.antes !== null && (
        <p className="mt-3 text-[15px] tabular-nums text-[var(--muted)]">
          Antes {fmt(e.antes)} · <Delta ahora={e.valor} antes={e.antes} />
        </p>
      )}
      <Statement>{statement}</Statement>
    </header>
  );
}

function Prose({ children }: { children: ReactNode }) {
  return <div className="mt-8 max-w-[62ch] space-y-4 text-[17px] leading-[1.65] text-[var(--ink-2)]">{children}</div>;
}

function Sub({ children }: { children: ReactNode }) {
  return (
    <h3 className="mt-20 max-w-[30ch] font-display text-[clamp(1.45rem,2.3vw,1.85rem)] leading-[1.25] tracking-[-0.01em]">
      {children}
    </h3>
  );
}

const B = ({ children }: { children: ReactNode }) => <strong className="font-semibold text-[var(--ink)]">{children}</strong>;

const TH = 'py-2.5 pr-4 font-medium last:pr-0';
const TD = 'py-3 pr-4 last:pr-0';

export default function InformeQ4() {
  const root = useRef<HTMLDivElement>(null);
  const navRef = useRef<HTMLOListElement>(null);
  const [active, setActive] = useState(-1);
  const desktop = useIsDesktop();

  // Capítulo activo: el que cruza la línea al 55 % de la pantalla
  useEffect(() => {
    const sections = Array.from(root.current?.querySelectorAll<HTMLElement>('[data-stage]') ?? []);
    const io = new IntersectionObserver(
      (entries) => {
        for (const e of entries) if (e.isIntersecting) setActive(Number((e.target as HTMLElement).dataset.stage));
      },
      { rootMargin: '-55% 0px -45% 0px' }
    );
    sections.forEach((s) => io.observe(s));
    return () => io.disconnect();
  }, []);

  // En móvil la barra de etapas no cabe: centra la activa
  useEffect(() => {
    const nav = navRef.current;
    const chip = nav?.querySelector<HTMLElement>('[aria-current="step"]');
    if (!nav || !chip || nav.scrollWidth <= nav.clientWidth) return;
    nav.scrollTo({ left: chip.offsetLeft - nav.clientWidth / 2 + chip.offsetWidth / 2 });
  }, [active]);

  return (
    <div
      ref={root}
      className="informe-root min-h-[100svh] overflow-x-clip bg-[var(--bg)] text-[var(--ink)] antialiased selection:bg-[var(--gold)] selection:text-[var(--bg)]"
    >
      <nav
        aria-label="Etapas del informe"
        className="sticky top-0 z-30 border-b border-[var(--line)] bg-[color-mix(in_oklab,var(--bg)_85%,transparent)] backdrop-blur-md"
      >
        <div className="mx-auto flex h-14 max-w-[1320px] items-center gap-6 px-4 sm:px-8">
          <a href="#inicio" className="shrink-0 text-[14px] font-semibold text-[var(--ink)]">
            Informe SEO <span className="font-normal text-[var(--muted)] max-sm:hidden">· {periodo.corto}</span>
          </a>
          <ol ref={navRef} className="relative ml-auto flex min-w-0 gap-1 overflow-x-auto px-1 py-1 [scrollbar-width:none]">
            {NAV.map((n, i) => (
              <li key={n.id}>
                <a
                  href={`#${n.id}`}
                  aria-current={i === active ? 'step' : undefined}
                  className={`block whitespace-nowrap rounded-full px-3 py-1.5 text-[13px] transition-colors duration-200 ${
                    i === active
                      ? 'bg-[var(--gold)] font-medium text-[var(--bg)]'
                      : 'text-[var(--muted)] hover:bg-[var(--surface-2)] hover:text-[var(--ink)]'
                  }`}
                >
                  {n.label}
                </a>
              </li>
            ))}
          </ol>
        </div>
      </nav>

      <div className="mx-auto grid max-w-[1320px] grid-cols-[minmax(0,1fr)] px-4 sm:px-8 lg:grid-cols-[minmax(0,1fr)_minmax(0,0.92fr)] lg:gap-12">
        <main>
          {/* ── Portada ─────────────────────────────────────── */}
          <section id="inicio" data-stage={-1} className="flex min-h-[calc(100svh-3.5rem)] scroll-mt-14 flex-col justify-center py-10">
            <Logos />
            <h1 className="mt-8 max-w-[11ch] font-display text-[clamp(3rem,6.6vw,5.6rem)] leading-[0.98] tracking-[-0.025em] text-balance">
              De Google al WhatsApp
            </h1>
            <p className="mt-6 max-w-[48ch] text-[18px] leading-[1.55] text-[var(--ink-2)]">
              Informe SEO del último trimestre de 2026 para Saints & Sinners: cuánta gente nos encuentra en Google, cuánta entra en
              la web y cuánta acaba escribiendo. Datos del {periodo.ahora}, {periodo.comparado}.
            </p>

            {desktop === false && <FunnelPanel active={active} labelRoom={2.4} className="relative -mx-4 mt-8 h-[min(70svh,34rem)]" />}

            <ol className="mt-10 max-w-[34rem] divide-y divide-[var(--line)] border-y border-[var(--line)]">
              {embudo.map((e, i) => (
                <li key={e.id}>
                  <a
                    href={`#etapa-${i + 1}`}
                    className="group grid grid-cols-[minmax(0,1fr)_auto] items-baseline gap-4 py-3 transition-colors hover:text-[var(--gold-text)]"
                    style={{ paddingLeft: `${i * 1.1}rem` }}
                  >
                    <span className="text-[15px] text-[var(--ink-2)] group-hover:text-[var(--ink)]">
                      <span className="font-semibold text-[var(--ink)]">{e.etapa}</span> · {e.unidad}
                    </span>
                    <span className="text-[26px] font-semibold tracking-[-0.02em] tabular-nums">{fmt(e.valor)}</span>
                  </a>
                </li>
              ))}
            </ol>
            <p className="mt-4 max-w-[54ch] text-[13px] leading-[1.5] text-[var(--muted)]">
              El embudo cuenta solo lo que llega desde buscadores. Sumando todos los canales, la web generó {contactos.whatsapp} clics en
              WhatsApp desde el 28 de octubre.
            </p>
          </section>

          {/* ── 1. Nos ven ───────────────────────────────────── */}
          <Chapter id="etapa-1" index={0}>
            <StageHead
              i={0}
              statement="Aparecemos un 64 % más en Google. Desde que salió la web nueva, las apariciones semanales se han multiplicado por tres."
            />
            <Prose>
              <p>
                La web nueva se publicó el 28 de octubre. Aquella semana salimos {fmt(1820)} veces en Google; la última completa, {fmt(6089)}.
                En el trimestre aparecimos en {fmt(visibilidad.consultas.ahora)} búsquedas distintas, {fmt(visibilidad.consultasNuevas)} de ellas
                nuevas.
              </p>
            </Prose>
            <div className="mt-14 space-y-16">
              <WeekChart weeks={visibilidad.semanas} marker={visibilidad.semanaRediseno} />
              <CompareBars
                caption="Apariciones por tema de búsqueda"
                rows={visibilidad.temas.map((t) => ({ label: t.tema, ahora: t.ahora, antes: t.antes }))}
              />
            </div>
            <Prose>
              <p>
                <B>Un solo artículo explica la mayor parte de la subida.</B> «Qué crema usar para tatuajes» pasa de{' '}
                {fmt(clics.articuloCrema.aparicionesAntes)} a {fmt(clics.articuloCrema.apariciones)} apariciones. Las landings nuevas
                suman otras {fmt(landings.apariciones)}, y la portada baja.
              </p>
            </Prose>

            <Sub>La posición media empeora del {fmt1(visibilidad.posicionMedia.antes).replace(',0', '')} al {fmt1(visibilidad.posicionMedia.ahora)}, y tiene explicación.</Sub>
            <Prose>
              <p>
                Ahora competimos en búsquedas mucho más disputadas, como «tatuajes madrid» o «estudio de tatuajes en madrid», y entramos desde la
                tercera o cuarta página. En la primera página seguimos casi igual: {316 + 331} búsquedas, frente a {361 + 294}. Dentro de ella hay
                menos en el top 3.
              </p>
            </Prose>
            <div className="mt-12">
              <CompareBars
                caption="Búsquedas según la posición en la que salimos"
                rows={visibilidad.franjas.map((f) => ({ label: f.franja, ahora: f.ahora, antes: f.antes }))}
              />
            </div>
            <Prose>
              <p>
                También despegan las fotos: en Google Imágenes pasamos de {visibilidad.imagenes.antes} a {fmt(visibilidad.imagenes.ahora)}{' '}
                apariciones, aunque de momento solo han dado {visibilidad.imagenes.clics} clics.
              </p>
            </Prose>
          </Chapter>

          {/* ── 2. Nos eligen ────────────────────────────────── */}
          <Chapter id="etapa-2" index={1}>
            <StageHead i={1} statement="Los clics suben un 42 %, y noviembre es el mejor mes de la web hasta ahora, con 100." />
            <Prose>
              <p>
                El récord anterior era de {clics.mejorMesPrevio.mes}, con {clics.mejorMesPrevio.clics}. Diciembre va todavía más rápido:{' '}
                {clics.meses[2].clics} clics en {clics.meses[2].dias} días, casi cinco al día. En octubre eran dos.
              </p>
            </Prose>
            <div className="mt-14 space-y-16">
              <CompareBars
                caption="De dónde salen los clics"
                rows={[
                  { label: 'Portada', ahora: clics.portada.ahora, antes: clics.portada.antes },
                  { label: 'Artículo de la crema', ahora: clics.articuloCrema.ahora, antes: clics.articuloCrema.antes },
                  { label: 'Landings nuevas', ahora: landings.clics, antes: 0 },
                ]}
              />
              <CompareBars
                caption="Clics por dispositivo"
                rows={clics.dispositivos.map((d) => ({ label: d.dispositivo, ahora: d.ahora, antes: d.antes }))}
              />
            </div>

            <Sub>Las landings de tatuajes ya traen {landings.clics} clics, y acaban de empezar.</Sub>
            <Prose>
              <p>
                Son {landings.paginas.length} páginas nuevas: dos ofertas publicadas el 21 de septiembre y diez que llegaron con el rediseño. Suman{' '}
                {fmt(landings.apariciones)} apariciones. <B>Black and grey ya sale en la primera página</B>, la de Gamboa en el puesto{' '}
                {fmt1(3.5)} y japonés está a las puertas.
              </p>
            </Prose>
            <figure className="mt-12">
              <figcaption className="text-[15px] font-semibold">Landings nuevas en Google</figcaption>
              <div className="mt-5 overflow-x-auto">
                <table className="w-full min-w-[30rem] border-collapse text-left text-[14px]">
                  <thead>
                    <tr className="border-b border-[var(--line)] text-[12.5px] text-[var(--muted)]">
                      <th className={TH}>Página</th>
                      <th className={`${TH} text-right`}>Clics</th>
                      <th className={`${TH} text-right`}>Apariciones</th>
                      <th className={`${TH} text-right`}>Posición</th>
                    </tr>
                  </thead>
                  <tbody className="tabular-nums">
                    {landings.paginas.map((p) => (
                      <tr key={p.ruta} className="border-b border-[var(--line)] transition-colors hover:bg-[var(--surface)]">
                        <td className={TD}>
                          {p.nombre}
                          <span className="block text-[12px] text-[var(--muted)]">{p.ruta}</span>
                        </td>
                        <td className={`${TD} text-right font-semibold`}>{p.clics}</td>
                        <td className={`${TD} text-right text-[var(--ink-2)]`}>{fmt(p.apariciones)}</td>
                        <td className={`${TD} text-right ${p.posicion <= 10 ? 'font-semibold text-[var(--gold-text)]' : 'text-[var(--ink-2)]'}`}>
                          {fmt1(p.posicion)}
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </figure>
            <Prose>
              <p>
                <B>Lo que baja:</B> la portada pierde {clics.portada.antes - clics.portada.ahora} clics, y las búsquedas con nuestro nombre dan{' '}
                {clics.marcaVisible.ahora} clics visibles frente a {clics.marcaVisible.antes}, aunque seguimos saliendo los primeros. Google no
                muestra todas las búsquedas, así que esta cifra es orientativa.
              </p>
            </Prose>
          </Chapter>

          {/* ── 3. Recorren la web ───────────────────────────── */}
          <Chapter id="etapa-3" index={2}>
            <StageHead i={2} statement="La web recibe un 82 % más de visitas contando todos los canales, y todos los principales crecen." />
            <Prose>
              <p>
                Analytics registró {fmt(visitas.sesiones.ahora)} visitas, frente a {fmt(visitas.sesiones.antes)}, y más del doble de usuarios nuevos:{' '}
                {visitas.usuariosNuevos.ahora} frente a {visitas.usuariosNuevos.antes}. Solo cuenta a quien acepta las cookies, por eso ve menos
                visitas que clics da Google.
              </p>
            </Prose>
            <div className="mt-14">
              <CompareBars
                caption="Visitas por canal de entrada"
                rows={visitas.canales.map((c) => ({ label: c.canal, ahora: c.ahora, antes: c.antes }))}
              />
            </div>

            <Sub>La inteligencia artificial ya nos recomienda.</Sub>
            <div className="mt-8 grid max-w-[40rem] grid-cols-2 gap-px overflow-hidden rounded-2xl border border-[var(--line)] bg-[var(--line)]">
              <div className="bg-[var(--surface)] p-5 sm:p-8">
                <span className="block text-[clamp(2rem,6vw,2.75rem)] font-semibold leading-none tracking-[-0.03em] tabular-nums">
                  {fmt(ia.apariciones.ahora)}
                </span>
                <span className="mt-2 block text-[15px] text-[var(--ink-2)]">apariciones en las respuestas de IA de Google</span>
                <span className="mt-1 block text-[13px] text-[var(--muted)]">antes {ia.apariciones.antes}</span>
              </div>
              <div className="bg-[var(--surface)] p-5 sm:p-8">
                <span className="block text-[clamp(2rem,6vw,2.75rem)] font-semibold leading-none tracking-[-0.03em] tabular-nums">
                  {ia.clics.ahora}
                </span>
                <span className="mt-2 block text-[15px] text-[var(--ink-2)]">clics desde esas respuestas</span>
                <span className="mt-1 block text-[13px] text-[var(--muted)]">antes {ia.clics.antes}</span>
              </div>
            </div>
            <Prose>
              <p>
                Dos de cada tres de esas apariciones son del artículo de la crema. Aparte, los asistentes de IA trajeron{' '}
                {ia.visitasAsistentes.ahora} visitas, frente a {ia.visitasAsistentes.antes}. Son pocas, pero muy decididas: dejaron{' '}
                {contactos.iaTotal} clics en WhatsApp.
              </p>
            </Prose>
          </Chapter>

          {/* ── 4. Nos escriben ──────────────────────────────── */}
          <Chapter id="etapa-4" index={3}>
            <StageHead i={3} statement="42 leads orgánicos: más del doble de los 18 que nos marcamos como objetivo." />
            <Prose>
              <p>
                Son formularios enviados desde la web entre el 1 de octubre y el 13 de diciembre. Los ha contado a mano RCO Labs, porque el panel no guarda leads desde el 27 de octubre. Aparte, quien llega
                desde buscadores pulsó {contactos.whatsappBuscadores} veces el botón de WhatsApp.
              </p>
              <p>
                <B>
                  Con todos los canales, {contactos.personas} personas han pulsado ese botón
                </B>
                . Son {contactos.whatsapp} clics, más {contactos.llamadas} en el de llamar. Los medimos desde el 28 de octubre, así que todavía no
                hay trimestre con el que compararlos. Un clic abre la conversación; no siempre acaba en cita.
              </p>
              <p>
                <B>
                  {contactos.pico.whatsapp} de esos clics se concentran entre el {contactos.pico.fechas}
                </B>
                , casi todos de visitas directas y sin un origen claro. Los apartamos para ver cómo funciona la web en un día normal.
              </p>
            </Prose>
            <div className="mt-14">
              <RankBars
                caption={`Clics en WhatsApp por canal, sin ese pico (${contactos.sinPico.total})`}
                highlight={['Asistentes de IA', 'Buscadores']}
                rows={contactos.sinPico.canales.map((c) => ({ label: c.canal, value: c.clics }))}
              />
            </div>
            <Prose>
              <p>
                Buscadores e IA juntos suman {10 + 11} de los {contactos.sinPico.total}: <B>casi cuatro de cada diez</B>. Y quien entra mira el trabajo:
                el portfolio se abrió {contactos.portfolioAbierto} veces.
              </p>
            </Prose>
          </Chapter>

          {/* ── Objetivos ────────────────────────────────────── */}
          <Chapter id="objetivos" index={4}>
            <p className="text-[14px] font-medium text-[var(--gold-text)]">Lo que prometimos en octubre</p>
            <h2 className="mt-4 max-w-[18ch] font-display text-[clamp(2.2rem,4.4vw,3.5rem)] leading-[1.05] tracking-[-0.02em]">
              Objetivos del trimestre, uno a uno
            </h2>
            <ul className="mt-12 divide-y divide-[var(--line)] border-y border-[var(--line)]">
              {objetivos.map((o) => (
                <li key={o.objetivo} className="grid grid-cols-[minmax(0,1fr)_auto] gap-x-6 gap-y-1 py-6">
                  <h3 className="text-[18px] font-semibold tracking-[-0.01em]">{o.objetivo}</h3>
                  <span className="whitespace-nowrap text-right text-[20px] font-semibold tracking-[-0.02em] tabular-nums">{o.hoy}</span>
                  <span className="text-[14px] text-[var(--muted)]">Objetivo: {o.meta.toLowerCase()}</span>
                  <span className={`whitespace-nowrap text-right text-[14px] font-medium ${ESTADO[o.estado].clase}`}>{ESTADO[o.estado].texto}</span>
                  <p className="col-span-2 mt-1 max-w-[62ch] text-[15px] leading-[1.55] text-[var(--ink-2)]">{o.nota}</p>
                </li>
              ))}
            </ul>
          </Chapter>

          {/* ── Plan ─────────────────────────────────────────── */}
          <Chapter id="plan" index={5}>
            <p className="text-[14px] font-medium text-[var(--gold-text)]">Enero – marzo 2027</p>
            <h2 className="mt-4 max-w-[18ch] font-display text-[clamp(2.2rem,4.4vw,3.5rem)] leading-[1.05] tracking-[-0.02em]">
              Cómo convertimos esta visibilidad en citas
            </h2>
            <ol className="mt-14 divide-y divide-[var(--line)] border-y border-[var(--line)]">
              {plan.map((p, i) => (
                <li key={p.titulo} className="grid gap-x-8 gap-y-3 py-8 sm:grid-cols-[2rem_minmax(0,1fr)]">
                  <span className="text-[15px] font-semibold leading-[1.9] tabular-nums text-[var(--gold-text)]">{i + 1}</span>
                  <div>
                    <h3 className="text-[21px] font-semibold leading-snug tracking-[-0.01em]">{p.titulo}</h3>
                    <p className="mt-3 max-w-[62ch] text-[16px] leading-[1.6] text-[var(--ink-2)]">{p.porque}</p>
                    <p className="mt-3 max-w-[62ch] text-[16px] leading-[1.6]">
                      <span className="font-semibold text-[var(--gold-text)]">Acción: </span>
                      {p.accion}
                    </p>
                  </div>
                </li>
              ))}
            </ol>

            <figure className="mt-20">
              <figcaption className="text-[19px] font-semibold tracking-[-0.01em]">Búsquedas a un paso de la primera página</figcaption>
              <p className="mt-2 max-w-[60ch] text-[14px] text-[var(--muted)]">
                Ya salimos en ellas, pero con pocos clics o ninguno. Son las más fáciles de ganar en los próximos meses.
              </p>
              <div className="mt-5 overflow-x-auto">
                <table className="w-full min-w-[28rem] border-collapse text-left text-[14px]">
                  <thead>
                    <tr className="border-b border-[var(--line)] text-[12.5px] text-[var(--muted)]">
                      <th className={TH}>Búsqueda</th>
                      <th className={`${TH} text-right`}>Apariciones</th>
                      <th className={`${TH} text-right`}>Posición</th>
                      <th className={`${TH} text-right`}>Clics</th>
                    </tr>
                  </thead>
                  <tbody className="tabular-nums">
                    {oportunidades.map((o) => (
                      <tr key={o.consulta} className="border-b border-[var(--line)] transition-colors hover:bg-[var(--surface)]">
                        <td className={TD}>{o.consulta}</td>
                        <td className={`${TD} text-right`}>{fmt(o.apariciones)}</td>
                        <td className={`${TD} text-right`}>{fmt1(o.posicion)}</td>
                        <td className={`${TD} text-right text-[var(--muted)]`}>{o.clics}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </figure>
          </Chapter>

          {/* ── Cierre ───────────────────────────────────────── */}
          <footer className="border-t border-[var(--line)] pb-20 pt-14">
            <Logos compact />
            <div className="mt-8 max-w-[64ch] space-y-3 text-[13.5px] leading-[1.6] text-[var(--muted)]">
              <p>
                Fuentes: Google Search Console y Google Analytics 4, consultados el {periodo.emitido}. Los leads orgánicos son un recuento manual de RCO Labs. Periodo: 1 de octubre a 13 de diciembre
                de 2026, frente a los 74 días anteriores (19 de julio a 30 de septiembre). El trimestre aún no ha terminado, y por eso no se compara
                con el Q3 completo.
              </p>
              <p>
                Los temas suman solo las búsquedas que Google muestra. Entre ellas hay {fmt(visibilidad.madridCentro.apariciones)} apariciones de
                búsquedas acabadas en «madrid centro» sin ningún clic, que probablemente no son de personas. Sin ellas, las apariciones totales
                crecerían un 48 %.
              </p>
            </div>
            <a
              href="/informes/informe-seo-q4-2026.pdf"
              className="mt-8 inline-flex items-center rounded-full border border-[var(--line-strong)] px-5 py-2.5 text-[14px] font-medium text-[var(--ink)] transition-[background-color,transform] duration-150 hover:bg-[var(--surface-2)] active:scale-[0.97]"
            >
              Descargar en PDF (A4)
            </a>
          </footer>
        </main>

        {/* Columna del embudo 3D (escritorio) */}
        <aside className="relative hidden lg:block" aria-hidden>
          <div className="sticky top-14 h-[calc(100svh-3.5rem)]">
            {desktop && (
              <FunnelPanel
                active={active}
                labelRoom={2.2}
                className="absolute inset-y-0 left-0 right-[calc(-1*max(2rem,(100vw-1320px)/2+2rem))]"
              />
            )}
          </div>
        </aside>
      </div>
    </div>
  );
}

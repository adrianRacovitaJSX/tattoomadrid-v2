// Genera el informe A4 imprimible (HTML autocontenido) con los mismos datos que
// la página /informes/q4-2026.
//   node informes/build-informe-seo-q4-2026.mts
// Después, para el PDF:
//   chrome --headless=new --no-pdf-header-footer --print-to-pdf=public/informes/informe-seo-q4-2026.pdf informes/informe-seo-q4-2026.html

import { readFileSync, writeFileSync } from 'node:fs'
import { dirname, join } from 'node:path'
import { fileURLToPath } from 'node:url'
import { clics, contactos, embudo, ia, landings, objetivos, oportunidades, periodo, plan, visibilidad, visitas } from '../lib/informes/seo-q4-2026.ts'

const root = join(dirname(fileURLToPath(import.meta.url)), '..')
const b64 = (p: string) => readFileSync(join(root, p)).toString('base64')
const logoSns = `data:image/png;base64,${b64('public/images/logo-gamboa.png')}`
const logoRco = `data:image/png;base64,${b64('public/informes/rco.png')}`

const nf = new Intl.NumberFormat('es-ES', { useGrouping: 'always' } as unknown as Intl.NumberFormatOptions)
const n = (v: number) => nf.format(v)
const d1 = (v: number) => v.toLocaleString('es-ES', { minimumFractionDigits: 1, maximumFractionDigits: 1 })
const esc = (s: string) => s.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;')

function delta(ahora: number, antes: number) {
  if (!antes) return '<span class="d n">nuevo</span>'
  if (ahora >= antes * 5) return `<span class="d up">▲ ×${n(Math.round(ahora / antes))}</span>`
  const p = Math.round(((ahora - antes) / antes) * 100)
  return `<span class="d ${p > 0 ? 'up' : p < 0 ? 'dn' : 'n'}">${p > 0 ? '▲ +' : p < 0 ? '▼ ' : '= '}${n(p)} %</span>`
}

function compare(caption: string, rows: { label: string; ahora: number; antes: number }[]) {
  const max = Math.max(...rows.flatMap((r) => [r.ahora, r.antes]))
  const w = (v: number) => `${(Math.max(0.6, (v / max) * 100) * 0.82).toFixed(1)}%`
  return `
  <figure class="chart cmp">
    <figcaption><span>${esc(caption)}</span>
      <span class="legend"><i class="sw prev"></i>19 jul–30 sep <i class="sw now"></i>1 oct–13 dic</span></figcaption>
    <ul>${rows.map((r) => `
      <li><span class="lbl">${esc(r.label)}</span>
        <span class="bars">
          <span class="row"><span class="bar prev" style="width:${w(r.antes)}"></span><span class="v vp">${n(r.antes)}</span></span>
          <span class="row"><span class="bar now" style="width:${w(r.ahora)}"></span><span class="v">${n(r.ahora)}</span></span>
        </span>${delta(r.ahora, r.antes)}</li>`).join('')}
    </ul>
  </figure>`
}

function rank(caption: string, rows: { label: string; value: number }[], hot: string[]) {
  const max = Math.max(...rows.map((r) => r.value))
  return `
  <figure class="chart">
    <figcaption><span>${esc(caption)}</span></figcaption>
    <ul class="rank">${rows.map((r) => `
      <li class="${hot.includes(r.label) ? 'hot' : ''}"><span class="lbl">${esc(r.label)}</span>
        <span class="row"><span class="bar ${hot.includes(r.label) ? 'now' : 'dim'}" style="width:${((r.value / max) * 85).toFixed(1)}%"></span><span class="v">${n(r.value)}</span></span></li>`).join('')}
    </ul>
  </figure>`
}

function weeks() {
  const s = visibilidad.semanas
  const max = Math.max(...s.map((w) => w[1]))
  const mark = s.findIndex((w) => w[0] === visibilidad.semanaRediseno)
  return `
  <figure class="chart">
    <figcaption><span>Apariciones en Google por semana</span></figcaption>
    <div class="weeks">${s.map((w, i) => `<span class="${i >= mark ? 'on' : ''}" style="height:${((w[1] / max) * 100).toFixed(1)}%">${i === mark ? '<em>Web nueva</em>' : i === s.length - 1 ? `<em class="c">${n(w[1])}</em>` : ''}</span>`).join('')}</div>
    <div class="axis"><span>Semana del ${s[0][0]}</span><span>${s[s.length - 1][0]}</span></div>
  </figure>`
}

function runningHead(stage: number | null, page: number) {
  const segs = embudo.map((_, i) => `<span class="seg ${stage !== null && i <= stage ? 'on' : ''}"></span>`).join('')
  return `
  <header class="rh">
    <span class="rh-logos"><img src="${logoSns}" alt="Saints & Sinners" class="l-sns"><span class="x">×</span><img src="${logoRco}" alt="RCO Labs" class="l-rco"></span>
    <span class="rh-title">Informe SEO · ${periodo.corto}</span>
    <span class="rh-stage">${stage !== null ? `<span class="segs">${segs}</span>` : ''}<span class="pg">${page}</span></span>
  </header>`
}

function stageOpen(i: number, statement: string) {
  const e = embudo[i]
  return `
  <div class="stage-head">
    <p class="kick">Etapa ${i + 1} de 4 · ${esc(e.etapa)}</p>
    <p class="big"><span class="num">${n(e.valor)}</span><span class="unit">${esc(e.unidad)}</span></p>
    ${e.antes !== null ? `<p class="before">Antes ${n(e.antes)} · ${delta(e.valor, e.antes)}</p>` : ''}
    <h2>${esc(statement)}</h2>
  </div>`
}

// Embudo de portada: bandas apiladas que se estrechan (ancho en escala logarítmica)
function coverFunnel() {
  const W = 520
  const minW = 70
  const lmax = Math.log10(embudo[0].valor)
  const lmin = Math.log10(embudo[embudo.length - 1].valor)
  const width = (v: number) => minW + ((Math.log10(v) - lmin) / (lmax - lmin)) * (W - minW)
  const bandH = 46
  const gap = 10
  let svg = ''
  embudo.forEach((e, i) => {
    const top = width(e.valor)
    const next = i < embudo.length - 1 ? width(embudo[i + 1].valor) : top * 0.82
    const y = i * (bandH + gap)
    const x0 = (W - top) / 2
    const x1 = (W - next) / 2
    const op = 1 - i * 0.12
    svg += `<path d="M${x0},${y} L${x0 + top},${y} L${x1 + next},${y + bandH} L${x1},${y + bandH} Z" fill="#ffffff" fill-opacity="${op.toFixed(2)}"/>`
  })
  return `<svg class="cf" viewBox="0 0 ${W} ${embudo.length * (bandH + gap) - gap}" aria-hidden="true">${svg}</svg>`
}

const css = /* css */ `
@import url('https://fonts.googleapis.com/css2?family=Fraunces:opsz,wght@9..144,400&family=Inter:wght@400;500;600;700&display=swap');
@page { size: A4; margin: 0; }
:root {
  --paper: #ffffff; --ink: #141315; --ink-2: #3d3a36; --muted: #6b665f;
  --line: #e6e2db; --gold: #c0934f; --gold-text: #855f24;
  --prev: #cfcac2; --dim: #dfc79f; --up: #0f7a55; --dn: #b4412f;
}
* { box-sizing: border-box; margin: 0; padding: 0; }
html { background: #dcd8d1; }
body { font-family: Inter, 'Helvetica Neue', Arial, sans-serif; color: var(--ink); font-feature-settings: 'tnum' 1, 'cv11' 1;
  -webkit-print-color-adjust: exact; print-color-adjust: exact; }
.page { width: 210mm; height: 297mm; margin: 10mm auto; background: var(--paper); position: relative; overflow: hidden;
  padding: 14mm 16mm 14mm; display: flex; flex-direction: column; box-shadow: 0 4px 24px rgb(0 0 0 / .12); }
@media print { html { background: none; } .page { margin: 0; box-shadow: none; break-after: page; } }

.rh { display: flex; align-items: center; gap: 14px; padding-bottom: 5mm; border-bottom: 1px solid var(--line); font-size: 9pt; color: var(--muted); }
.rh-logos { display: inline-flex; align-items: center; gap: 7px; }
.l-sns { height: 34px; filter: brightness(0); } .l-rco { height: 11px; } .x { color: #a39e96; font-size: 9pt; }
.rh-title { font-weight: 500; }
.rh-stage { margin-left: auto; display: inline-flex; align-items: center; gap: 12px; }
.segs { display: inline-flex; gap: 3px; } .seg { width: 18px; height: 4px; border-radius: 2px; background: var(--line); } .seg.on { background: var(--gold); }
.pg { font-weight: 600; color: var(--ink); }

/* Portada */
.cover { padding: 0; }
.cover-top { padding: 16mm 16mm 0; flex: 0 0 auto; }
.cover-logos { display: inline-flex; align-items: center; gap: 14px; }
.cover-logos .l-sns { height: 84px; } .cover-logos .l-rco { height: 22px; } .cover-logos .x { font-size: 12pt; }
.cover h1 { margin-top: 12mm; font-family: Fraunces, Georgia, serif; font-size: 52pt; line-height: .98; letter-spacing: -0.025em; font-weight: 400; max-width: 11ch; }
.cover .lede { margin-top: 7mm; font-size: 12.5pt; line-height: 1.5; color: var(--ink-2); max-width: 46ch; }
.cover-keys { list-style: none; margin-top: 14mm; display: grid; grid-template-columns: repeat(3, 1fr); border-top: 2px solid var(--ink); }
.cover-keys li { padding: 4mm 5mm 0 0; }
.cover-keys b { display: block; font-size: 20pt; font-weight: 700; letter-spacing: -0.03em; }
.cover-keys span { font-size: 9.5pt; color: var(--ink-2); }
.cover-field { margin-top: auto; background: #0b0b0c; color: #f4f1ec; padding: 12mm 16mm 13mm; display: grid; grid-template-columns: 1fr 1fr; gap: 10mm; align-items: center; }
.cf { width: 100%; height: auto; }
.cover-stages { list-style: none; }
.cover-stages li { display: grid; grid-template-columns: 1fr auto; align-items: baseline; padding: 3.2mm 0; border-bottom: 1px solid rgb(255 255 255 / .28); }
.cover-stages li:last-child { border-bottom: 0; }
.cover-stages .s { font-size: 10pt; } .cover-stages .s b { font-weight: 600; display: block; font-size: 11pt; }
.cover-stages .v { font-size: 22pt; font-weight: 700; letter-spacing: -0.02em; }
.cover-meta { display: flex; justify-content: space-between; grid-column: 1 / -1; font-size: 8.5pt; color: #ffffff; padding-top: 4mm; border-top: 1px solid rgb(255 255 255 / .28); }

/* Etapas */
.stage-head { margin-top: 8mm; }
.kick { font-size: 9.5pt; font-weight: 600; color: var(--gold-text); }
.big { margin-top: 3mm; display: flex; align-items: baseline; gap: 4mm; flex-wrap: wrap; }
.big .num { font-size: 48pt; font-weight: 700; letter-spacing: -0.045em; line-height: 1; }
.big .unit { font-size: 13pt; color: var(--ink-2); }
.before { margin-top: 2mm; font-size: 10pt; color: var(--muted); }
.d { font-weight: 600; } .d.up { color: var(--up); } .d.dn { color: var(--dn); } .d.n { color: var(--muted); font-weight: 500; }
h2 { margin-top: 5mm; font-family: Fraunces, Georgia, serif; font-size: 18pt; line-height: 1.22; letter-spacing: -0.01em; font-weight: 400; max-width: 34ch; }
.prose { margin-top: 5mm; font-size: 10.5pt; line-height: 1.6; color: var(--ink-2); max-width: 78ch; }
.prose strong { color: var(--ink); }
.prose + .prose { margin-top: 3mm; }

.chart { margin-top: 7mm; }
.chart figcaption { display: flex; justify-content: space-between; align-items: baseline; font-size: 10pt; font-weight: 600; }
.legend { font-size: 8.5pt; color: var(--muted); font-weight: 500; display: inline-flex; align-items: center; gap: 5px; }
.sw { display: inline-block; width: 14px; height: 6px; border-radius: 3px; } .sw.prev { background: var(--prev); } .sw.now { background: var(--gold); margin-left: 8px; }
.chart ul { list-style: none; margin-top: 3.5mm; }
.chart li { display: grid; grid-template-columns: 44mm 1fr; align-items: center; gap: 4mm; padding: 0.9mm 0; }
.lbl { font-size: 9.5pt; color: var(--ink-2); }
.bars { display: flex; flex-direction: column; gap: 2px; }
.row { display: flex; align-items: center; gap: 5px; }
.bar { display: block; border-radius: 0 4px 4px 0; }
.bar.prev { height: 5px; background: var(--prev); } .bar.now { height: 9px; background: var(--gold); } .bar.dim { height: 9px; background: var(--dim); }
.v { font-size: 9pt; font-weight: 600; } .vp { font-weight: 400; color: var(--muted); font-size: 8pt; }
.rank li.hot .lbl { color: var(--ink); font-weight: 600; }
.two { display: grid; grid-template-columns: 1fr 1fr; gap: 9mm; }
.two .chart li { grid-template-columns: 32mm 1fr; }

table { width: 100%; border-collapse: collapse; margin-top: 3.5mm; font-size: 9pt; }
th { text-align: left; font-weight: 500; color: var(--muted); font-size: 8pt; padding: 1.8mm 2mm 1.8mm 0; border-bottom: 1px solid var(--line); }
td { padding: 2mm 2mm 2mm 0; border-bottom: 1px solid var(--line); vertical-align: top; }
th.r, td.r { text-align: right; }
td small { display: block; color: var(--muted); font-size: 7.5pt; margin-top: .5mm; }
td .was { color: var(--muted); font-weight: 400; }

.lead-box { margin-top: 5mm; border: 1px solid var(--line); border-radius: 10px; padding: 6mm 7mm; display: grid; grid-template-columns: auto 1fr; gap: 2mm 6mm; align-items: center; }
.lead-box .k { font-size: 30pt; font-weight: 700; letter-spacing: -0.03em; line-height: 1; }
.lead-box .k.c { color: var(--gold-text); }
.lead-box .t { font-size: 10.5pt; color: var(--ink-2); }
.track { grid-column: 1 / -1; height: 9px; border-radius: 5px; background: var(--prev); overflow: hidden; }
.track span { display: block; height: 100%; background: var(--gold); border-radius: 5px; }

.plan { list-style: none; margin-top: 6mm; border-top: 1px solid var(--line); }
.plan li { display: grid; grid-template-columns: 10mm 1fr; gap: 3mm; padding: 4mm 0; border-bottom: 1px solid var(--line); }
.plan .no { font-size: 10pt; font-weight: 700; color: var(--gold-text); }
.plan h3 { font-size: 11.5pt; font-weight: 600; letter-spacing: -0.01em; }
.plan p { margin-top: 1.5mm; font-size: 9.5pt; line-height: 1.5; color: var(--ink-2); }
.plan p.act { color: var(--ink); } .plan p.act b { color: var(--gold-text); }
h2.sub { margin-top: 8mm; font-size: 15.5pt; line-height: 1.25; letter-spacing: -0.01em; max-width: 40ch; }
.pair { display: grid; grid-template-columns: 1fr 1fr; gap: 1px; background: var(--line); border: 1px solid var(--line); border-radius: 10px; overflow: hidden; margin-top: 7mm; }
.pair > div { background: #fff; padding: 4mm 5mm; }
.pair b { display: block; font-size: 24pt; font-weight: 700; letter-spacing: -0.03em; line-height: 1; }
.pair span { font-size: 9pt; color: var(--ink-2); }
.sources { margin-top: auto; padding-top: 4mm; border-top: 1px solid var(--line); font-size: 7.8pt; line-height: 1.5; color: var(--muted); }
h2.sec { margin-top: 9mm; font-size: 24pt; letter-spacing: -0.02em; line-height: 1.08; max-width: 24ch; text-wrap: balance; }
.cf path { fill: #c9a063; }
.weeks { display: flex; align-items: flex-end; gap: 1.2mm; height: 34mm; margin-top: 9mm; border-bottom: 1px solid #b9b3a9; }
.weeks span { position: relative; flex: 1; border-radius: 2px 2px 0 0; background: var(--prev); } .weeks span.on { background: var(--gold); }
.weeks em { position: absolute; bottom: calc(100% + 1mm); right: 0; font-style: normal; font-size: 8pt; white-space: nowrap; color: var(--gold-text); font-weight: 600; }
.weeks em.c { right: auto; left: 50%; transform: translateX(-50%); color: var(--ink); }
.axis { display: flex; justify-content: space-between; margin-top: 1.5mm; font-size: 8pt; color: var(--muted); }
.chart li .d { font-size: 8.5pt; text-align: right; white-space: nowrap; }
.chart.cmp li { grid-template-columns: 40mm 1fr 18mm; }
.pair small { display: block; margin-top: 1mm; font-size: 8pt; color: var(--muted); }
.goals { list-style: none; margin-top: 6mm; border-top: 1px solid var(--line); }
.goals li { display: grid; grid-template-columns: 1fr auto; gap: 1mm 6mm; padding: 4.2mm 0; border-bottom: 1px solid var(--line); }
.goals h3 { font-size: 11.5pt; font-weight: 600; } .goals .hoy { font-size: 13pt; font-weight: 700; text-align: right; }
.goals .meta { font-size: 9pt; color: var(--muted); } .goals .est { font-size: 9pt; font-weight: 600; text-align: right; }
.est.camino { color: var(--gold-text); } .est.no { color: var(--dn); } .est.cumplido { color: var(--up); }
.goals p { grid-column: 1 / -1; font-size: 9.5pt; line-height: 1.5; color: var(--ink-2); }
`

const pages: string[] = []

// 1 · Portada
pages.push(`
<section class="page cover">
  <div class="cover-top">
    <span class="cover-logos"><img src="${logoSns}" alt="Saints & Sinners" class="l-sns"><span class="x">×</span><img src="${logoRco}" alt="RCO Labs" class="l-rco"></span>
    <h1>De Google al WhatsApp</h1>
    <p class="lede">Informe SEO del último trimestre de 2026 para Saints &amp; Sinners: cuánta gente nos encuentra en Google, cuánta entra en la web y cuánta acaba escribiendo. Datos del ${periodo.ahora}, ${periodo.comparado}.</p>
    <ul class="cover-keys">
      <li><b>+64 %</b><span>apariciones en Google</span></li>
      <li><b>+42 %</b><span>clics desde Google</span></li>
      <li><b>+82 %</b><span>visitas a la web, todos los canales</span></li>
    </ul>
  </div>
  <div class="cover-field">
    ${coverFunnel()}
    <ol class="cover-stages">
      ${embudo.map((e) => `<li><span class="s"><b>${esc(e.etapa)}</b>${esc(e.unidad)}</span><span class="v">${n(e.valor)}</span></li>`).join('')}
    </ol>
    <div class="cover-meta"><span>Preparado por RCO Labs · ${periodo.emitido}</span><span>El embudo cuenta solo lo que llega desde buscadores</span></div>
  </div>
</section>`)

// 2 · Nos ven
pages.push(`
<section class="page">
  ${runningHead(0, 2)}
  ${stageOpen(0, 'Aparecemos un 64 % más en Google. Desde que salió la web nueva, las apariciones semanales se han multiplicado por tres.')}
  <p class="prose">La web nueva se publicó el 28 de octubre. Aquella semana salimos 1.820 veces en Google; la última completa, 6.089. En el trimestre aparecimos en ${n(visibilidad.consultas.ahora)} búsquedas distintas, ${n(visibilidad.consultasNuevas)} de ellas nuevas.</p>
  ${weeks()}
  ${compare('Apariciones por tema de búsqueda', visibilidad.temas.map((t) => ({ label: t.tema, ahora: t.ahora, antes: t.antes })))}
  <p class="prose"><strong>Un solo artículo explica la mayor parte de la subida.</strong> «Qué crema usar para tatuajes» pasa de ${n(clics.articuloCrema.aparicionesAntes)} a ${n(clics.articuloCrema.apariciones)} apariciones. Las landings nuevas suman otras ${n(landings.apariciones)}, y la portada baja.</p>
</section>`)

// 3 · Posición
pages.push(`
<section class="page">
  ${runningHead(0, 3)}
  <h2 class="sec" style="margin-top:12mm">La posición media empeora del 12 al 16,9, y tiene explicación</h2>
  <p class="prose">Ahora competimos en búsquedas mucho más disputadas, como «tatuajes madrid» o «estudio de tatuajes en madrid», y entramos desde la tercera o cuarta página. En la primera página seguimos casi igual: 647 búsquedas, frente a 655. Dentro de ella hay menos en el top 3.</p>
  ${compare('Búsquedas según la posición en la que salimos', visibilidad.franjas.map((f) => ({ label: f.franja, ahora: f.ahora, antes: f.antes })))}
  <p class="prose">También despegan las fotos: en Google Imágenes pasamos de ${visibilidad.imagenes.antes} a ${n(visibilidad.imagenes.ahora)} apariciones, aunque de momento solo han dado ${visibilidad.imagenes.clics} clics.</p>
  <h2 class="sub">La inteligencia artificial ya nos recomienda</h2>
  <div class="pair" style="margin-top:5mm"><div><b>${n(ia.apariciones.ahora)}</b><span>apariciones en las respuestas de IA de Google</span><small>antes ${ia.apariciones.antes}</small></div><div><b>${ia.clics.ahora}</b><span>clics desde esas respuestas</span><small>antes ${ia.clics.antes}</small></div></div>
  <p class="prose">Dos de cada tres de esas apariciones son del artículo de la crema. Aparte, los asistentes de IA trajeron ${ia.visitasAsistentes.ahora} visitas, frente a ${ia.visitasAsistentes.antes}. Son pocas, pero muy decididas: dejaron ${contactos.iaTotal} clics en WhatsApp.</p>
</section>`)

// 4 · Nos eligen
pages.push(`
<section class="page">
  ${runningHead(1, 4)}
  ${stageOpen(1, 'Los clics suben un 42 %, y noviembre es el mejor mes de la web hasta ahora, con 100.')}
  <p class="prose">El récord anterior era de ${clics.mejorMesPrevio.mes}, con ${clics.mejorMesPrevio.clics}. Diciembre va todavía más rápido: ${clics.meses[2].clics} clics en ${clics.meses[2].dias} días, casi cinco al día. En octubre eran dos.</p>
  ${compare('De dónde salen los clics', [
    { label: 'Portada', ahora: clics.portada.ahora, antes: clics.portada.antes },
    { label: 'Artículo de la crema', ahora: clics.articuloCrema.ahora, antes: clics.articuloCrema.antes },
    { label: 'Landings nuevas', ahora: landings.clics, antes: 0 },
  ])}
  ${compare('Clics por dispositivo', clics.dispositivos.map((d) => ({ label: d.dispositivo, ahora: d.ahora, antes: d.antes })))}
  <p class="prose"><strong>Lo que baja:</strong> la portada pierde ${clics.portada.antes - clics.portada.ahora} clics, y las búsquedas con nuestro nombre dan ${clics.marcaVisible.ahora} clics visibles frente a ${clics.marcaVisible.antes}, aunque seguimos saliendo los primeros. Google no muestra todas las búsquedas, así que esta cifra es orientativa.</p>
</section>`)

// 5 · Landings
pages.push(`
<section class="page">
  ${runningHead(1, 5)}
  <h2 class="sec" style="margin-top:12mm">Las landings de tatuajes ya traen ${landings.clics} clics, y acaban de empezar</h2>
  <p class="prose">Son ${landings.paginas.length} páginas nuevas: dos ofertas publicadas el 21 de septiembre y diez que llegaron con el rediseño. Suman ${n(landings.apariciones)} apariciones. <strong>Black and grey ya sale en la primera página</strong>, la de Gamboa en el puesto 3,5 y japonés está a las puertas.</p>
  <figure class="chart">
    <figcaption><span>Landings nuevas en Google</span></figcaption>
    <table>
      <thead><tr><th>Página</th><th class="r">Clics</th><th class="r">Apariciones</th><th class="r">Posición</th></tr></thead>
      <tbody>${landings.paginas.map((p) => `<tr><td>${esc(p.nombre)}<small>${esc(p.ruta)}</small></td><td class="r"><b>${p.clics}</b></td><td class="r">${n(p.apariciones)}</td><td class="r">${p.posicion <= 10 ? `<b style="color:var(--gold-text)">${d1(p.posicion)}</b>` : d1(p.posicion)}</td></tr>`).join('')}</tbody>
    </table>
  </figure>
</section>`)

// 6 · Recorren + escriben
pages.push(`
<section class="page">
  ${runningHead(2, 6)}
  ${stageOpen(2, 'La web recibe un 82 % más de visitas contando todos los canales, y todos los principales crecen.')}
  <p class="prose">Analytics registró ${n(visitas.sesiones.ahora)} visitas, frente a ${n(visitas.sesiones.antes)}, y más del doble de usuarios nuevos: ${visitas.usuariosNuevos.ahora} frente a ${visitas.usuariosNuevos.antes}. Solo cuenta a quien acepta las cookies, por eso ve menos visitas que clics da Google.</p>
  ${compare('Visitas por canal de entrada', visitas.canales.map((c) => ({ label: c.canal, ahora: c.ahora, antes: c.antes })))}
</section>`)

pages.push(`
<section class="page">
  ${runningHead(3, 7)}
  ${stageOpen(3, '42 leads orgánicos: más del doble de los 18 que nos marcamos como objetivo.')}
  <p class="prose">Son formularios enviados desde la web entre el 1 de octubre y el 13 de diciembre. Los ha contado a mano RCO Labs, porque el panel no guarda leads desde el 27 de octubre. Aparte, quien llega desde buscadores pulsó ${contactos.whatsappBuscadores} veces el botón de WhatsApp.</p>
  <p class="prose"><strong>Con todos los canales, ${contactos.personas} personas han pulsado ese botón.</strong> Son ${contactos.whatsapp} clics, más ${contactos.llamadas} en el de llamar. Los medimos desde el 28 de octubre, así que todavía no hay trimestre con el que compararlos. Un clic abre la conversación; no siempre acaba en cita.</p>
  <p class="prose"><strong>${contactos.pico.whatsapp} de esos clics se concentran entre el ${contactos.pico.fechas}</strong>, casi todos de visitas directas y sin un origen claro. Los apartamos para ver cómo funciona la web en un día normal.</p>
  ${rank(`Clics en WhatsApp por canal, sin ese pico (${contactos.sinPico.total})`, contactos.sinPico.canales.map((c) => ({ label: c.canal, value: c.clics })), ['Asistentes de IA', 'Buscadores'])}
  <p class="prose">Buscadores e IA juntos suman 21 de los ${contactos.sinPico.total}: <strong>casi cuatro de cada diez</strong>. Y quien entra mira el trabajo: el portfolio se abrió ${contactos.portfolioAbierto} veces.</p>
</section>`)

// 8 · Objetivos
const ESTADO = { camino: 'En camino', no: 'No cumplido', cumplido: 'Cumplido' } as const
pages.push(`
<section class="page">
  ${runningHead(null, 8)}
  <p class="kick" style="margin-top:12mm">Lo que prometimos en octubre</p>
  <h2 class="sec" style="margin-top:2mm">Objetivos del trimestre, uno a uno</h2>
  <ul class="goals">${objetivos.map((o) => `<li><h3>${esc(o.objetivo)}</h3><span class="hoy">${esc(o.hoy)}</span><span class="meta">Objetivo: ${esc(o.meta.toLowerCase())}</span><span class="est ${o.estado}">${ESTADO[o.estado]}</span><p>${esc(o.nota)}</p></li>`).join('')}</ul>
</section>`)

// 9 · Plan
pages.push(`
<section class="page">
  ${runningHead(null, 9)}
  <p class="kick" style="margin-top:12mm">Enero – marzo 2027</p>
  <h2 class="sec" style="margin-top:2mm">Cómo convertimos esta visibilidad en citas</h2>
  <ol class="plan">${plan.map((p, i) => `<li><span class="no">${i + 1}</span><div><h3>${esc(p.titulo)}</h3><p>${esc(p.porque)}</p><p class="act"><b>Acción:</b> ${esc(p.accion)}</p></div></li>`).join('')}</ol>
</section>`)

// 10 · Oportunidades y fuentes
pages.push(`
<section class="page">
  ${runningHead(null, 10)}
  <p class="kick" style="margin-top:12mm">Dónde empezar</p>
  <h2 class="sec" style="margin-top:2mm">Búsquedas a un paso de la primera página</h2>
  <p class="prose">Ya salimos en ellas, pero con pocos clics o ninguno. Son las más fáciles de ganar en los próximos meses.</p>
  <figure class="chart">
    <table>
      <thead><tr><th>Búsqueda</th><th class="r">Apariciones</th><th class="r">Posición</th><th class="r">Clics</th></tr></thead>
      <tbody>${oportunidades.map((o) => `<tr><td>${esc(o.consulta)}</td><td class="r">${n(o.apariciones)}</td><td class="r">${d1(o.posicion)}</td><td class="r">${o.clics}</td></tr>`).join('')}</tbody>
    </table>
  </figure>
  <p class="sources">Fuentes: Google Search Console y Google Analytics 4, consultados el ${periodo.emitido}. Los leads orgánicos son un recuento manual de RCO Labs. Periodo: 1 de octubre a 13 de diciembre de 2026, frente a los 74 días anteriores (19 de julio a 30 de septiembre). El trimestre aún no ha terminado, y por eso no se compara con el Q3 completo. Los temas suman solo las búsquedas que Google muestra. Entre ellas hay ${n(visibilidad.madridCentro.apariciones)} apariciones de búsquedas acabadas en «madrid centro» sin ningún clic, que probablemente no son de personas. Sin ellas, las apariciones totales crecerían un 48 %. Versión interactiva: tattoomadrid.com/informes/q4-2026</p>
</section>`)

const html = `<!doctype html>
<html lang="es">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<meta name="robots" content="noindex">
<title>Informe SEO Q4 2026 · Saints & Sinners × RCO Labs</title>
<style>${css}</style>
</head>
<body>
${pages.join('\n')}
</body>
</html>
`

writeFileSync(join(root, 'informes/informe-seo-q4-2026.html'), html)
console.log('ok informes/informe-seo-q4-2026.html')

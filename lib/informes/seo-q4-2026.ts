// Datos del informe SEO Q4 2026 de Saints & Sinners (tattoomadrid.com).
// Consultados el 15/12/2026 en la interfaz de cada herramienta:
//  - Search Console (sc-domain:tattoomadrid.com), búsqueda web,
//    01/10–13/12/2026 frente a 19/07–30/09/2026 (74 días contra 74 días).
//  - Search Console, informe "Funciones de IA generativa" (beta), mismas fechas.
//  - GA4 (propiedad tattoomadrid.com), mismas fechas.
// Cifras copiadas tal cual; no recalcular a mano. El periodo anterior NO es el
// Q3 completo del informe de octubre (92 días): es un tramo igual de largo.

export const periodo = {
  titulo: 'Octubre – diciembre 2026',
  corto: 'Q4 2026',
  ahora: '1 oct – 13 dic',
  antes: '19 jul – 30 sep',
  comparado: 'frente a los 74 días anteriores (19 jul – 30 sep)',
  emitido: '15 de diciembre de 2026',
}

/** Embudo principal: solo visitas que llegan desde buscadores. */
export const embudo = [
  { id: 'ven', etapa: 'Nos ven', valor: 32132, antes: 19560, unidad: 'apariciones en Google', fuente: 'Search Console' },
  { id: 'eligen', etapa: 'Nos eligen', valor: 223, antes: 157, unidad: 'clics desde Google', fuente: 'Search Console' },
  { id: 'recorren', etapa: 'Recorren la web', valor: 113, antes: 88, unidad: 'visitas desde buscadores', fuente: 'GA4' },
  { id: 'escriben', etapa: 'Nos escriben', valor: 42, antes: null, unidad: 'leads orgánicos', fuente: 'Recuento de RCO Labs' },
] as const

export const visibilidad = {
  posicionMedia: { ahora: 16.9, antes: 12.0 },
  consultas: { ahora: 1117, antes: 1063 },
  consultasNuevas: 576,
  // Apariciones y clics por semana (lunes a domingo). [lunes, apariciones, clics]
  semanas: [
    ['20 jul', 1843, 12],
    ['27 jul', 1740, 24],
    ['3 ago', 1942, 15],
    ['10 ago', 2418, 25],
    ['17 ago', 1714, 14],
    ['24 ago', 1677, 10],
    ['31 ago', 2202, 16],
    ['7 sep', 1839, 14],
    ['14 sep', 1637, 12],
    ['21 sep', 1610, 9],
    ['28 sep', 1602, 14],
    ['5 oct', 1434, 13],
    ['12 oct', 1706, 15],
    ['19 oct', 1478, 9],
    ['26 oct', 1820, 17],
    ['2 nov', 2376, 21],
    ['9 nov', 2863, 21],
    ['16 nov', 3630, 19],
    ['23 nov', 4618, 29],
    ['30 nov', 5094, 30],
    ['7 dic', 6089, 39],
  ] as [string, number, number][],
  semanaRediseno: '26 oct', // la web nueva se publicó el 28/10
  // Nº de búsquedas distintas según su posición media
  franjas: [
    { franja: 'Top 3', ahora: 316, antes: 361 },
    { franja: 'Posición 4–10', ahora: 331, antes: 294 },
    { franja: 'Página 2 (11–20)', ahora: 182, antes: 185 },
    { franja: 'Más allá del 20', ahora: 288, antes: 223 },
  ],
  // Apariciones por tema (solo búsquedas que Google muestra)
  temas: [
    { tema: 'Estudio y tatuador', ahora: 6802, antes: 5416 },
    { tema: 'Crema y cuidados', ahora: 3031, antes: 16 },
    { tema: 'Estilos', ahora: 2393, antes: 274 },
    { tema: 'Precios', ahora: 1689, antes: 342 },
    { tema: 'Piercing', ahora: 724, antes: 593 },
    { tema: 'Marca', ahora: 676, antes: 567 },
    { tema: 'Ofertas', ahora: 395, antes: 261 },
  ],
  // Búsquedas terminadas en «madrid centro»: 66 variantes, ningún clic.
  madridCentro: { apariciones: 4181, antes: 679, clics: 0 },
  imagenes: { ahora: 7320, antes: 46, clics: 7 },
}

export const clics = {
  total: { ahora: 223, antes: 157 },
  ctr: { ahora: 0.7, antes: 0.8 },
  espana: { ahora: 206, antes: 147 },
  // Clics por mes; diciembre hasta el 13
  meses: [
    { mes: 'Octubre', clics: 60, dias: 31 },
    { mes: 'Noviembre', clics: 100, dias: 30 },
    { mes: 'Diciembre', clics: 63, dias: 13 },
  ],
  mejorMesPrevio: { mes: 'agosto', clics: 83 },
  dispositivos: [
    { dispositivo: 'Móvil', ahora: 179, antes: 125 },
    { dispositivo: 'Ordenador', ahora: 43, antes: 31 },
  ],
  // Portada = http + https + www, que Google todavía cuenta por separado
  portada: { ahora: 107, antes: 132 },
  articuloCrema: { ahora: 64, antes: 8, apariciones: 10175, aparicionesAntes: 464, posicion: 9.0 },
  marcaVisible: { ahora: 14, antes: 35 },
}

/** Páginas creadas con el rediseño (28/10) más las dos ofertas del 21/09. */
export const landings = {
  clics: 42,
  apariciones: 6985,
  aparicionesAntes: 13,
  paginas: [
    { ruta: '/precios', nombre: 'Precios', clics: 10, apariciones: 1951, posicion: 22.9 },
    { ruta: '/landing/mini-tattoos', nombre: 'Oferta mini tattoos', clics: 8, apariciones: 346, posicion: 26.7 },
    { ruta: '/ofertas', nombre: 'Ofertas', clics: 6, apariciones: 799, posicion: 33.8 },
    { ruta: '/tatuajes/japones', nombre: 'Tatuaje japonés', clics: 5, apariciones: 115, posicion: 11.7 },
    { ruta: '/piercing-madrid', nombre: 'Piercing en Madrid', clics: 3, apariciones: 463, posicion: 24.0 },
    { ruta: '/artistas', nombre: 'Artistas', clics: 2, apariciones: 1211, posicion: 43.0 },
    { ruta: '/tatuajes', nombre: 'Tatuajes (todos los estilos)', clics: 2, apariciones: 330, posicion: 48.6 },
    { ruta: '/tatuajes/black-and-grey', nombre: 'Black and grey', clics: 2, apariciones: 181, posicion: 5.9 },
    { ruta: '/landing/mangas', nombre: 'Oferta mangas', clics: 2, apariciones: 118, posicion: 19.2 },
    { ruta: '/tatuajes/fine-line', nombre: 'Fine line', clics: 1, apariciones: 504, posicion: 30.9 },
    { ruta: '/artistas/gamboa', nombre: 'Gamboa', clics: 1, apariciones: 179, posicion: 3.5 },
    { ruta: '/tatuajes/realismo', nombre: 'Realismo', clics: 0, apariciones: 788, posicion: 35.2 },
  ],
}

export const ia = {
  apariciones: { ahora: 2579, antes: 177 },
  clics: { ahora: 45, antes: 8 },
  visitasAsistentes: { ahora: 38, antes: 22 },
}

export const visitas = {
  sesiones: { ahora: 470, antes: 258 },
  usuariosNuevos: { ahora: 359, antes: 167 },
  canales: [
    { canal: 'Directo', ahora: 171, antes: 88 },
    { canal: 'Buscadores', ahora: 113, antes: 88 },
    { canal: 'Redes sociales', ahora: 84, antes: 29 },
    { canal: 'Otras webs', ahora: 39, antes: 22 },
    { canal: 'Asistentes de IA', ahora: 38, antes: 22 },
    { canal: 'Anuncios en redes', ahora: 21, antes: 5 },
  ],
}

// whatsapp_click se mide desde la web nueva (28/10): no hay periodo anterior.
export const contactos = {
  // Leads orgánicos (solo formularios, 01/10–13/12): recuento manual facilitado por RCO Labs el
  // 15/12/2026 (el panel no guarda leads desde el 27/10). No sale de GA4.
  leadsOrganicos: 42,
  whatsappBuscadores: 10,
  whatsapp: 98,
  personas: 72,
  llamadas: 4,
  portfolioAbierto: 70,
  // Del 17 al 20 de noviembre hubo un pico de tráfico directo: 52 visitas
  // directas y 43 clics en WhatsApp. Se aparta para no inflar la lectura.
  pico: { fechas: '17 y el 20 de noviembre', whatsapp: 43, personas: 28 },
  sinPico: {
    total: 55,
    canales: [
      { canal: 'Directo', clics: 20 },
      { canal: 'Asistentes de IA', clics: 11 },
      { canal: 'Buscadores', clics: 10 },
      { canal: 'Redes sociales', clics: 9 },
      { canal: 'Anuncios en redes', clics: 4 },
      { canal: 'Sin asignar', clics: 1 },
    ],
  },
  iaTotal: 13,
}

/** Objetivos que fijó el informe del Q3 para este trimestre. */
export const objetivos = [
  { objetivo: 'Clics desde Google', meta: '240 o más', hoy: '223', estado: 'camino', nota: 'Faltan 17 clics y 18 días. En diciembre entran casi 5 al día.' },
  { objetivo: 'Páginas de servicio', meta: 'Por debajo del 20', hoy: '5,9 – 35,2', estado: 'camino', nota: 'Black and grey y japonés ya lo cumplen. Fine line y realismo, todavía no.' },
  { objetivo: 'Posición media', meta: 'Menos de 11', hoy: '16,9', estado: 'no', nota: 'Las páginas nuevas entran desde la tercera o cuarta página de Google y bajan la media.' },
  { objetivo: 'Clics por cada 100 apariciones', meta: '1,1', hoy: '0,7', estado: 'no', nota: 'Las apariciones han crecido más rápido que los clics.' },
  { objetivo: 'Leads orgánicos', meta: '18 o más', hoy: '42', estado: 'cumplido', nota: 'Más del doble de lo previsto. Es un recuento manual: el panel no guarda leads desde el 27 de octubre.' },
] as const

export const oportunidades = [
  { consulta: 'crema para tatuajes', apariciones: 398, posicion: 11.6, clics: 4 },
  { consulta: 'fine line tattoo madrid', apariciones: 85, posicion: 18.6, clics: 0 },
  { consulta: 'tatuajes ciudad lineal', apariciones: 74, posicion: 9.8, clics: 0 },
  { consulta: 'ofertas tatuajes madrid', apariciones: 57, posicion: 10.3, clics: 2 },
  { consulta: 'tatuaje madrid', apariciones: 55, posicion: 16.4, clics: 0 },
  { consulta: 'tatuajes madrid precios', apariciones: 39, posicion: 13.1, clics: 0 },
  { consulta: 'tatuaje japones madrid', apariciones: 13, posicion: 9.5, clics: 2 },
]

export const plan = [
  {
    titulo: 'Recuperar el registro de leads',
    porque: 'El panel dejó de guardar las consultas de la web el 27 de octubre. El aviso por email funciona por separado, pero sin registro hay que contar los leads a mano.',
    accion: 'Restaurar la base de datos, volcar las consultas que llegaron por email y poner una alerta si vuelve a fallar.',
  },
  {
    titulo: 'Llevar las landings nuevas a la primera página',
    porque: 'Precios, fine line y realismo suman 3.243 apariciones, pero salen entre la posición 23 y la 35. Ahí casi nadie hace clic.',
    accion: 'Ampliar cada página con trabajos reales, precios orientativos y preguntas frecuentes, y enlazarlas desde la portada y el blog.',
  },
  {
    titulo: 'Convertir a los lectores de la crema en clientes',
    porque: 'El artículo suma 10.175 apariciones, casi una de cada tres de la web, pero quien lo lee busca cuidados, no un estudio.',
    accion: 'Añadir un bloque visible hacia ofertas y estilos, mejorar el título y publicar dos artículos de cuidados enlazados entre sí.',
  },
  {
    titulo: 'Posicionar la financiación con Scalapay',
    porque: 'La página se publicó el 14 de diciembre, así que aún no tiene datos. Da respuesta a quien busca pagar su tatuaje a plazos.',
    accion: 'Pedir su indexación, enlazarla desde precios, mangas y realismo, y medir sus primeras búsquedas en enero.',
  },
  {
    titulo: 'Dejar una sola portada en Google',
    porque: 'Google sigue contando por separado la versión antigua (http) y la segura (https), y la segura sale en la posición 31. Además, promociones y promo compiten como webs aparte.',
    accion: 'Forzar la reindexación de la versión segura, corregir enlaces antiguos y redirigir los subdominios a Ofertas.',
  },
  {
    titulo: 'Marcar los contactos como conversiones',
    porque: 'Analytics ya registra WhatsApp, llamadas y formularios, pero ninguno está marcado como evento clave.',
    accion: 'Activarlos como eventos clave y revisar de dónde salió el pico del 17 al 20 de noviembre.',
  },
]

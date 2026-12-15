/**
 * Financiación de tatuajes con Scalapay: única fuente para /financiar-tatuaje,
 * su versión Markdown y las menciones en otras páginas.
 *
 * Condiciones confirmadas por el estudio (2026-12-14):
 * - El estudio manda un enlace por SMS; el cliente crea (o usa) su cuenta de Scalapay.
 * - 3 o 4 cuotas mensuales, a elección del cliente.
 * - La primera cuota se cobra al aceptar e incluye un cargo de 8 a 10 €.
 * - Con la primera cuota pagada ya puede tatuarse: no hay señal aparte.
 * - Scalapay muestra fechas e importes antes de aceptar.
 * No hay importe mínimo/máximo confirmado: no publicar cifras.
 */

export const FINANCING_PROVIDER = 'Scalapay';
export const FINANCING_INSTALLMENTS = [3, 4] as const;
export const FINANCING_FEE = { min: 8, max: 10 } as const;
export const FINANCING_FEE_LABEL = `${FINANCING_FEE.min}–${FINANCING_FEE.max} €`;

export const FINANCING_WHATSAPP_MESSAGE = 'Hola, quiero financiar un tatuaje con Scalapay.';

/** Media manga en oferta (lib/promos.ts) en 4 cuotas: 850 / 4 = 212,50 €. */
export const FINANCING_EXAMPLE = { item: 'media manga en oferta', total: '850 €', installment: '212,50 €' } as const;

/** Pregunta común para las FAQ del resto de páginas. */
export const FINANCING_SHORT_FAQ = {
  question: '¿Puedo pagar el tatuaje a plazos?',
  answer: `Sí. Puedes pagarlo en 3 o 4 cuotas mensuales con ${FINANCING_PROVIDER}. Pagas la primera, con un cargo único de ${FINANCING_FEE_LABEL}, vienes a tatuarte y el resto lo pagas mes a mes. En ese caso no hace falta señal.`,
};

export const FINANCING_STEPS = [
  {
    title: 'Pide tu presupuesto',
    text: 'Cuéntanos tu idea por WhatsApp. Te damos precio cerrado y te decimos que lo quieres financiar.',
  },
  {
    title: 'Te llega un enlace por SMS',
    text: `Te mandamos un enlace de ${FINANCING_PROVIDER}. Entras, creas tu cuenta (o usas la que ya tengas) y eliges 3 o 4 cuotas.`,
  },
  {
    title: 'Pagas solo la primera cuota',
    text: `Metes tu tarjeta y se cobra la primera cuota, con un cargo de ${FINANCING_FEE_LABEL}. Antes de aceptar ves todas las fechas e importes.`,
  },
  {
    title: 'Vienes a tatuarte',
    text: `Con la primera cuota la financiación queda aprobada. ${FINANCING_PROVIDER} nos paga el tatuaje y tú pagas el resto mes a mes.`,
  },
] as const;

export const FINANCING_FAQS = [
  {
    question: '¿Se puede financiar un tatuaje en Madrid?',
    answer: `Sí. En Saints & Sinners puedes pagar tu tatuaje en 3 o 4 cuotas mensuales con ${FINANCING_PROVIDER}. Pagas la primera cuota al aceptar y el resto mes a mes, mientras ya llevas el tatuaje puesto.`,
  },
  {
    question: '¿Cuánto cuesta financiar un tatuaje?',
    answer: `La primera cuota incluye un cargo de entre ${FINANCING_FEE.min} y ${FINANCING_FEE.max} €. Es el único extra: el resto de cuotas son el precio del tatuaje dividido entre 3 o 4, sin intereses añadidos.`,
  },
  {
    question: '¿Tengo que pagar señal si financio el tatuaje?',
    answer: 'No. Con la primera cuota pagada la financiación queda aprobada y puedes venir a tatuarte; no hace falta dejar una señal aparte.',
  },
  {
    question: '¿Cómo pido la financiación?',
    answer: `Pide presupuesto por WhatsApp y dinos que lo quieres financiar. Te enviamos un enlace por SMS, entras en ${FINANCING_PROVIDER}, metes tus datos y tu tarjeta, y eliges 3 o 4 cuotas.`,
  },
  {
    question: '¿Sabré cuánto y cuándo pago antes de aceptar?',
    answer: `Sí. ${FINANCING_PROVIDER} te enseña el importe y la fecha de cada cuota antes de que aceptes. Si no te encaja, no aceptas y no se cobra nada.`,
  },
  {
    question: `¿Necesito tener cuenta en ${FINANCING_PROVIDER}?`,
    answer: 'La creas en el momento desde el enlace que te mandamos, en unos minutos. Si ya tienes cuenta, entras con ella.',
  },
  {
    question: '¿Puedo financiar una manga o una espalda?',
    answer:
      'Sí, la financiación está pensada justo para piezas grandes que no quieres pagar de golpe. Te damos el presupuesto cerrado y lo repartes en 3 o 4 meses.',
  },
] as const;

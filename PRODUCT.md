# Product

<!-- impeccable:product-schema 1 -->

## Platform

web

## Users

Gente de Madrid que busca estudio de tatuajes o piercing y decide desde el móvil, casi siempre llegando desde Google o Instagram. La página de financiación se dirige sobre todo a quien quiere una pieza grande (manga, espalda, proyecto a medida) y no puede o no quiere pagarla de golpe.

## Product Purpose

Web comercial de Saints & Sinners Tattoo (Ciudad Lineal, Madrid, desde 2008). Su trabajo es convertir búsquedas locales en conversaciones por WhatsApp o solicitudes de cita. Éxito = clic en WhatsApp, llamada o formulario de reserva.

## Positioning

Estudio veterano especializado en realismo y black and grey, con diseño incluido y presupuesto cerrado antes de empezar. Pocos estudios de Madrid ofrecen financiar el tatuaje; Saints & Sinners sí, con Scalapay.

## Capabilities and Constraints

- Precios en `lib/services.ts` (tatuajes desde 70 €, piercing desde 30 €). Señal de reserva en `DEPOSIT`.
- Financiación con Scalapay (confirmado por el estudio, 2026-12-14):
  - El estudio envía un enlace por SMS; el cliente crea o usa su cuenta de Scalapay y mete su tarjeta.
  - Se paga en 3 o 4 cuotas, a elección del cliente.
  - La primera cuota se cobra al aceptar e incluye un cargo de entre 8 y 10 €; el resto de cuotas son el importe dividido, sin extras.
  - Con la primera cuota pagada la financiación queda aprobada y el cliente puede tatuarse; no hace falta señal aparte.
  - Antes de aceptar, Scalapay muestra fechas e importes de cada cuota.
  - Importe mínimo/máximo: no confirmado. No publicar cifras.
- SEO local: cada página comercial tiene metadata con `buildMetadata`, versión Markdown en `lib/page-content.ts`, entrada en `app/sitemap.ts` y JSON-LD.

## Brand Commitments

- Nombre: Saints & Sinners Tattoo Madrid. Voz: tuteo, frases cortas, directa, sin promesas infladas.
- Logo en `public/images/logo-gamboa.png`.

## Evidence on Hand

- Portfolio real en `lib/portfolio.ts`; ofertas en `lib/promos.ts`; reseñas solo enlazadas a Google (no hay cifras de valoración verificadas: no inventarlas).
- No hay testimonios escritos de clientes que hayan financiado: no inventarlos.

## Product Principles

1. Solo hechos verificables: nada de cifras, reseñas o condiciones inventadas.
2. Transparencia en el dinero: precio, señal y costes de financiación dichos claramente.
3. Una acción principal por página: WhatsApp.
4. Móvil primero: la mayoría llega desde el teléfono.

# MASTER.md — Documento Maestro del Proyecto

> **Producto (codename `resena`):** SaaS chileno de generación de reseñas Google para pymes.
> **Repo:** `git@github.com:Cryptobal/resenalo.git`
> **Este documento es la fuente de verdad del proyecto.** Vive en la raíz del repo y en el Proyecto de Claude. Toda sesión de Claude Code debe leerlo antes de trabajar y actualizar las secciones §13 (Estado actual) y §14 (Changelog) al terminar cada tarea.

---

## 1. Visión y modelo de negocio

**Qué hace:** convierte ventas y visitas reales en reseñas Google, automáticamente. Cada venta online dispara una invitación por email (luego WhatsApp); cada cliente en un local físico puede dejar reseña con un tap en una placa NFC/QR. El comercio ve todo en un panel: invitaciones, clicks, reseñas nuevas, y (fase 3) responde reseñas con IA.

**Por qué existe (validación):**
- El modelo está probado afuera: Podium pasó de US$12M ARR (2017) a US$389M ARR (2023) con planes de US$99–449/mes. En Shopify, Reputon monetiza el nicho exacto (email post-compra → reseña Google) con ~1.500 valoraciones y nota 4.8.
- En Chile **no existe un SaaS local equivalente**: solo agencias manuales, vendedores de placas NFC de pago único (ReseñaFacil, Reseñame) y RAY (argentino, solo enterprise multi-sucursal). Hueco: self-service, en CLP, con WhatsApp y soporte local.
- Mercado: 759.320 pymes activas en Chile (Banco Central, may-2025) + ~2M microemprendedores.
- Captación: **outbound y canales de distribución, no SEO** ("reputación online" ≈ 110 búsquedas/mes en CL). Los App Stores de Jumpseller/Shopify son el canal autónomo: el cliente te encuentra e instalar = integrar.

**Modelo:** suscripción mensual. Margen bruto >90% (costos: hosting, email, WhatsApp). Riesgo principal: churn pyme (3–5%/mes) → mitigar con reporte de valor mensual automático y placa física incluida en plan anual (ancla).

## 2. Segmentos y propuesta de valor

| Segmento | Gatillo de reseña | Canal | Fase |
|---|---|---|---|
| **Tienda online** (Jumpseller, Shopify, luego cualquiera) | Pedido entregado → invitación automática | Email (→WhatsApp F4) | F1–F2 |
| **Local físico** (restaurante, clínica, taller, retail) | Cliente presente → placa NFC/QR | Tap/scan + WhatsApp | F3 |

Un mismo motor sirve a ambos: lo único que cambia es **cómo entra el contacto** (webhook, CSV, BCC, tap) y **el canal de salida**.

**Advertencia de elegibilidad:** una reseña Google requiere perfil de Google Business Profile, y GBP exige contacto presencial con clientes (local, showroom o retiro en tienda). E-commerce puro sin retiro **no califica para GBP** → para ellos el producto ofrece reseñas en la página de Facebook o widget de testimonios propios (F4). Detectarlo en onboarding.

## 3. Roadmap por etapas

> Principio: **el motor primero, los conectores después.** Los conectores (Jumpseller/Shopify) no sirven de nada sin motor de envío, panel y billing. Y los trámites externos lentos se inician el **día 1**, en paralelo (ver §8).

### F0 — Fundaciones (semana 1)
- Monorepo, CI, deploy en Vercel, Prisma schema completo (§5), Auth.js v5 (email magic link + Google), onboarding de Organization, páginas públicas base.
- Trámites día 1: cuenta Shopify Partners, solicitud de acceso a Google Business Profile API, cuenta Flow, dominio + DNS de Resend, inicio verificación Meta Business (WABA).
- **Criterio de salida:** deploy productivo con signup/login funcionando y schema migrado.

### F1 — Motor de invitaciones (semanas 2–3) → MVP vendible
- Link de opinión `/r/[slug]` por comercio (redirige al formulario de reseña Google vía `placeId`), con canal de feedback privado visible pero **sin filtro previo por estrellas** (cumplimiento §9).
- Ingesta manual y por CSV de contactos/ventas.
- Motor de envío: plantillas ES, programación (venta + N días), 1 recordatorio, opt-out en cada correo, supresiones (§6).
- Panel: invitaciones enviadas, clicks, evolución de nº de reseñas y rating (scraping ligero del perfil público o entrada manual hasta F3).
- Billing: trial 14 días sin tarjeta → Flow (CLP).
- **Criterio de salida:** un comercio real sube un CSV y genera reseñas nuevas medibles, y puede pagar.

### F2 — Conectores e-commerce (semanas 3–6)
- **Jumpseller primero** (nicho virgen, proceso liviano): app OAuth2 + webhook de pedido pagado/enviado → SaleEvent → invitación automática. Coordinar publicación en su galería.
- **Shopify**: app con template oficial (webhooks GDPR y Billing resueltos), embebida con App Bridge, cobro por Shopify Billing (USD). **Enviar a revisión apenas funcione** (demora 1–4 semanas con iteraciones); ficha en español + inglés.
- **Correo BCC de ingesta** (conector universal): dirección única `ventas+{org}@in.dominio.cl`; la tienda agrega BCC a su mail de confirmación; parser extrae email del cliente → invitación. Cubre WooCommerce/Tiendanube/a medida sin desarrollar plugins.
- **Criterio de salida:** instalación end-to-end en una tienda Jumpseller real sin tocar código; app Shopify en revisión; BCC funcionando con al menos 1 tienda.

### F3 — Canal físico + Google Business (semanas 6–9)
- Conexión GBP por OAuth del cliente (requiere acceso a la API aprobado, pedido en F0): importar reseñas, detectar nuevas, atribuir conversiones, y **responder desde el panel** (manual + borrador IA).
- Placas NFC/QR: placas NTAG genéricas grabadas con `/r/[slug]?src=nfc`, tracking de scans, kit de mesa/mostrador. Incluida en plan anual.
- Alertas (email/WhatsApp al dueño) por reseña nueva ≤3★.
- **Criterio de salida:** un local físico conecta su GBP, recibe la placa, ve reseñas entrar y responde con IA.

### F4 — Growth (desde semana 9)
- WhatsApp como canal de invitación (WABA aprobada en F0; plantillas HSM).
- Widget de reseñas embebible para el sitio del cliente; reporte mensual automático (el arma anti-churn); multi-local; referidos; conector Bsale (boleta = gatillo universal chileno); plugin WooCommerce si el BCC muestra demanda.

## 4. Arquitectura técnica

**Stack:** Next.js 15 (App Router) + TypeScript + Prisma + Neon PostgreSQL + Tailwind + shadcn/ui + Auth.js v5 + Vercel. Email: Resend. Pagos: Flow (CLP) y Shopify Billing (USD). IA (respuestas F3): Claude API.

**Estructura (monorepo pnpm):**
```
/app             → Next.js 15 App Router (panel, páginas públicas, API). Vive en la raíz porque el proyecto Vercel está ligado al repo root (`rootDirectory` no es una key válida de vercel.json).
/apps/shopify    → App Shopify (F2, template oficial): OAuth, webhooks GDPR, Billing, UI embebida mínima
/packages/db     → Prisma schema + client (compartido)
/packages/core   → Lógica de dominio: scheduling, supresiones, plantillas, ingesta (testeada)
```
Justificación: el template oficial de Shopify reduce drásticamente la fricción de la revisión; el resto vive en una sola app Next. Dos proyectos Vercel, un repo.

**Scheduling de envíos:** Vercel Cron cada 10 min procesa `ReviewRequest` con `scheduledAt <= now()` y `status = SCHEDULED`. Simple, testeable, sin dependencias. (Upgrade opcional futuro: QStash.)

**Idempotencia:** todo webhook se registra en `WebhookEvent` con unique `(source, externalId)` antes de procesarse. Reintentos seguros.

**Multi-tenant:** por `organizationId` en cada tabla; verificación de pertenencia en cada query (helper único `getOrgOrThrow`). Sin subdominios en v1.

**Diseño — fuente de verdad visual:** el mockup vive en Claude Design, proyecto «Reseñalo» (`Resenalo.dc.html`), 7 pantallas: dashboard, reseñas, invitaciones, placa QR, configuración, página pública `/r/` (móvil) y onboarding de 3 pasos. Link de solo lectura (muestra siempre la última versión): https://claude.ai/design/p/5b1dfe33-5ef1-4660-9fc6-1874f1edfb0d?file=Resenalo.dc.html&via=share — La implementación en F1 debe ser **copia fiel** de este diseño; todo cambio visual se decide primero en Claude Design y luego se refleja en código.

## 5. Modelo de datos (Prisma, resumen)

```
Organization  id, name, slug, country, segment(ONLINE|PHYSICAL|BOTH), trialEndsAt
User / Membership(role OWNER|ADMIN|MEMBER)
Location      orgId, name, googlePlaceId?, gbpAccountId?, reviewUrl, isDefault
Connection    orgId, type(JUMPSELLER|SHOPIFY|EMAIL_BCC|CSV|API), status, credentials(cifradas), shopDomain?
Contact       orgId, email?, phone?, name?, optedOutAt?, lastRequestedAt?
SaleEvent     orgId, connectionId, externalOrderId, amount?, fulfilledAt, contactId
ReviewRequest orgId, contactId, locationId, channel(EMAIL|WHATSAPP), status(SCHEDULED|SENT|CLICKED|COMPLETED|SUPPRESSED|FAILED), scheduledAt, sentAt?, clickedAt?, reminderAt?, reminderSentAt?
MessageTemplate orgId, kind(INVITE|REMINDER), subject, body, locale
Review        orgId, locationId, source(GBP), externalId, rating, text?, author, publishedAt, reply?, repliedAt?, aiDraft?
Subscription  orgId, provider(FLOW|SHOPIFY), plan, status, currentPeriodEnd
WebhookEvent  source, externalId @@unique, payload, receivedAt, processedAt?, error?
NfcAsset      orgId, locationId, code, kind(QR|NFC), scans
```

## 6. Reglas del motor de invitaciones

1. Enviar **1–3 días después de la entrega** (configurable; default +2 días).
2. Máximo **1 invitación + 1 recordatorio** (+5 días si no hubo click) por venta.
3. **Supresiones:** contacto con opt-out; contacto invitado en los últimos 30 días; contacto que ya dejó reseña (detectable desde F3).
4. Opt-out de 1 click en todo correo; dominio con SPF/DKIM/DMARC (Resend).
5. Remitente = nombre de la tienda; responder-a = correo del comercio.

## 7. Flujo core (online)

```
Webhook pedido enviado (Jumpseller/Shopify/BCC)
 → WebhookEvent (idempotencia) → upsert Contact → SaleEvent
 → si pasa supresiones: ReviewRequest SCHEDULED (fulfilledAt + 2d)
 → cron: envía email (Resend) → SENT
 → click: /r/[slug] (track) → redirect a formulario de reseña Google
 → sin click a +5d: recordatorio → sin respuesta: cierre
```

## 8. Trámites externos — iniciar día 1

| Trámite | Lead time | Bloquea |
|---|---|---|
| Cuenta Shopify Partners | Inmediato | F2 |
| Revisión app Shopify App Store | 1–4 semanas + iteraciones | Distribución F2 |
| Acceso Google Business Profile API (formulario) | Días–semanas | F3 |
| Verificación Meta Business + WABA | 1–2 semanas | F4 |
| Cuenta Flow productiva | Días | Cobro F1 |
| Dominio + DNS Resend | Horas | Envíos F1 |
| Registro app en panel Jumpseller + contacto galería | Días | F2 |

## 9. Cumplimiento (innegociable)

- **Google:** prohibido el *review gating* (filtrar por sentimiento antes de mandar a Google) y prohibido incentivar reseñas. Nuestra página `/r/` ofrece un CTA único a Google + canal de feedback privado **no condicionante**. Esto es ventaja defensiva: competidores que filtran negativos arriesgan sanción.
- **Datos personales (Ley 19.628 → 21.719):** base de licitud = interés legítimo/relación contractual del comercio; DPA con cada cliente; opt-out inmediato; minimización (solo email/nombre/teléfono). Sinergia directa con Rastro.
- **Shopify:** webhooks GDPR obligatorios (`customers/data_request`, `customers/redact`, `shop/redact`).
- Todo correo con identificación del remitente y baja de 1 click.

## 10. Monetización (hipótesis a validar)

| Plan | Precio | Incluye |
|---|---|---|
| Starter | CLP 19.990/mes | 1 local/tienda, 200 invitaciones/mes, email |
| Pro | CLP 39.990/mes | 500 invitaciones, WhatsApp (F4), respuestas IA (F3), widget |
| Multi-local | CLP 79.990/mes | Hasta 5 locales, reporte consolidado |
| Shopify (App Store) | USD 19 / 39 | Equivalentes, cobrados vía Shopify Billing |

Trial 14 días sin tarjeta. Placa NFC incluida en plan anual. Ajustar tras primeros 20 clientes.

## 11. Métricas norte

- **Activación:** primera reseña nueva atribuible en ≤14 días desde el alta.
- Conversión invitación→click y click→reseña (proxy).
- MRR, churn mensual (<4%), instalaciones desde App Stores/mes.

## 12. Decisiones

**Tomadas:** monorepo pnpm con app Shopify separada (template oficial); cron+DB para scheduling; motor antes que conectores; Jumpseller antes que Shopify; email antes que WhatsApp; sin gating de estrellas; diseño base creado en Claude Design (acento verde `#16a34a`, estilo shadcn/ui).

**Abiertas:** nombre y dominio (candidatos: Reseñalo.cl, Resub.cl, CincoEstrellas.cl — decidir antes de F1 por el remitente de correos); precios finales; proveedor WhatsApp (Cloud API directa vs BSP); diseño de la placa física.

## 13. Estado actual  *(actualizar en cada sesión)*

- [x] Investigación de mercado y competencia (Chile, Shopify, Jumpseller)
- [x] Definición de producto, segmentos y roadmap (este documento)
- [x] Mockups UI en Claude Design (pendiente: quitar selector de estrellas de la página pública)
- [x] Repo GitHub creado (`Cryptobal/resenalo`)
- [x] F0 Fundaciones (código): monorepo pnpm (Next.js en la raíz, `packages/db`, `packages/core`; sin `apps/shopify`), schema Prisma §5 + migración inicial, Auth.js v5 (magic link Resend + Google), onboarding de Organization, CI (typecheck/lint/tests)
- [x] Neon: proyecto `resenalo` creado y migración `20260821120000_init` aplicada
- [x] F0 Deploy Vercel (repo): Next.js en la raíz + `vercel.json` (`framework: nextjs`). Dominio `www.resenalo.cl` en Vercel. Auth.js: Google OAuth es opcional (el login oculta el botón si faltan keys). Pendiente: `AUTH_SECRET` + `RESEND_API_KEY`/`AUTH_RESEND_KEY` en Vercel y DNS Resend (el dominio usa nameservers Cloudflare, no Vercel DNS).
- [ ] Trámites día 1 (§8) — los inicia el dueño, no el agente
- [ ] F1 · [ ] F2 · [ ] F3 · [ ] F4

**Próxima tarea:** `AUTH_SECRET` + `RESEND_API_KEY` en Vercel (production/preview) y registros DNS Resend en Cloudflare para `resenalo.cl`. No empezar F1 hasta signup/login en producción. Al partir F1, importar el diseño al repo vía MCP (§15.6).

## 14. Changelog

- **2026-08-21** — v1.0. Documento creado: visión, roadmap F0–F4, arquitectura, modelo de datos, cumplimiento, monetización. (Sesión de estrategia con Claude.)
- **2026-08-21** — v1.1. Mockups listos en Claude Design; se fija el diseño como fuente de verdad visual y el flujo de importación por MCP (§15.6).
- **2026-08-21** — v1.2. Link del diseño insertado; alcance del prototipo ampliado a 7 pantallas (sidebar completo navegable); repo `Cryptobal/resenalo` registrado.
- **2026-08-21** — v1.3. F0 Fundaciones en código: monorepo pnpm, Prisma/Neon (schema §5 + primera migración), Auth.js v5 (Resend + Google), onboarding de Organization, CI GitHub Actions. Deploy Vercel queda pendiente de importar el repo en el dashboard.
- **2026-08-22** — v1.4. Fix preview Vercel: Next.js pasa de `apps/web` a la raíz (el proyecto Vercel tiene Root Directory vacío y `rootDirectory` no es válido en vercel.json). El build ya no corre `prisma migrate deploy`.
- **2026-08-22** — v1.5. Google OAuth opcional en el login (solo magic link si faltan keys). Auth.js acepta `RESEND_API_KEY` además de `AUTH_RESEND_KEY`.

## 15. Convenciones para Claude Code

1. Leer este documento al inicio de cada sesión; trabajar solo dentro de la etapa activa.
2. Al cerrar una tarea: actualizar §13, agregar línea al §14 con fecha, correr `pnpm typecheck && pnpm test` y reportar el diff.
3. Conventional commits (`feat:`, `fix:`, `chore:`). Sin refactors fuera de alcance. Secretos solo en env.
4. La lógica de dominio va en `packages/core` con tests; las rutas son capas delgadas.
5. Si una decisión contradice este documento, detenerse y proponer el cambio aquí primero.
6. UI (F1): conectar Claude Design a Claude Code por MCP — `claude mcp add --scope user --transport http claude-design https://api.anthropic.com/v1/design/mcp` — e importar el proyecto «Reseñalo» al repo. Implementar copia fiel con Tailwind/shadcn; no inventar pantallas ni estilos.

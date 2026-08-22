# AGENTS.md

## Cursor Cloud specific instructions

### Estado del repositorio (importante)

Este repositorio **todavía no contiene código de aplicación**. El único archivo versionado es
[`MASTER.md`](./MASTER.md), que es la **fuente de verdad** del proyecto (visión, roadmap F0–F4,
arquitectura, modelo de datos Prisma, cumplimiento y convenciones). La fase **F0 (Fundaciones)**
aún no ha sido implementada, por lo que **no hay nada que instalar, lintear, testear, construir ni
ejecutar** por ahora.

No existe `package.json`, esquema Prisma, ni carpetas `apps/` o `packages/`. No intentes ejecutar
`pnpm dev`, `pnpm build`, migraciones ni servidores: fallarán porque el código no existe aún.

### Stack objetivo (cuando se implemente F0)

Según `MASTER.md` §4, el proyecto será un **monorepo pnpm**:

- `apps/web` — Next.js 15 (App Router) + TypeScript
- `apps/shopify` — App Shopify (template oficial)
- `packages/db` — Prisma schema + client (Neon PostgreSQL)
- `packages/core` — lógica de dominio con tests

Otros: Tailwind + shadcn/ui, Auth.js v5, Resend (email), Flow/Shopify Billing (pagos), Vercel (deploy).

### Comandos (una vez exista `package.json`)

- Instalar dependencias: `pnpm install` (Node y pnpm ya vienen preinstalados en el entorno: Node 22, pnpm 10).
- Verificación estándar del proyecto (convención de `MASTER.md` §15.2): `pnpm typecheck && pnpm test`.
- Dev server / build / lint: usar los scripts que se definan en `package.json` cuando F0 se scaffolde.

### Update script del entorno

El update script está protegido con una guarda: solo corre `pnpm install` **si existe
`package.json`**. Mientras el repo solo tenga `MASTER.md`, el script no hace nada (no-op seguro).
En cuanto F0 aterrice un `package.json`, el mismo script instalará dependencias automáticamente sin
necesidad de editarlo.

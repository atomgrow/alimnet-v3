# Alimnet (atomgrow/alimnet-v3)

Directorio de comercios y emprendimientos locales. Propiedad y administración: Atomgrow (Tomás, CEO).

## Stack
Next.js 16 (App Router), React 19, Supabase (auth, base, storage), Resend (mails), chatbot con Anthropic, Google Maps. Sitio en Vercel (se mantiene, pasa a titularidad de Atomgrow). No hay app nativa: lo móvil es la web responsive.

## Reglas
- Producción es `main` (alimnet.com). Todo desarrollo va en ramas. Nada se mergea a `main` sin autorización explícita de Tomás.
- Nunca poner claves en el código ni en documentos. Si aparece una, avisar. (Hoy hay una clave anon de Supabase por defecto en `src/lib/supabase.ts`: pendiente de sacar.)
- No enviar mails ni publicar nada sin aprobación de Tomás.
- Cambios chicos, uno por vez, con una línea de resumen para Tomás. Español claro, breve, sin jerga.
- El permiso de admin es `profiles.role = 'admin'` en Supabase, no el email.

## Roles
- Atilio (asistente de Tomás): no escribe código. Abre issues en GitHub con etiqueta `pedido-ceo`. Ver `docs/agentes/atilio.md`.
- CTO: la sesión de Claude Code sobre este repo. Toma pedidos, planifica, delega, revisa.
- Agente Web: subagente (`.claude/agents/web.md`). Único subagente por ahora.

## Cómo se prueba
- `npm run lint`, `npx tsc --noEmit`, `npm run build`.
- Probar con un usuario de prueba antes de pedir revisión.

## Cómo se despliega
- Push a rama, abrir PR, Tomás aprueba. `main` despliega a producción en Vercel.

## Riesgos conocidos
- RLS de `merchants`, `contact_messages` y `validations` pendiente de revisar.
- Pagos (Stripe, Mercado Pago) simulados: se sacan por ahora (`src/app/api/donations/*`).

## Plan
Ver `docs/PLAN.md` (migración a Atomgrow, orden de infraestructura).

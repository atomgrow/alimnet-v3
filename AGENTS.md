# Instrucciones para Codex (desarrollo de Alimnet)

Leé `CLAUDE.md` primero: contexto, stack y reglas. Acá solo lo específico de tu rol.

## Tu rol
Desarrollás. Claude define las tareas y audita tu trabajo; Tomás aprueba el merge.

## Reglas
- Una tarea por rama (`codex/<tema>`). Nunca commitees en `main` ni mergees.
- Abrí PR con: qué cambiaste, cómo lo probaste, qué no probaste.
- Cambios chicos y dentro del alcance pedido. Si ves otro problema, anotalo en el PR sin arreglarlo.
- Nunca pongas claves en código ni docs. No toques `.env*`.
- Antes de pedir revisión: `npx tsc --noEmit`, `npm run lint`, `npm run build`.
- Toda migración en `supabase/migrations/`, con RLS revisada.
- No envíes mails ni publiques nada.

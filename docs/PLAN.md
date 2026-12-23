# Plan de migración de Alimnet a Atomgrow

Alcance: titularidad de las cuentas de servicio (no los usuarios finales de Alimnet). Git ya está en Atomgrow.

## Estado de partida (2026-12-04)

- Dominio `alimnet.com`: registrado en Hostinger, vence 2028-11/12, renovación 124.197 ARS/año. DNS hoy en Vercel (`ns1/ns2.vercel-dns.com`).
- Hostinger Premium Web Hosting: prueba gratuita sin uso real, se cancela (vencía 2026-12-05).
- Correo `info@alimnet.com`: Hostinger Starter Business Email (prueba), vence 2027-03-29, 17.988 ARS. Casi vacío (221 KB).
- `info@alimnet.com` es crítico: recibe avisos de la app (soporte, comercios, donaciones), figura en la web y es el login admin (`src/app/login/page.tsx`).
- Servicios: Supabase, Vercel, Resend, Anthropic, Google Cloud (Maps), Stripe, MercadoPago.

## Decisiones (2026-12-04)

- **Dueño de todas las cuentas de servicio:** `atomgrow.net@gmail.com` (proveedores, pagos, facturación). Cuentas actuales: `tomasvukojicic@gmail.com` y/o `tomyvuko` (a confirmar en cada servicio).
- **Admin de la app:** `tomas@atomgrow.net` (correo profesional/comercial). El permiso real es `profiles.role = 'admin'` en Supabase.
- **Vercel se mantiene**, solo cambia de dueño (a Atomgrow). Se evalúa salir más adelante.
- `info@alimnet.com` pasa a ser solo alias de contacto, reenviado a `tomas@atomgrow.net`.

## Orden

Hoy (urgente):
1. **Hostinger: cancelar Premium Web Hosting** (Facturación → Suscripciones → Cancelar suscripción). La prueba vence 2026-12-05. No toca dominio ni correo.
2. **Reenvío de `info@alimnet.com` a `tomas@atomgrow.net` desde Hostinger** (hPanel → Emails → Reenvíos) y rescatar el mail del comercio del 3 de diciembre desde el webmail.

Cuenta de Hostinger:
3. **Mover la cuenta personal de Hostinger a `atomgrow.net@gmail.com`** (hoy: `tomasvukojicic@gmail.com`). Cambiar el email de la cuenta, el contacto del dominio (Propiedad del dominio) y activar 2FA. Va antes de transferir el dominio, porque el código de autorización llega por mail. (Se asume `atomgrow.net@gmail.com`; el mensaje decía `alimnet.net@gmail.com`: confirmar.)

DNS y correo:
4. **Cloudflare (cuenta `atomgrow.net@gmail.com`, 2FA).** Agregar `alimnet.com` plan Free. Copiar todos los registros (sitio en Vercel, Resend SPF/DKIM, MX, Google). Revisar con Claude antes de seguir.
5. **Cambiar nameservers en Hostinger** a los de Cloudflare. Verificar sitio y mails de Resend.
6. **Email Routing:** `info@alimnet.com` a `tomas@atomgrow.net`. Verificar y probar con un mail externo. Gmail: "Enviar como" `info@`. Después desactivar la renovación del Email de Hostinger (vence 2027-03-29). Si falla algo, se mantiene Hostinger hasta marzo 2027.

Control del código:
7. **GitHub: proteger `main`** (PR obligatorio).
8. **Admin en Supabase:** crear usuario `tomas@atomgrow.net` y poner `role = 'admin'` en `profiles`. Probar login y `/admin`. Luego quitar `info@alimnet.com` de `ADMIN_EMAILS` en `src/app/login/page.tsx`.

Titularidad (una por vez, verificando después de cada una; invitar como propietario, verificar, recién después quitar la cuenta vieja):
9. **Supabase:** organización Atomgrow y transferir el proyecto.
10. **Vercel:** equipo Atomgrow y transferir el proyecto (no se sale de Vercel por ahora). Verificar variables de entorno y dominio.
11. **Resend:** cuenta Atomgrow, re-verificar dominio.
12. **Anthropic y Google Cloud (Maps):** crear/transferir bajo Atomgrow, ajustar restricciones de dominio.

Código (en ramas, con Codex desarrollando y Claude auditando):
13. **Quitar pagos (Stripe y MercadoPago)** de la web: HECHO en rama (flag `PAYMENTS_ENABLED`, apagado por defecto; `/sostener` muestra aviso y las rutas `donations/*` responden 503). Falta desactivar los webhooks en los paneles de Stripe y MercadoPago. Para reactivar: `NEXT_PUBLIC_PAYMENTS_ENABLED=true`.
14. **Quitar `@vercel/analytics` y `@vercel/speed-insights`** si se decide salir de Vercel (por ahora se mantienen).

Cierre:
15. **Rotar claves.** La clave por defecto de Supabase ya se sacó de `src/lib/supabase.ts` (HECHO en rama): antes de mergear, confirmar que `NEXT_PUBLIC_SUPABASE_URL` y `NEXT_PUBLIC_SUPABASE_ANON_KEY` estén cargadas en Vercel, o el deploy falla. Además `src/lib/auth-utils.ts` tiene hardcodeado el nombre de cookie con el ref del proyecto Supabase (`keagrrvtzmsukcmzxqrl`): si algún día se crea un proyecto nuevo, cambiarlo. (`RESEND_API_KEY`, `ANTHROPIC_API_KEY`, Google Maps, Supabase) y actualizar el entorno de producción en el mismo momento. Quitar la clave por defecto de `src/lib/supabase.ts`.
16. **Transferir el dominio a Cloudflare Registrar** (sin apuro): desbloquear en Hostinger, pedir código, transferir. Suma 1 año al vencimiento actual.

## Seguimiento del brief de agentes

- Estructura de agentes: ver `CLAUDE.md`, `.claude/agents/web.md`, `docs/agentes/atilio.md`.
- Gmail: configurar "Enviar como" `info@alimnet.com` una vez activo Email Routing.
- Rotar claves al final, después de transferir cuentas (invitar como propietario, verificar, recién después quitar la cuenta vieja).
- Rama de desarrollo `v3-puliendo` mencionada en el brief: hoy el repo solo tiene `main`; las ramas se crean por tarea.

## Riesgos

- Concentrar todo en un solo Gmail: activar 2FA con llaves/app y definir un contacto de recuperación.
- Cambiar nameservers sin copiar todos los registros corta sitio o correo. Exportar la zona antes.
- Rotar claves exige actualizar el entorno de producción en el mismo momento.
- Admin login depende de `info@alimnet.com`: no tocar el correo sin probar la recuperación de clave.

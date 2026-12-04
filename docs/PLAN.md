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

1. **Hostinger: cancelar Premium Web Hosting.** No toca dominio ni correo. (Hecho o en curso.)
2. **DNS a Cloudflare (cuenta Atomgrow), sin transferir el dominio todavía.**
   - Agregar `alimnet.com` como zona, copiar todos los registros actuales (A/CNAME a Vercel, registros de Resend SPF/DKIM, MX).
   - Cambiar nameservers en Hostinger. Verificar que el sitio y los mails de Resend siguen funcionando.
3. **Email Routing: `info@alimnet.com` reenvía a `tomas@atomgrow.net`.** Gratis, sin migrar mails viejos.
   - Crear usuario `tomas@atomgrow.net` en Supabase Auth y ponerle `role = 'admin'` en `profiles`. Probar login y `/admin`. Luego quitar `info@alimnet.com` de `ADMIN_EMAILS` en `src/app/login/page.tsx`.
   - Después de verificar, desactivar la renovación de Hostinger Email (antes del 2027-03-29).
   - Si falla algo, se mantiene Hostinger hasta marzo 2027.
4. **Titularidad de cuentas de servicio** (una por vez, verificando después de cada una):
   - Supabase: transferir el proyecto a la organización de Atomgrow.
   - Resend: mover/recrear cuenta en Atomgrow, re-verificar dominio, rotar `RESEND_API_KEY`.
   - Anthropic: crear clave en la organización de Atomgrow, rotar `ANTHROPIC_API_KEY`.
   - Google Cloud: transferir el proyecto (Maps) o recrearlo, rotar `GOOGLE_MAPS_API_KEY` y `NEXT_PUBLIC_GOOGLE_MAPS_API_KEY`, ajustar restricciones de dominio.
5. **Quitar pagos (Stripe y MercadoPago) de la web, de forma temporal.**
   - Afecta solo `src/app/api/donations/*` y la UI de donaciones.
   - Ocultar la UI y deshabilitar las rutas, no borrar la lógica. Desactivar webhooks en cada panel.
   - Retirar `STRIPE_*` y `MERCADOPAGO_*` de las variables de entorno cuando esté verificado.
6. **Vercel: transferir el proyecto a la cuenta/equipo de Atomgrow** (no se sale de Vercel por ahora).
   - Verificar variables de entorno y dominio tras la transferencia.
   - Salir de Vercel (Cloudflare Workers con OpenNext) queda como evaluación futura.
7. **Transferir el dominio a Cloudflare Registrar.** Sin apuro: desbloquear en Hostinger, pedir código, transferir. Suma 1 año al vencimiento actual.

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

# Plan de migración de Alimnet a Atomgrow

Alcance: titularidad de las cuentas de servicio (no los usuarios finales de Alimnet). Git ya está en Atomgrow.

## Estado de partida (2026-12-04)

- Dominio `alimnet.com`: registrado en Hostinger, vence 2028-11/12, renovación 124.197 ARS/año. DNS hoy en Vercel (`ns1/ns2.vercel-dns.com`).
- Hostinger Premium Web Hosting: prueba gratuita sin uso real, se cancela (vencía 2026-12-05).
- Correo `info@alimnet.com`: Hostinger Starter Business Email (prueba), vence 2027-03-29, 17.988 ARS. Casi vacío (221 KB).
- `info@alimnet.com` es crítico: recibe avisos de la app (soporte, comercios, donaciones), figura en la web y es el login admin (`src/app/login/page.tsx`).
- Servicios: Supabase, Vercel, Resend, Anthropic, Google Cloud (Maps), Stripe, MercadoPago.

## Orden

1. **Hostinger: cancelar Premium Web Hosting.** No toca dominio ni correo. (Hecho o en curso.)
2. **DNS a Cloudflare (cuenta Atomgrow), sin transferir el dominio todavía.**
   - Agregar `alimnet.com` como zona, copiar todos los registros actuales (A/CNAME a Vercel, registros de Resend SPF/DKIM, MX).
   - Cambiar nameservers en Hostinger. Verificar que el sitio y los mails de Resend siguen funcionando.
3. **Email Routing: `info@alimnet.com` reenvía a `tomas@atomgrow.net`.** Gratis, sin migrar mails viejos.
   - Probar recibiendo un mail y el flujo de recuperación de clave del admin.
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
6. **Sacar Vercel.**
   - Decisión pendiente: dónde corre el sitio (Next.js 16 con API routes). Opciones: Cloudflare Workers (OpenNext, requiere pruebas) o Vercel bajo el equipo de Atomgrow como paso intermedio.
   - Quitar `@vercel/analytics` y `@vercel/speed-insights`.
   - Migrar variables de entorno y actualizar `NEXT_PUBLIC_APP_URL`.
7. **Transferir el dominio a Cloudflare Registrar.** Sin apuro: desbloquear en Hostinger, pedir código, transferir. Suma 1 año al vencimiento actual.

## Riesgos

- Cambiar nameservers sin copiar todos los registros corta sitio o correo. Exportar la zona antes.
- Rotar claves exige actualizar el entorno de producción en el mismo momento.
- Admin login depende de `info@alimnet.com`: no tocar el correo sin probar la recuperación de clave.

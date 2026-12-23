// Pagos (Stripe y Mercado Pago) deshabilitados temporalmente.
// Para reactivarlos: NEXT_PUBLIC_PAYMENTS_ENABLED=true y volver a cargar las claves del proveedor.
export const PAYMENTS_ENABLED = process.env.NEXT_PUBLIC_PAYMENTS_ENABLED === 'true';

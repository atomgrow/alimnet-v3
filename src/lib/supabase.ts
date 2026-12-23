import { createClient } from '@supabase/supabase-js'

const supabaseUrl = process.env.NEXT_PUBLIC_SUPABASE_URL
const supabaseAnonKey = process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY

if (!supabaseUrl || !supabaseAnonKey) {
    throw new Error('Faltan NEXT_PUBLIC_SUPABASE_URL o NEXT_PUBLIC_SUPABASE_ANON_KEY en las variables de entorno.')
}

// Cliente estándar para uso en la web (solo lectura pública por defecto)
export const supabase = createClient(supabaseUrl, supabaseAnonKey, {
    auth: {
        persistSession: true,
        autoRefreshToken: true,
        detectSessionInUrl: true,
        storageKey: 'alimnet-v3-session',
        storage: typeof window !== 'undefined' ? window.localStorage : undefined
    }
})

// getAdminClient() SOLO debe usarse desde Server Components o API Routes.
// NUNCA desde archivos con 'use client'.
export const getAdminClient = () => {
    if (typeof window !== 'undefined') {
        throw new Error('[SECURITY] getAdminClient() no puede ser llamado desde el cliente');
    }
    const serviceRoleKey = process.env.SUPABASE_SERVICE_ROLE_KEY;
    if (!serviceRoleKey || serviceRoleKey === 'placeholder') {
        console.error('⚠️ [SECURITY] SUPABASE_SERVICE_ROLE_KEY no está configurada. Las operaciones administrativas fallarán.');
        // No lanzamos para no romper el build, pero el cliente no funcionará realmente
        return createClient(supabaseUrl, 'missing-key');
    }
    return createClient(supabaseUrl, serviceRoleKey, {
        auth: {
            autoRefreshToken: false,
            persistSession: false
        }
    })
}

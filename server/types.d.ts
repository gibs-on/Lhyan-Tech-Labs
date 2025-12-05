// server/types.d.ts
// Supabase generated types (assuming you have a types.ts generated from Supabase)
import type { Database } from '../app/types/database.types'

declare module '#supabase/server' {
  interface SupabaseClient {
    from: <T extends keyof Database['public']['Tables']>(
      table: T,
    ) => SupabaseQueryBuilder<Database['public']['Tables'][T]['Row'], Database['public']['Tables'][T]['Insert'], Database['public']['Tables'][T]['Update']>
  }
} // Adjust path as needed

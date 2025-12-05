export type Json
  = | string
    | number
    | boolean
    | null
    | { [key: string]: Json | undefined }
    | Json[]

export interface Database {
  public: {
    Tables: {
      services: {
        Row: {
          id: number
          slug: string
          name: string
          description: string | null
          price_kes: number
          duration_days: number | null
          max_active_projects: number | null
          accepting_projects: boolean
          next_available_date: string | null
          deliverables: Json | null
          timeline: Json | null
          faqs: Json | null
          portfolio: Json | null
          icon: string | null // Added icon field
          created_at: string
          updated_at: string
        }
        Insert: {
          id?: number
          slug: string
          name: string
          description?: string | null
          price_kes: number
          duration_days?: number | null
          max_active_projects?: number | null
          accepting_projects?: boolean
          next_available_date?: string | null
          deliverables?: Json | null
          timeline?: Json | null
          faqs?: Json | null
          portfolio?: Json | null
          icon?: string | null // Added icon field
          created_at?: string
          updated_at?: string
        }
        Update: {
          id?: number
          slug?: string
          name?: string
          description?: string | null
          price_kes?: number
          duration_days?: number | null
          max_active_projects?: number | null
          accepting_projects?: boolean
          next_available_date?: string | null
          deliverables?: Json | null
          timeline?: Json | null
          faqs?: Json | null
          portfolio?: Json | null
          icon?: string | null // Added icon field
          created_at?: string
          updated_at?: string
        }
        Relationships: []
      }
      orders: {
        Row: {
          id: number
          service_id: number
          client_id: string | null
          client_name: string
          client_email: string
          client_phone: string
          details: Json | null
          attachments: Json | null
          status: Database['public']['Enums']['order_status']
          total_amount_kes: number
          deposit_amount_kes: number
          tx_ref: string | null
          checkoutRequestID: string | null
          payment_gateway: string | null
          created_at: string
          updated_at: string
        }
        Insert: {
          id?: number
          service_id: number
          client_id?: string | null
          client_name: string
          client_email: string
          client_phone: string
          details?: Json | null
          attachments?: Json | null
          status?: Database['public']['Enums']['order_status']
          total_amount_kes: number
          deposit_amount_kes: number
          tx_ref?: string | null
          checkoutRequestID?: string | null
          payment_gateway?: string | null
          created_at?: string
          updated_at?: string
        }
        Update: {
          id?: number
          service_id?: number
          client_id?: string | null
          client_name?: string
          client_email?: string
          client_phone?: string
          details?: Json | null
          attachments?: Json | null
          status?: Database['public']['Enums']['order_status']
          total_amount_kes?: number
          deposit_amount_kes?: number
          tx_ref?: string | null
          checkoutRequestID?: string | null
          payment_gateway?: string | null
          created_at?: string
          updated_at?: string
        }
        Relationships: [
          {
            foreignKeyName: 'orders_client_id_fkey'
            columns: ['client_id']
            isOneToOne: false
            referencedRelation: 'users'
            referencedColumns: ['id']
          },
          {
            foreignKeyName: 'orders_service_id_fkey'
            columns: ['service_id']
            isOneToOne: false
            referencedRelation: 'services'
            referencedColumns: ['id']
          },
        ]
      }
      contracts: {
        Row: {
          id: number
          order_id: number
          contract_url: string
          generated_at: string
          signed_at: string | null
          signed_by_client: boolean
          admin_notes: Json | null
          created_at: string
          updated_at: string
        }
        Insert: {
          id?: number
          order_id: number
          contract_url: string
          generated_at?: string
          signed_at?: string | null
          signed_by_client?: boolean
          admin_notes?: Json | null
          created_at?: string
          updated_at?: string
        }
        Update: {
          id?: number
          order_id?: number
          contract_url?: string
          generated_at?: string
          signed_at?: string | null
          signed_by_client?: boolean
          admin_notes?: Json | null
          created_at?: string
          updated_at?: string
        }
        Relationships: [
          {
            foreignKeyName: 'contracts_order_id_fkey'
            columns: ['order_id']
            isOneToOne: false
            referencedRelation: 'orders'
            referencedColumns: ['id']
          },
        ]
      }
      waitlist: {
        Row: {
          id: number
          service_id: number
          name: string
          email: string
          phone: string | null
          requested_at: string
          notified: boolean
          estimated_date: string | null
        }
        Insert: {
          id?: number
          service_id: number
          name: string
          email: string
          phone?: string | null
          requested_at?: string
          notified?: boolean
          estimated_date?: string | null
        }
        Update: {
          id?: number
          service_id?: number
          name?: string
          email?: string
          phone?: string | null
          requested_at?: string
          notified?: boolean
          estimated_date?: string | null
        }
        Relationships: [
          {
            foreignKeyName: 'waitlist_service_id_fkey'
            columns: ['service_id']
            isOneToOne: false
            referencedRelation: 'services'
            referencedColumns: ['id']
          },
        ]
      }
    }
    Views: {
      [_ in never]: never
    }
    Functions: {
      [_ in never]: never
    }
    Enums: {
      order_status:
        | 'pending_payment'
        | 'deposit_paid'
        | 'awaiting_signed_contract'
        | 'accepted'
        | 'rejected'
        | 'canceled'
    }
    CompositeTypes: {
      [_ in never]: never
    }
  }
}

type PublicSchema = Database[Extract<keyof Database, 'public'>]

export type Tables<
  PublicTableNameOrOptions extends
  | keyof PublicSchema['Tables']
  | { schema: keyof Database },
  TableName extends PublicTableNameOrOptions extends { schema: keyof Database }
    ? keyof Database[PublicTableNameOrOptions['schema']]['Tables']
    : never = never,
> = PublicTableNameOrOptions extends { schema: keyof Database }
  ? Database[PublicTableNameOrOptions['schema']]['Tables'][TableName]['Row']
  : PublicTableNameOrOptions extends keyof PublicSchema['Tables']
    ? PublicSchema['Tables'][PublicTableNameOrOptions] extends { Row: infer R } ? R : never
    : never

export type TablesInsert<
  PublicTableNameOrOptions extends
  | keyof PublicSchema['Tables']
  | { schema: keyof Database },
  TableName extends PublicTableNameOrOptions extends { schema: keyof Database }
    ? keyof Database[PublicTableNameOrOptions['schema']]['Tables']
    : never = never,
> = PublicTableNameOrOptions extends { schema: keyof Database }
  ? Database[PublicTableNameOrOptions['schema']]['Tables'][TableName]['Insert']
  : PublicTableNameOrOptions extends keyof PublicSchema['Tables']
    ? (PublicSchema['Tables'][PublicTableNameOrOptions] extends { Insert: infer I } ? I : never)
    : never

export type TablesUpdate<
  PublicTableNameOrOptions extends
  | keyof PublicSchema['Tables']
  | { schema: keyof Database },
  TableName extends PublicTableNameOrOptions extends { schema: keyof Database }
    ? keyof Database[PublicTableNameOrOptions['schema']]['Tables']
    : never = never,
> = PublicTableNameOrOptions extends { schema: keyof Database }
  ? Database[PublicTableNameOrOptions['schema']]['Tables'][TableName]['Update']
  : PublicTableNameOrOptions extends keyof PublicSchema['Tables']
    ? (PublicSchema['Tables'][PublicTableNameOrOptions] extends { Update: infer U } ? U : never)
    : never

export type Enums<
  PublicEnumNameOrOptions extends
  | keyof PublicSchema['Enums']
  | { schema: keyof Database },
  EnumName extends PublicEnumNameOrOptions extends { schema: keyof Database }
    ? keyof Database[PublicEnumNameOrOptions['schema']]['Enums']
    : never = never,
> = PublicEnumNameOrOptions extends { schema: keyof Database }
  ? Database[PublicEnumNameOrOptions['schema']]['Enums'][EnumName]
  : PublicEnumNameOrOptions extends keyof PublicSchema['Enums']
    ? PublicSchema['Enums'][PublicEnumNameOrOptions]
    : never

import { createClient } from '@supabase/supabase-js'

const supabaseUrl = import.meta.env.VITE_SUPABASE_URL || 'https://your-project.supabase.co'
const supabaseAnonKey = import.meta.env.VITE_SUPABASE_ANON_KEY || 'your-anon-key'

export const supabase = createClient(supabaseUrl, supabaseAnonKey)

// Database types
export interface Database {
  public: {
    Tables: {
      profiles: {
        Row: {
          id: string
          created_at: string
          email: string
          first_name: string | null
          last_name: string | null
          company: string | null
          role: string
          avatar_url: string | null
        }
        Insert: {
          id: string
          created_at?: string
          email: string
          first_name?: string | null
          last_name?: string | null
          company?: string | null
          role?: string
          avatar_url?: string | null
        }
        Update: {
          id?: string
          created_at?: string
          email?: string
          first_name?: string | null
          last_name?: string | null
          company?: string | null
          role?: string
          avatar_url?: string | null
        }
      }
      analytics_data: {
        Row: {
          id: string
          client_id: string
          created_at: string
          metric_type: string
          value: number
          date: string
          source: string | null
          metadata: Record<string, any> | null
        }
        Insert: {
          id?: string
          client_id: string
          created_at?: string
          metric_type: string
          value: number
          date: string
          source?: string | null
          metadata?: Record<string, any> | null
        }
        Update: {
          id?: string
          client_id?: string
          created_at?: string
          metric_type?: string
          value?: number
          date?: string
          source?: string | null
          metadata?: Record<string, any> | null
        }
      }
      clients: {
        Row: {
          id: string
          agency_id: string
          created_at: string
          updated_at: string
          name: string
          domain: string | null
          industry: string | null
          contact_email: string | null
          contact_phone: string | null
          status: string
        }
        Insert: {
          id?: string
          agency_id: string
          created_at?: string
          updated_at?: string
          name: string
          domain?: string | null
          industry?: string | null
          contact_email?: string | null
          contact_phone?: string | null
          status?: string
        }
        Update: {
          id?: string
          agency_id?: string
          created_at?: string
          updated_at?: string
          name?: string
          domain?: string | null
          industry?: string | null
          contact_email?: string | null
          contact_phone?: string | null
          status?: string
        }
      }
      subscriptions: {
        Row: {
          id: string
          user_id: string
          stripe_customer_id: string | null
          stripe_subscription_id: string | null
          stripe_price_id: string | null
          plan_name: string
          status: string
          current_period_start: string | null
          current_period_end: string | null
          cancel_at_period_end: boolean
          trial_end: string | null
          created_at: string
          updated_at: string
        }
        Insert: {
          id?: string
          user_id: string
          stripe_customer_id?: string | null
          stripe_subscription_id?: string | null
          stripe_price_id?: string | null
          plan_name: string
          status?: string
          current_period_start?: string | null
          current_period_end?: string | null
          cancel_at_period_end?: boolean
          trial_end?: string | null
          created_at?: string
          updated_at?: string
        }
        Update: {
          id?: string
          user_id?: string
          stripe_customer_id?: string | null
          stripe_subscription_id?: string | null
          stripe_price_id?: string | null
          plan_name?: string
          status?: string
          current_period_start?: string | null
          current_period_end?: string | null
          cancel_at_period_end?: boolean
          trial_end?: string | null
          created_at?: string
          updated_at?: string
        }
      }
      payment_methods: {
        Row: {
          id: string
          user_id: string
          stripe_payment_method_id: string | null
          type: string | null
          card_brand: string | null
          card_last4: string | null
          is_default: boolean
          created_at: string
        }
        Insert: {
          id?: string
          user_id: string
          stripe_payment_method_id?: string | null
          type?: string | null
          card_brand?: string | null
          card_last4?: string | null
          is_default?: boolean
          created_at?: string
        }
        Update: {
          id?: string
          user_id?: string
          stripe_payment_method_id?: string | null
          type?: string | null
          card_brand?: string | null
          card_last4?: string | null
          is_default?: boolean
          created_at?: string
        }
      }
      invoices: {
        Row: {
          id: string
          user_id: string
          stripe_invoice_id: string | null
          subscription_id: string
          amount_paid: number | null
          amount_due: number | null
          currency: string
          status: string | null
          invoice_pdf: string | null
          period_start: string | null
          period_end: string | null
          created_at: string
        }
        Insert: {
          id?: string
          user_id: string
          stripe_invoice_id?: string | null
          subscription_id: string
          amount_paid?: number | null
          amount_due?: number | null
          currency?: string
          status?: string | null
          invoice_pdf?: string | null
          period_start?: string | null
          period_end?: string | null
          created_at?: string
        }
        Update: {
          id?: string
          user_id?: string
          stripe_invoice_id?: string | null
          subscription_id?: string
          amount_paid?: number | null
          amount_due?: number | null
          currency?: string
          status?: string | null
          invoice_pdf?: string | null
          period_start?: string | null
          period_end?: string | null
          created_at?: string
        }
      }
      usage_records: {
        Row: {
          id: string
          user_id: string
          subscription_id: string
          metric_name: string
          quantity: number
          timestamp: string
          period_start: string | null
          period_end: string | null
        }
        Insert: {
          id?: string
          user_id: string
          subscription_id: string
          metric_name: string
          quantity: number
          timestamp?: string
          period_start?: string | null
          period_end?: string | null
        }
        Update: {
          id?: string
          user_id?: string
          subscription_id?: string
          metric_name?: string
          quantity?: number
          timestamp?: string
          period_start?: string | null
          period_end?: string | null
        }
      }
      plan_limits: {
        Row: {
          id: string
          plan_name: string
          feature_name: string
          limit_value: number | null
          created_at: string
        }
        Insert: {
          id?: string
          plan_name: string
          feature_name: string
          limit_value?: number | null
          created_at?: string
        }
        Update: {
          id?: string
          plan_name?: string
          feature_name?: string
          limit_value?: number | null
          created_at?: string
        }
      }
    }
    Views: {
      [_ in never]: never
    }
    Functions: {
      [_ in never]: never
    }
    Enums: {
      [_ in never]: never
    }
  }
}
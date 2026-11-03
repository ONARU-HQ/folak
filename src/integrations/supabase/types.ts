export type Json =
  | string
  | number
  | boolean
  | null
  | { [key: string]: Json | undefined }
  | Json[]

export type Database = {
  // Allows to automatically instantiate createClient with right options
  // instead of createClient<Database, { PostgrestVersion: 'XX' }>(URL, KEY)
  __InternalSupabase: {
    PostgrestVersion: "14.18"
  }
  public: {
    Tables: {
      addresses: {
        Row: {
          city: string
          created_at: string
          id: string
          is_default: boolean
          label: string
          landmark: string | null
          lat: number | null
          line1: string
          line2: string | null
          lng: number | null
          phone: string | null
          recipient_name: string | null
          state: string
          updated_at: string
          user_id: string
        }
        Insert: {
          city: string
          created_at?: string
          id?: string
          is_default?: boolean
          label: string
          landmark?: string | null
          lat?: number | null
          line1: string
          line2?: string | null
          lng?: number | null
          phone?: string | null
          recipient_name?: string | null
          state: string
          updated_at?: string
          user_id: string
        }
        Update: {
          city?: string
          created_at?: string
          id?: string
          is_default?: boolean
          label?: string
          landmark?: string | null
          lat?: number | null
          line1?: string
          line2?: string | null
          lng?: number | null
          phone?: string | null
          recipient_name?: string | null
          state?: string
          updated_at?: string
          user_id?: string
        }
        Relationships: []
      }
      categories: {
        Row: {
          created_at: string
          description: string | null
          id: string
          image_url: string | null
          is_active: boolean
          kind: Database["public"]["Enums"]["meal_kind"]
          name: string
          slug: string
          sort_order: number
          updated_at: string
        }
        Insert: {
          created_at?: string
          description?: string | null
          id?: string
          image_url?: string | null
          is_active?: boolean
          kind: Database["public"]["Enums"]["meal_kind"]
          name: string
          slug: string
          sort_order?: number
          updated_at?: string
        }
        Update: {
          created_at?: string
          description?: string | null
          id?: string
          image_url?: string | null
          is_active?: boolean
          kind?: Database["public"]["Enums"]["meal_kind"]
          name?: string
          slug?: string
          sort_order?: number
          updated_at?: string
        }
        Relationships: []
      }
      catering_requests: {
        Row: {
          admin_notes: string | null
          budget_kobo: number | null
          company_name: string | null
          contact_email: string
          contact_name: string
          contact_phone: string
          created_at: string
          deposit_kobo: number | null
          deposit_paid_at: string | null
          event_date: string
          event_location: string
          event_type: string
          guest_count: number
          id: string
          menu_selection: Json
          notes: string | null
          quoted_kobo: number | null
          request_number: string
          serving_style: string
          status: Database["public"]["Enums"]["catering_status"]
          updated_at: string
          user_id: string | null
        }
        Insert: {
          admin_notes?: string | null
          budget_kobo?: number | null
          company_name?: string | null
          contact_email: string
          contact_name: string
          contact_phone: string
          created_at?: string
          deposit_kobo?: number | null
          deposit_paid_at?: string | null
          event_date: string
          event_location: string
          event_type: string
          guest_count: number
          id?: string
          menu_selection?: Json
          notes?: string | null
          quoted_kobo?: number | null
          request_number?: string
          serving_style: string
          status?: Database["public"]["Enums"]["catering_status"]
          updated_at?: string
          user_id?: string | null
        }
        Update: {
          admin_notes?: string | null
          budget_kobo?: number | null
          company_name?: string | null
          contact_email?: string
          contact_name?: string
          contact_phone?: string
          created_at?: string
          deposit_kobo?: number | null
          deposit_paid_at?: string | null
          event_date?: string
          event_location?: string
          event_type?: string
          guest_count?: number
          id?: string
          menu_selection?: Json
          notes?: string | null
          quoted_kobo?: number | null
          request_number?: string
          serving_style?: string
          status?: Database["public"]["Enums"]["catering_status"]
          updated_at?: string
          user_id?: string | null
        }
        Relationships: []
      }
      favorites: {
        Row: {
          created_at: string
          meal_id: string
          user_id: string
        }
        Insert: {
          created_at?: string
          meal_id: string
          user_id: string
        }
        Update: {
          created_at?: string
          meal_id?: string
          user_id?: string
        }
        Relationships: [
          {
            foreignKeyName: "favorites_meal_id_fkey"
            columns: ["meal_id"]
            isOneToOne: false
            referencedRelation: "meals"
            referencedColumns: ["id"]
          },
        ]
      }
      meals: {
        Row: {
          available_from: string | null
          available_to: string | null
          base_price_kobo: number
          calories: number | null
          category_id: string | null
          created_at: string
          description: string | null
          gallery: Json
          id: string
          image_url: string | null
          is_active: boolean
          is_featured: boolean
          is_out_of_stock: boolean
          kind: Database["public"]["Enums"]["meal_kind"]
          name: string
          prep_minutes: number
          protein_options: Json
          side_options: Json
          size_options: Json
          slug: string
          sort_order: number
          spice_level: number
          tags: string[]
          updated_at: string
        }
        Insert: {
          available_from?: string | null
          available_to?: string | null
          base_price_kobo: number
          calories?: number | null
          category_id?: string | null
          created_at?: string
          description?: string | null
          gallery?: Json
          id?: string
          image_url?: string | null
          is_active?: boolean
          is_featured?: boolean
          is_out_of_stock?: boolean
          kind: Database["public"]["Enums"]["meal_kind"]
          name: string
          prep_minutes?: number
          protein_options?: Json
          side_options?: Json
          size_options?: Json
          slug: string
          sort_order?: number
          spice_level?: number
          tags?: string[]
          updated_at?: string
        }
        Update: {
          available_from?: string | null
          available_to?: string | null
          base_price_kobo?: number
          calories?: number | null
          category_id?: string | null
          created_at?: string
          description?: string | null
          gallery?: Json
          id?: string
          image_url?: string | null
          is_active?: boolean
          is_featured?: boolean
          is_out_of_stock?: boolean
          kind?: Database["public"]["Enums"]["meal_kind"]
          name?: string
          prep_minutes?: number
          protein_options?: Json
          side_options?: Json
          size_options?: Json
          slug?: string
          sort_order?: number
          spice_level?: number
          tags?: string[]
          updated_at?: string
        }
        Relationships: [
          {
            foreignKeyName: "meals_category_id_fkey"
            columns: ["category_id"]
            isOneToOne: false
            referencedRelation: "categories"
            referencedColumns: ["id"]
          },
        ]
      }
      notifications: {
        Row: {
          body: string | null
          category: string
          created_at: string
          data: Json
          id: string
          read_at: string | null
          title: string
          user_id: string
        }
        Insert: {
          body?: string | null
          category?: string
          created_at?: string
          data?: Json
          id?: string
          read_at?: string | null
          title: string
          user_id: string
        }
        Update: {
          body?: string | null
          category?: string
          created_at?: string
          data?: Json
          id?: string
          read_at?: string | null
          title?: string
          user_id?: string
        }
        Relationships: []
      }
      office_invoices: {
        Row: {
          amount_kobo: number
          created_at: string
          id: string
          invoice_number: string
          paid_at: string | null
          period_end: string
          period_start: string
          status: Database["public"]["Enums"]["payment_status"]
          subscription_id: string
        }
        Insert: {
          amount_kobo: number
          created_at?: string
          id?: string
          invoice_number?: string
          paid_at?: string | null
          period_end: string
          period_start: string
          status?: Database["public"]["Enums"]["payment_status"]
          subscription_id: string
        }
        Update: {
          amount_kobo?: number
          created_at?: string
          id?: string
          invoice_number?: string
          paid_at?: string | null
          period_end?: string
          period_start?: string
          status?: Database["public"]["Enums"]["payment_status"]
          subscription_id?: string
        }
        Relationships: [
          {
            foreignKeyName: "office_invoices_subscription_id_fkey"
            columns: ["subscription_id"]
            isOneToOne: false
            referencedRelation: "office_subscriptions"
            referencedColumns: ["id"]
          },
        ]
      }
      office_subscriptions: {
        Row: {
          address_id: string | null
          company_name: string
          contact_email: string
          contact_name: string
          contact_phone: string
          created_at: string
          delivery_days: number[]
          delivery_time: string
          employee_count: number
          id: string
          meal_rotation: Json
          monthly_kobo: number
          next_invoice_at: string | null
          paused_at: string | null
          plan_type: string
          status: Database["public"]["Enums"]["subscription_status"]
          updated_at: string
          user_id: string
        }
        Insert: {
          address_id?: string | null
          company_name: string
          contact_email: string
          contact_name: string
          contact_phone: string
          created_at?: string
          delivery_days?: number[]
          delivery_time?: string
          employee_count: number
          id?: string
          meal_rotation?: Json
          monthly_kobo?: number
          next_invoice_at?: string | null
          paused_at?: string | null
          plan_type: string
          status?: Database["public"]["Enums"]["subscription_status"]
          updated_at?: string
          user_id: string
        }
        Update: {
          address_id?: string | null
          company_name?: string
          contact_email?: string
          contact_name?: string
          contact_phone?: string
          created_at?: string
          delivery_days?: number[]
          delivery_time?: string
          employee_count?: number
          id?: string
          meal_rotation?: Json
          monthly_kobo?: number
          next_invoice_at?: string | null
          paused_at?: string | null
          plan_type?: string
          status?: Database["public"]["Enums"]["subscription_status"]
          updated_at?: string
          user_id?: string
        }
        Relationships: [
          {
            foreignKeyName: "office_subscriptions_address_id_fkey"
            columns: ["address_id"]
            isOneToOne: false
            referencedRelation: "addresses"
            referencedColumns: ["id"]
          },
        ]
      }
      order_items: {
        Row: {
          created_at: string
          id: string
          image_snapshot: string | null
          line_total_kobo: number
          meal_id: string | null
          name_snapshot: string
          notes: string | null
          options: Json
          order_id: string
          quantity: number
          unit_price_kobo: number
        }
        Insert: {
          created_at?: string
          id?: string
          image_snapshot?: string | null
          line_total_kobo: number
          meal_id?: string | null
          name_snapshot: string
          notes?: string | null
          options?: Json
          order_id: string
          quantity: number
          unit_price_kobo: number
        }
        Update: {
          created_at?: string
          id?: string
          image_snapshot?: string | null
          line_total_kobo?: number
          meal_id?: string | null
          name_snapshot?: string
          notes?: string | null
          options?: Json
          order_id?: string
          quantity?: number
          unit_price_kobo?: number
        }
        Relationships: [
          {
            foreignKeyName: "order_items_meal_id_fkey"
            columns: ["meal_id"]
            isOneToOne: false
            referencedRelation: "meals"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "order_items_order_id_fkey"
            columns: ["order_id"]
            isOneToOne: false
            referencedRelation: "orders"
            referencedColumns: ["id"]
          },
        ]
      }
      orders: {
        Row: {
          address_id: string | null
          address_snapshot: Json | null
          created_at: string
          delivery_fee_kobo: number
          discount_kobo: number
          driver_id: string | null
          eta_minutes: number | null
          id: string
          notes: string | null
          order_number: string
          payment_method: Database["public"]["Enums"]["payment_method"] | null
          payment_status: Database["public"]["Enums"]["payment_status"]
          promo_code: string | null
          scheduled_for: string | null
          service_fee_kobo: number
          status: Database["public"]["Enums"]["order_status"]
          status_timeline: Json
          subtotal_kobo: number
          total_kobo: number
          updated_at: string
          user_id: string
        }
        Insert: {
          address_id?: string | null
          address_snapshot?: Json | null
          created_at?: string
          delivery_fee_kobo?: number
          discount_kobo?: number
          driver_id?: string | null
          eta_minutes?: number | null
          id?: string
          notes?: string | null
          order_number?: string
          payment_method?: Database["public"]["Enums"]["payment_method"] | null
          payment_status?: Database["public"]["Enums"]["payment_status"]
          promo_code?: string | null
          scheduled_for?: string | null
          service_fee_kobo?: number
          status?: Database["public"]["Enums"]["order_status"]
          status_timeline?: Json
          subtotal_kobo?: number
          total_kobo?: number
          updated_at?: string
          user_id: string
        }
        Update: {
          address_id?: string | null
          address_snapshot?: Json | null
          created_at?: string
          delivery_fee_kobo?: number
          discount_kobo?: number
          driver_id?: string | null
          eta_minutes?: number | null
          id?: string
          notes?: string | null
          order_number?: string
          payment_method?: Database["public"]["Enums"]["payment_method"] | null
          payment_status?: Database["public"]["Enums"]["payment_status"]
          promo_code?: string | null
          scheduled_for?: string | null
          service_fee_kobo?: number
          status?: Database["public"]["Enums"]["order_status"]
          status_timeline?: Json
          subtotal_kobo?: number
          total_kobo?: number
          updated_at?: string
          user_id?: string
        }
        Relationships: [
          {
            foreignKeyName: "orders_address_id_fkey"
            columns: ["address_id"]
            isOneToOne: false
            referencedRelation: "addresses"
            referencedColumns: ["id"]
          },
        ]
      }
      profiles: {
        Row: {
          avatar_url: string | null
          company_name: string | null
          created_at: string
          full_name: string | null
          id: string
          is_corporate: boolean
          loyalty_points: number
          loyalty_tier: Database["public"]["Enums"]["loyalty_tier"]
          phone: string | null
          referral_code: string | null
          referred_by: string | null
          updated_at: string
        }
        Insert: {
          avatar_url?: string | null
          company_name?: string | null
          created_at?: string
          full_name?: string | null
          id: string
          is_corporate?: boolean
          loyalty_points?: number
          loyalty_tier?: Database["public"]["Enums"]["loyalty_tier"]
          phone?: string | null
          referral_code?: string | null
          referred_by?: string | null
          updated_at?: string
        }
        Update: {
          avatar_url?: string | null
          company_name?: string | null
          created_at?: string
          full_name?: string | null
          id?: string
          is_corporate?: boolean
          loyalty_points?: number
          loyalty_tier?: Database["public"]["Enums"]["loyalty_tier"]
          phone?: string | null
          referral_code?: string | null
          referred_by?: string | null
          updated_at?: string
        }
        Relationships: []
      }
      promo_codes: {
        Row: {
          code: string
          created_at: string
          description: string | null
          discount_flat_kobo: number | null
          discount_percent: number | null
          expires_at: string | null
          id: string
          is_active: boolean
          max_uses: number | null
          min_order_kobo: number
          used_count: number
        }
        Insert: {
          code: string
          created_at?: string
          description?: string | null
          discount_flat_kobo?: number | null
          discount_percent?: number | null
          expires_at?: string | null
          id?: string
          is_active?: boolean
          max_uses?: number | null
          min_order_kobo?: number
          used_count?: number
        }
        Update: {
          code?: string
          created_at?: string
          description?: string | null
          discount_flat_kobo?: number | null
          discount_percent?: number | null
          expires_at?: string | null
          id?: string
          is_active?: boolean
          max_uses?: number | null
          min_order_kobo?: number
          used_count?: number
        }
        Relationships: []
      }
      referrals: {
        Row: {
          created_at: string
          id: string
          referred_email: string | null
          referred_id: string | null
          referrer_id: string
          reward_kobo: number
          status: string
        }
        Insert: {
          created_at?: string
          id?: string
          referred_email?: string | null
          referred_id?: string | null
          referrer_id: string
          reward_kobo?: number
          status?: string
        }
        Update: {
          created_at?: string
          id?: string
          referred_email?: string | null
          referred_id?: string | null
          referrer_id?: string
          reward_kobo?: number
          status?: string
        }
        Relationships: []
      }
      reviews: {
        Row: {
          comment: string | null
          created_at: string
          id: string
          is_approved: boolean
          meal_id: string
          order_id: string | null
          photos: Json
          rating: number
          user_id: string
        }
        Insert: {
          comment?: string | null
          created_at?: string
          id?: string
          is_approved?: boolean
          meal_id: string
          order_id?: string | null
          photos?: Json
          rating: number
          user_id: string
        }
        Update: {
          comment?: string | null
          created_at?: string
          id?: string
          is_approved?: boolean
          meal_id?: string
          order_id?: string | null
          photos?: Json
          rating?: number
          user_id?: string
        }
        Relationships: [
          {
            foreignKeyName: "reviews_meal_id_fkey"
            columns: ["meal_id"]
            isOneToOne: false
            referencedRelation: "meals"
            referencedColumns: ["id"]
          },
        ]
      }
      user_roles: {
        Row: {
          created_at: string
          id: string
          role: Database["public"]["Enums"]["app_role"]
          user_id: string
        }
        Insert: {
          created_at?: string
          id?: string
          role: Database["public"]["Enums"]["app_role"]
          user_id: string
        }
        Update: {
          created_at?: string
          id?: string
          role?: Database["public"]["Enums"]["app_role"]
          user_id?: string
        }
        Relationships: []
      }
    }
    Views: {
      [_ in never]: never
    }
    Functions: {
      has_role: {
        Args: {
          _role: Database["public"]["Enums"]["app_role"]
          _user_id: string
        }
        Returns: boolean
      }
    }
    Enums: {
      app_role: "customer" | "corporate" | "admin" | "kitchen" | "driver"
      catering_status:
        | "requested"
        | "quoted"
        | "deposit_paid"
        | "confirmed"
        | "completed"
        | "cancelled"
      loyalty_tier: "bronze" | "silver" | "gold" | "platinum"
      meal_kind:
        | "meal"
        | "soup"
        | "swallow"
        | "drink"
        | "dessert"
        | "side"
        | "extra"
        | "bulk"
        | "corporate"
      order_status:
        | "pending"
        | "confirmed"
        | "preparing"
        | "ready"
        | "out_for_delivery"
        | "delivered"
        | "cancelled"
        | "failed"
      payment_method: "card" | "transfer" | "wallet" | "apple_pay" | "cash"
      payment_status: "unpaid" | "paid" | "refunded" | "failed"
      subscription_status: "active" | "paused" | "cancelled" | "pending"
    }
    CompositeTypes: {
      [_ in never]: never
    }
  }
}

type DatabaseWithoutInternals = Omit<Database, "__InternalSupabase">

type DefaultSchema = DatabaseWithoutInternals[Extract<keyof Database, "public">]

export type Tables<
  DefaultSchemaTableNameOrOptions extends
    | keyof (DefaultSchema["Tables"] & DefaultSchema["Views"])
    | { schema: keyof DatabaseWithoutInternals },
  TableName extends (DefaultSchemaTableNameOrOptions extends {
    schema: keyof DatabaseWithoutInternals
  }
    ? keyof (DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions["schema"]]["Tables"] &
        DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions["schema"]]["Views"])
    : never) = never,
> = DefaultSchemaTableNameOrOptions extends {
  schema: keyof DatabaseWithoutInternals
}
  ? (DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions["schema"]]["Tables"] &
      DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions["schema"]]["Views"])[TableName] extends {
      Row: infer R
    }
    ? R
    : never
  : DefaultSchemaTableNameOrOptions extends keyof (DefaultSchema["Tables"] &
        DefaultSchema["Views"])
    ? (DefaultSchema["Tables"] &
        DefaultSchema["Views"])[DefaultSchemaTableNameOrOptions] extends {
        Row: infer R
      }
      ? R
      : never
    : never

export type TablesInsert<
  DefaultSchemaTableNameOrOptions extends
    | keyof DefaultSchema["Tables"]
    | { schema: keyof DatabaseWithoutInternals },
  TableName extends (DefaultSchemaTableNameOrOptions extends {
    schema: keyof DatabaseWithoutInternals
  }
    ? keyof DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions["schema"]]["Tables"]
    : never) = never,
> = DefaultSchemaTableNameOrOptions extends {
  schema: keyof DatabaseWithoutInternals
}
  ? DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions["schema"]]["Tables"][TableName] extends {
      Insert: infer I
    }
    ? I
    : never
  : DefaultSchemaTableNameOrOptions extends keyof DefaultSchema["Tables"]
    ? DefaultSchema["Tables"][DefaultSchemaTableNameOrOptions] extends {
        Insert: infer I
      }
      ? I
      : never
    : never

export type TablesUpdate<
  DefaultSchemaTableNameOrOptions extends
    | keyof DefaultSchema["Tables"]
    | { schema: keyof DatabaseWithoutInternals },
  TableName extends (DefaultSchemaTableNameOrOptions extends {
    schema: keyof DatabaseWithoutInternals
  }
    ? keyof DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions["schema"]]["Tables"]
    : never) = never,
> = DefaultSchemaTableNameOrOptions extends {
  schema: keyof DatabaseWithoutInternals
}
  ? DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions["schema"]]["Tables"][TableName] extends {
      Update: infer U
    }
    ? U
    : never
  : DefaultSchemaTableNameOrOptions extends keyof DefaultSchema["Tables"]
    ? DefaultSchema["Tables"][DefaultSchemaTableNameOrOptions] extends {
        Update: infer U
      }
      ? U
      : never
    : never

export type Enums<
  DefaultSchemaEnumNameOrOptions extends
    | keyof DefaultSchema["Enums"]
    | { schema: keyof DatabaseWithoutInternals },
  EnumName extends (DefaultSchemaEnumNameOrOptions extends {
    schema: keyof DatabaseWithoutInternals
  }
    ? keyof DatabaseWithoutInternals[DefaultSchemaEnumNameOrOptions["schema"]]["Enums"]
    : never) = never,
> = DefaultSchemaEnumNameOrOptions extends {
  schema: keyof DatabaseWithoutInternals
}
  ? DatabaseWithoutInternals[DefaultSchemaEnumNameOrOptions["schema"]]["Enums"][EnumName]
  : DefaultSchemaEnumNameOrOptions extends keyof DefaultSchema["Enums"]
    ? DefaultSchema["Enums"][DefaultSchemaEnumNameOrOptions]
    : never

export type CompositeTypes<
  PublicCompositeTypeNameOrOptions extends
    | keyof DefaultSchema["CompositeTypes"]
    | { schema: keyof DatabaseWithoutInternals },
  CompositeTypeName extends (PublicCompositeTypeNameOrOptions extends {
    schema: keyof DatabaseWithoutInternals
  }
    ? keyof DatabaseWithoutInternals[PublicCompositeTypeNameOrOptions["schema"]]["CompositeTypes"]
    : never) = never,
> = PublicCompositeTypeNameOrOptions extends {
  schema: keyof DatabaseWithoutInternals
}
  ? DatabaseWithoutInternals[PublicCompositeTypeNameOrOptions["schema"]]["CompositeTypes"][CompositeTypeName]
  : PublicCompositeTypeNameOrOptions extends keyof DefaultSchema["CompositeTypes"]
    ? DefaultSchema["CompositeTypes"][PublicCompositeTypeNameOrOptions]
    : never

export const Constants = {
  public: {
    Enums: {
      app_role: ["customer", "corporate", "admin", "kitchen", "driver"],
      catering_status: [
        "requested",
        "quoted",
        "deposit_paid",
        "confirmed",
        "completed",
        "cancelled",
      ],
      loyalty_tier: ["bronze", "silver", "gold", "platinum"],
      meal_kind: [
        "meal",
        "soup",
        "swallow",
        "drink",
        "dessert",
        "side",
        "extra",
        "bulk",
        "corporate",
      ],
      order_status: [
        "pending",
        "confirmed",
        "preparing",
        "ready",
        "out_for_delivery",
        "delivered",
        "cancelled",
        "failed",
      ],
      payment_method: ["card", "transfer", "wallet", "apple_pay", "cash"],
      payment_status: ["unpaid", "paid", "refunded", "failed"],
      subscription_status: ["active", "paused", "cancelled", "pending"],
    },
  },
} as const

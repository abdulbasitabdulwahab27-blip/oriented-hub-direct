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
    PostgrestVersion: "14.5"
  }
  public: {
    Tables: {
      audit_log: {
        Row: {
          action: string
          actor_email: string | null
          actor_id: string | null
          created_at: string
          id: string
          new_data: Json | null
          old_data: Json | null
          record_id: string | null
          summary: string | null
          table_name: string
        }
        ComputedFields: never
        Insert: {
          action: string
          actor_email?: string | null
          actor_id?: string | null
          created_at?: string
          id?: string
          new_data?: Json | null
          old_data?: Json | null
          record_id?: string | null
          summary?: string | null
          table_name: string
        }
        Update: {
          action?: string
          actor_email?: string | null
          actor_id?: string | null
          created_at?: string
          id?: string
          new_data?: Json | null
          old_data?: Json | null
          record_id?: string | null
          summary?: string | null
          table_name?: string
        }
        Relationships: []
      }
      orders: {
        Row: {
          created_at: string
          customer_address: string
          customer_name: string
          customer_phone: string
          delivered_at: string | null
          id: string
          items: NonNullable<Json>
          notes: string | null
          preparing_at: string | null
          quoted_at: string | null
          received_at: string | null
          status: string
          tracking_code: string | null
          user_id: string | null
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          customer_address: string
          customer_name: string
          customer_phone: string
          delivered_at?: string | null
          id?: string
          items: NonNullable<Json>
          notes?: string | null
          preparing_at?: string | null
          quoted_at?: string | null
          received_at?: string | null
          status?: string
          tracking_code?: string | null
          user_id?: string | null
        }
        Update: {
          created_at?: string
          customer_address?: string
          customer_name?: string
          customer_phone?: string
          delivered_at?: string | null
          id?: string
          items?: NonNullable<Json>
          notes?: string | null
          preparing_at?: string | null
          quoted_at?: string | null
          received_at?: string | null
          status?: string
          tracking_code?: string | null
          user_id?: string | null
        }
        Relationships: []
      }
      policy_snapshots: {
        Row: {
          captured_by: string | null
          captured_by_email: string | null
          changes: NonNullable<Json>
          created_at: string
          digest: string
          id: string
          policies: NonNullable<Json>
          policy_count: number
        }
        ComputedFields: never
        Insert: {
          captured_by?: string | null
          captured_by_email?: string | null
          changes?: NonNullable<Json>
          created_at?: string
          digest: string
          id?: string
          policies: NonNullable<Json>
          policy_count?: number
        }
        Update: {
          captured_by?: string | null
          captured_by_email?: string | null
          changes?: NonNullable<Json>
          created_at?: string
          digest?: string
          id?: string
          policies?: NonNullable<Json>
          policy_count?: number
        }
        Relationships: []
      }
      product_prices: {
        Row: {
          currency: string
          price: number
          slug: string
          updated_at: string
        }
        ComputedFields: never
        Insert: {
          currency?: string
          price?: number
          slug: string
          updated_at?: string
        }
        Update: {
          currency?: string
          price?: number
          slug?: string
          updated_at?: string
        }
        Relationships: []
      }
      products: {
        Row: {
          best_seller: boolean
          category: string
          created_at: string
          currency: string
          description: string
          features: string[]
          id: string
          image: string
          name: string
          price: number
          slug: string
          sort_order: number
          stock: number
          track_stock: boolean
          updated_at: string
        }
        ComputedFields: never
        Insert: {
          best_seller?: boolean
          category: string
          created_at?: string
          currency?: string
          description?: string
          features?: string[]
          id?: string
          image: string
          name: string
          price?: number
          slug: string
          sort_order?: number
          stock?: number
          track_stock?: boolean
          updated_at?: string
        }
        Update: {
          best_seller?: boolean
          category?: string
          created_at?: string
          currency?: string
          description?: string
          features?: string[]
          id?: string
          image?: string
          name?: string
          price?: number
          slug?: string
          sort_order?: number
          stock?: number
          track_stock?: boolean
          updated_at?: string
        }
        Relationships: []
      }
      profiles: {
        Row: {
          created_at: string
          email: string | null
          id: string
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          email?: string | null
          id: string
        }
        Update: {
          created_at?: string
          email?: string | null
          id?: string
        }
        Relationships: []
      }
      reviews: {
        Row: {
          approved: boolean
          body: string
          city: string | null
          created_at: string
          customer_name: string
          id: string
          order_code: string | null
          product: string | null
          product_slug: string | null
          rating: number
          verified: boolean
        }
        ComputedFields: never
        Insert: {
          approved?: boolean
          body: string
          city?: string | null
          created_at?: string
          customer_name: string
          id?: string
          order_code?: string | null
          product?: string | null
          product_slug?: string | null
          rating?: number
          verified?: boolean
        }
        Update: {
          approved?: boolean
          body?: string
          city?: string | null
          created_at?: string
          customer_name?: string
          id?: string
          order_code?: string | null
          product?: string | null
          product_slug?: string | null
          rating?: number
          verified?: boolean
        }
        Relationships: []
      }
      user_roles: {
        Row: {
          id: string
          role: Database["public"]["Enums"]["app_role"]
          user_id: string
        }
        ComputedFields: never
        Insert: {
          id?: string
          role: Database["public"]["Enums"]["app_role"]
          user_id: string
        }
        Update: {
          id?: string
          role?: Database["public"]["Enums"]["app_role"]
          user_id?: string
        }
        Relationships: []
      }
      vitals_alerts: {
        Row: {
          acknowledged: boolean
          build_version: string | null
          created_at: string
          device: string
          id: string
          message: string | null
          metric: string
          notified: boolean
          path: string
          samples: number
          severity: string
          source: string
          threshold: number
          updated_at: string
          value: number
        }
        ComputedFields: never
        Insert: {
          acknowledged?: boolean
          build_version?: string | null
          created_at?: string
          device?: string
          id?: string
          message?: string | null
          metric: string
          notified?: boolean
          path: string
          samples?: number
          severity?: string
          source?: string
          threshold: number
          updated_at?: string
          value: number
        }
        Update: {
          acknowledged?: boolean
          build_version?: string | null
          created_at?: string
          device?: string
          id?: string
          message?: string | null
          metric?: string
          notified?: boolean
          path?: string
          samples?: number
          severity?: string
          source?: string
          threshold?: number
          updated_at?: string
          value?: number
        }
        Relationships: []
      }
      web_vitals: {
        Row: {
          build_version: string | null
          created_at: string
          device: string
          id: string
          metric: string
          navigation_type: string | null
          path: string
          rating: string
          value: number
        }
        ComputedFields: never
        Insert: {
          build_version?: string | null
          created_at?: string
          device?: string
          id?: string
          metric: string
          navigation_type?: string | null
          path: string
          rating: string
          value: number
        }
        Update: {
          build_version?: string | null
          created_at?: string
          device?: string
          id?: string
          metric?: string
          navigation_type?: string | null
          path?: string
          rating?: string
          value?: number
        }
        Relationships: []
      }
    }
    Views: {
      catalog_product_prices: {
        Row: {
          currency: string | null
          price: number | null
          slug: string | null
          updated_at: string | null
        }
        ComputedFields: never
        Insert: {
          currency?: string | null
          price?: number | null
          slug?: string | null
          updated_at?: string | null
        }
        Update: {
          currency?: string | null
          price?: number | null
          slug?: string | null
          updated_at?: string | null
        }
        Relationships: []
      }
      catalog_products: {
        Row: {
          best_seller: boolean | null
          category: string | null
          created_at: string | null
          currency: string | null
          description: string | null
          features: string[] | null
          id: string | null
          image: string | null
          name: string | null
          price: number | null
          slug: string | null
          sort_order: number | null
          stock: number | null
          track_stock: boolean | null
          updated_at: string | null
        }
        ComputedFields: never
        Insert: {
          best_seller?: boolean | null
          category?: string | null
          created_at?: string | null
          currency?: string | null
          description?: string | null
          features?: string[] | null
          id?: string | null
          image?: string | null
          name?: string | null
          price?: number | null
          slug?: string | null
          sort_order?: number | null
          stock?: number | null
          track_stock?: boolean | null
          updated_at?: string | null
        }
        Update: {
          best_seller?: boolean | null
          category?: string | null
          created_at?: string | null
          currency?: string | null
          description?: string | null
          features?: string[] | null
          id?: string | null
          image?: string | null
          name?: string | null
          price?: number | null
          slug?: string | null
          sort_order?: number | null
          stock?: number | null
          track_stock?: boolean | null
          updated_at?: string | null
        }
        Relationships: []
      }
    }
    Functions: {
      rls_policy_inventory: { Args: Record<PropertyKey, never>; Returns: Json }
    }
    Enums: {
      app_role: "admin" | "user"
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
      app_role: ["admin", "user"],
    },
  },
} as const

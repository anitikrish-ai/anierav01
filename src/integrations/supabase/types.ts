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
    PostgrestVersion: "17.1"
  }
  public: {
    Tables: {
      anime_reviews: {
        Row: {
          anime_title: string
          author_avatar: string | null
          author_name: string
          body: string
          created_at: string
          id: string
          mal_id: number
          rating: number | null
          spoiler: boolean
          updated_at: string
          user_id: string
        }
        ComputedFields: never
        Insert: {
          anime_title: string
          author_avatar?: string | null
          author_name?: string
          body: string
          created_at?: string
          id?: string
          mal_id: number
          rating?: number | null
          spoiler?: boolean
          updated_at?: string
          user_id: string
        }
        Update: {
          anime_title?: string
          author_avatar?: string | null
          author_name?: string
          body?: string
          created_at?: string
          id?: string
          mal_id?: number
          rating?: number | null
          spoiler?: boolean
          updated_at?: string
          user_id?: string
        }
        Relationships: []
      }
      api_providers: {
        Row: {
          base_url: string
          created_at: string
          enabled: boolean
          id: string
          last_checked_at: string | null
          last_status: string | null
          name: string
          notes: string | null
          priority: number
          updated_at: string
        }
        ComputedFields: never
        Insert: {
          base_url: string
          created_at?: string
          enabled?: boolean
          id?: string
          last_checked_at?: string | null
          last_status?: string | null
          name: string
          notes?: string | null
          priority?: number
          updated_at?: string
        }
        Update: {
          base_url?: string
          created_at?: string
          enabled?: boolean
          id?: string
          last_checked_at?: string | null
          last_status?: string | null
          name?: string
          notes?: string | null
          priority?: number
          updated_at?: string
        }
        Relationships: []
      }
      audit_log: {
        Row: {
          action: string
          actor_email: string | null
          actor_id: string | null
          area: string
          created_at: string
          details: NonNullable<Json>
          id: string
          target_id: string | null
        }
        ComputedFields: never
        Insert: {
          action: string
          actor_email?: string | null
          actor_id?: string | null
          area: string
          created_at?: string
          details?: NonNullable<Json>
          id?: string
          target_id?: string | null
        }
        Update: {
          action?: string
          actor_email?: string | null
          actor_id?: string | null
          area?: string
          created_at?: string
          details?: NonNullable<Json>
          id?: string
          target_id?: string | null
        }
        Relationships: []
      }
      custom_api_logs: {
        Row: {
          action: string
          actor: string
          api_id: string | null
          api_slug: string | null
          created_at: string
          id: string
          latency_ms: number | null
          message: string | null
          ok: boolean | null
          status_code: number | null
        }
        ComputedFields: never
        Insert: {
          action: string
          actor?: string
          api_id?: string | null
          api_slug?: string | null
          created_at?: string
          id?: string
          latency_ms?: number | null
          message?: string | null
          ok?: boolean | null
          status_code?: number | null
        }
        Update: {
          action?: string
          actor?: string
          api_id?: string | null
          api_slug?: string | null
          created_at?: string
          id?: string
          latency_ms?: number | null
          message?: string | null
          ok?: boolean | null
          status_code?: number | null
        }
        Relationships: []
      }
      custom_api_versions: {
        Row: {
          api_id: string
          created_at: string
          id: string
          reason: string | null
          snapshot: NonNullable<Json>
        }
        ComputedFields: never
        Insert: {
          api_id: string
          created_at?: string
          id?: string
          reason?: string | null
          snapshot: NonNullable<Json>
        }
        Update: {
          api_id?: string
          created_at?: string
          id?: string
          reason?: string | null
          snapshot?: NonNullable<Json>
        }
        Relationships: [
          {
            foreignKeyName: "custom_api_versions_api_id_fkey"
            columns: ["api_id"]
            isOneToOne: false
            referencedRelation: "custom_apis"
            referencedColumns: ["id"]
          },
        ]
      }
      custom_apis: {
        Row: {
          auth_type: string
          auth_value: string | null
          base_url: string
          body_template: string | null
          category: string
          created_at: string
          deleted_at: string | null
          description: string | null
          enabled: boolean
          headers: NonNullable<Json>
          id: string
          last_checked_at: string | null
          last_latency_ms: number | null
          last_status: string | null
          method: string
          name: string
          path: string
          priority: number
          query_params: NonNullable<Json>
          slug: string
          tags: string[]
          timeout_ms: number
          updated_at: string
        }
        ComputedFields: never
        Insert: {
          auth_type?: string
          auth_value?: string | null
          base_url: string
          body_template?: string | null
          category?: string
          created_at?: string
          deleted_at?: string | null
          description?: string | null
          enabled?: boolean
          headers?: NonNullable<Json>
          id?: string
          last_checked_at?: string | null
          last_latency_ms?: number | null
          last_status?: string | null
          method?: string
          name: string
          path?: string
          priority?: number
          query_params?: NonNullable<Json>
          slug: string
          tags?: string[]
          timeout_ms?: number
          updated_at?: string
        }
        Update: {
          auth_type?: string
          auth_value?: string | null
          base_url?: string
          body_template?: string | null
          category?: string
          created_at?: string
          deleted_at?: string | null
          description?: string | null
          enabled?: boolean
          headers?: NonNullable<Json>
          id?: string
          last_checked_at?: string | null
          last_latency_ms?: number | null
          last_status?: string | null
          method?: string
          name?: string
          path?: string
          priority?: number
          query_params?: NonNullable<Json>
          slug?: string
          tags?: string[]
          timeout_ms?: number
          updated_at?: string
        }
        Relationships: []
      }
      library_entries: {
        Row: {
          created_at: string
          episodes_watched: number
          id: string
          image: string | null
          is_favorite: boolean
          last_lang: string | null
          mal_id: number
          notes: string | null
          score: number | null
          status: string
          title: string
          total_episodes: number | null
          updated_at: string
          user_id: string
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          episodes_watched?: number
          id?: string
          image?: string | null
          is_favorite?: boolean
          last_lang?: string | null
          mal_id: number
          notes?: string | null
          score?: number | null
          status?: string
          title: string
          total_episodes?: number | null
          updated_at?: string
          user_id: string
        }
        Update: {
          created_at?: string
          episodes_watched?: number
          id?: string
          image?: string | null
          is_favorite?: boolean
          last_lang?: string | null
          mal_id?: number
          notes?: string | null
          score?: number | null
          status?: string
          title?: string
          total_episodes?: number | null
          updated_at?: string
          user_id?: string
        }
        Relationships: []
      }
      profiles: {
        Row: {
          avatar_url: string | null
          created_at: string
          display_name: string | null
          id: string
          mal_username: string | null
          proxy_endpoint_id: string | null
          updated_at: string
        }
        ComputedFields: never
        Insert: {
          avatar_url?: string | null
          created_at?: string
          display_name?: string | null
          id: string
          mal_username?: string | null
          proxy_endpoint_id?: string | null
          updated_at?: string
        }
        Update: {
          avatar_url?: string | null
          created_at?: string
          display_name?: string | null
          id?: string
          mal_username?: string | null
          proxy_endpoint_id?: string | null
          updated_at?: string
        }
        Relationships: []
      }
      proxy_endpoints: {
        Row: {
          created_at: string
          display_ip: string | null
          enabled: boolean
          id: string
          label: string
          last_checked_at: string | null
          last_status: string | null
          notes: string | null
          priority: number
          region: string | null
          updated_at: string
          url: string
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          display_ip?: string | null
          enabled?: boolean
          id?: string
          label: string
          last_checked_at?: string | null
          last_status?: string | null
          notes?: string | null
          priority?: number
          region?: string | null
          updated_at?: string
          url: string
        }
        Update: {
          created_at?: string
          display_ip?: string | null
          enabled?: boolean
          id?: string
          label?: string
          last_checked_at?: string | null
          last_status?: string | null
          notes?: string | null
          priority?: number
          region?: string | null
          updated_at?: string
          url?: string
        }
        Relationships: []
      }
      proxy_request_logs: {
        Row: {
          client_ip: string | null
          created_at: string
          id: string
          latency_ms: number | null
          message: string | null
          ok: boolean | null
          proxy_id: string | null
          proxy_label: string | null
          status_code: number | null
          target_host: string | null
          user_id: string | null
        }
        ComputedFields: never
        Insert: {
          client_ip?: string | null
          created_at?: string
          id?: string
          latency_ms?: number | null
          message?: string | null
          ok?: boolean | null
          proxy_id?: string | null
          proxy_label?: string | null
          status_code?: number | null
          target_host?: string | null
          user_id?: string | null
        }
        Update: {
          client_ip?: string | null
          created_at?: string
          id?: string
          latency_ms?: number | null
          message?: string | null
          ok?: boolean | null
          proxy_id?: string | null
          proxy_label?: string | null
          status_code?: number | null
          target_host?: string | null
          user_id?: string | null
        }
        Relationships: []
      }
      seo_overrides: {
        Row: {
          description: string | null
          id: string
          keywords: string | null
          og_image: string | null
          route: string
          title: string | null
          updated_at: string
        }
        ComputedFields: never
        Insert: {
          description?: string | null
          id?: string
          keywords?: string | null
          og_image?: string | null
          route: string
          title?: string | null
          updated_at?: string
        }
        Update: {
          description?: string | null
          id?: string
          keywords?: string | null
          og_image?: string | null
          route?: string
          title?: string | null
          updated_at?: string
        }
        Relationships: []
      }
      site_settings: {
        Row: {
          accent_color: string
          animations_enabled: boolean
          background_blur: number
          background_image: string
          background_overlay: number
          favicon_url: string | null
          feature_flags: NonNullable<Json>
          homepage_sections: NonNullable<Json>
          id: number
          logo_url: string | null
          site_description: string
          site_title: string
          updated_at: string
        }
        ComputedFields: never
        Insert: {
          accent_color?: string
          animations_enabled?: boolean
          background_blur?: number
          background_image?: string
          background_overlay?: number
          favicon_url?: string | null
          feature_flags?: NonNullable<Json>
          homepage_sections?: NonNullable<Json>
          id?: number
          logo_url?: string | null
          site_description?: string
          site_title?: string
          updated_at?: string
        }
        Update: {
          accent_color?: string
          animations_enabled?: boolean
          background_blur?: number
          background_image?: string
          background_overlay?: number
          favicon_url?: string | null
          feature_flags?: NonNullable<Json>
          homepage_sections?: NonNullable<Json>
          id?: number
          logo_url?: string | null
          site_description?: string
          site_title?: string
          updated_at?: string
        }
        Relationships: []
      }
      user_roles: {
        Row: {
          created_at: string
          id: string
          role: Database["public"]["Enums"]["app_role"]
          user_id: string
        }
        ComputedFields: never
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
      [_ in never]: never
    }
    Enums: {
      app_role: "admin" | "moderator" | "user"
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
      app_role: ["admin", "moderator", "user"],
    },
  },
} as const

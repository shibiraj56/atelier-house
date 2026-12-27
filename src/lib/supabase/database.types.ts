export type Json = string | number | boolean | null | { [key: string]: Json | undefined } | Json[]

export type Database = {
  public: {
    Tables: {
      admin_profiles: {
        Row: {
          created_at: string
          display_name: string
          id: string
          role: Database['public']['Enums']['admin_role']
          status: Database['public']['Enums']['admin_status']
          updated_at: string
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          display_name: string
          id: string
          role?: Database['public']['Enums']['admin_role']
          status?: Database['public']['Enums']['admin_status']
          updated_at?: string
        }
        Update: {
          created_at?: string
          display_name?: string
          id?: string
          role?: Database['public']['Enums']['admin_role']
          status?: Database['public']['Enums']['admin_status']
          updated_at?: string
        }
        Relationships: []
      }
      audit_events: {
        Row: {
          action: string
          actor_id: string
          created_at: string
          entity_id: string | null
          entity_type: string
          id: string
          metadata: NonNullable<Json>
        }
        ComputedFields: never
        Insert: {
          action: string
          actor_id: string
          created_at?: string
          entity_id?: string | null
          entity_type: string
          id?: string
          metadata?: NonNullable<Json>
        }
        Update: {
          action?: string
          actor_id?: string
          created_at?: string
          entity_id?: string | null
          entity_type?: string
          id?: string
          metadata?: NonNullable<Json>
        }
        Relationships: []
      }
      categories: {
        Row: {
          created_at: string
          description: string
          display_order: number
          id: string
          image_asset_id: string | null
          name: string
          slug: string
          status: Database['public']['Enums']['content_status']
          updated_at: string
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          description?: string
          display_order?: number
          id?: string
          image_asset_id?: string | null
          name: string
          slug: string
          status?: Database['public']['Enums']['content_status']
          updated_at?: string
        }
        Update: {
          created_at?: string
          description?: string
          display_order?: number
          id?: string
          image_asset_id?: string | null
          name?: string
          slug?: string
          status?: Database['public']['Enums']['content_status']
          updated_at?: string
        }
        Relationships: [
          {
            foreignKeyName: 'categories_image_asset_id_fkey'
            columns: ['image_asset_id']
            isOneToOne: false
            referencedRelation: 'media_assets'
            referencedColumns: ['id']
          },
        ]
      }
      collection_products: {
        Row: {
          collection_id: string
          created_at: string
          display_order: number
          product_id: string
        }
        ComputedFields: never
        Insert: {
          collection_id: string
          created_at?: string
          display_order?: number
          product_id: string
        }
        Update: {
          collection_id?: string
          created_at?: string
          display_order?: number
          product_id?: string
        }
        Relationships: [
          {
            foreignKeyName: 'collection_products_collection_id_fkey'
            columns: ['collection_id']
            isOneToOne: false
            referencedRelation: 'collections'
            referencedColumns: ['id']
          },
          {
            foreignKeyName: 'collection_products_product_id_fkey'
            columns: ['product_id']
            isOneToOne: false
            referencedRelation: 'products'
            referencedColumns: ['id']
          },
          {
            foreignKeyName: 'collection_products_product_id_fkey'
            columns: ['product_id']
            isOneToOne: false
            referencedRelation: 'public_catalogue_products'
            referencedColumns: ['id']
          },
        ]
      }
      collections: {
        Row: {
          cover_asset_id: string | null
          created_at: string
          description: string
          display_order: number
          id: string
          name: string
          slug: string
          status: Database['public']['Enums']['content_status']
          updated_at: string
        }
        ComputedFields: never
        Insert: {
          cover_asset_id?: string | null
          created_at?: string
          description?: string
          display_order?: number
          id?: string
          name: string
          slug: string
          status?: Database['public']['Enums']['content_status']
          updated_at?: string
        }
        Update: {
          cover_asset_id?: string | null
          created_at?: string
          description?: string
          display_order?: number
          id?: string
          name?: string
          slug?: string
          status?: Database['public']['Enums']['content_status']
          updated_at?: string
        }
        Relationships: [
          {
            foreignKeyName: 'collections_cover_asset_id_fkey'
            columns: ['cover_asset_id']
            isOneToOne: false
            referencedRelation: 'media_assets'
            referencedColumns: ['id']
          },
        ]
      }
      homepage_banners: {
        Row: {
          created_at: string
          cta_label: string | null
          cta_url: string | null
          desktop_asset_id: string | null
          display_order: number
          ends_at: string | null
          id: string
          mobile_asset_id: string | null
          starts_at: string | null
          status: Database['public']['Enums']['content_status']
          subtitle: string
          title: string
          updated_at: string
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          cta_label?: string | null
          cta_url?: string | null
          desktop_asset_id?: string | null
          display_order?: number
          ends_at?: string | null
          id?: string
          mobile_asset_id?: string | null
          starts_at?: string | null
          status?: Database['public']['Enums']['content_status']
          subtitle?: string
          title: string
          updated_at?: string
        }
        Update: {
          created_at?: string
          cta_label?: string | null
          cta_url?: string | null
          desktop_asset_id?: string | null
          display_order?: number
          ends_at?: string | null
          id?: string
          mobile_asset_id?: string | null
          starts_at?: string | null
          status?: Database['public']['Enums']['content_status']
          subtitle?: string
          title?: string
          updated_at?: string
        }
        Relationships: [
          {
            foreignKeyName: 'homepage_banners_desktop_asset_id_fkey'
            columns: ['desktop_asset_id']
            isOneToOne: false
            referencedRelation: 'media_assets'
            referencedColumns: ['id']
          },
          {
            foreignKeyName: 'homepage_banners_mobile_asset_id_fkey'
            columns: ['mobile_asset_id']
            isOneToOne: false
            referencedRelation: 'media_assets'
            referencedColumns: ['id']
          },
        ]
      }
      media_assets: {
        Row: {
          alt_text: string
          bucket_name: string
          created_at: string
          created_by: string
          file_size_bytes: number
          height: number | null
          id: string
          mime_type: string
          object_path: string
          original_filename: string
          status: Database['public']['Enums']['media_status']
          updated_at: string
          width: number | null
        }
        ComputedFields: never
        Insert: {
          alt_text: string
          bucket_name: string
          created_at?: string
          created_by: string
          file_size_bytes: number
          height?: number | null
          id?: string
          mime_type: string
          object_path: string
          original_filename: string
          status?: Database['public']['Enums']['media_status']
          updated_at?: string
          width?: number | null
        }
        Update: {
          alt_text?: string
          bucket_name?: string
          created_at?: string
          created_by?: string
          file_size_bytes?: number
          height?: number | null
          id?: string
          mime_type?: string
          object_path?: string
          original_filename?: string
          status?: Database['public']['Enums']['media_status']
          updated_at?: string
          width?: number | null
        }
        Relationships: []
      }
      product_images: {
        Row: {
          alt_text: string
          created_at: string
          display_order: number
          id: string
          is_primary: boolean
          media_asset_id: string
          product_id: string
          updated_at: string
        }
        ComputedFields: never
        Insert: {
          alt_text: string
          created_at?: string
          display_order?: number
          id?: string
          is_primary?: boolean
          media_asset_id: string
          product_id: string
          updated_at?: string
        }
        Update: {
          alt_text?: string
          created_at?: string
          display_order?: number
          id?: string
          is_primary?: boolean
          media_asset_id?: string
          product_id?: string
          updated_at?: string
        }
        Relationships: [
          {
            foreignKeyName: 'product_images_media_asset_id_fkey'
            columns: ['media_asset_id']
            isOneToOne: false
            referencedRelation: 'media_assets'
            referencedColumns: ['id']
          },
          {
            foreignKeyName: 'product_images_product_id_fkey'
            columns: ['product_id']
            isOneToOne: false
            referencedRelation: 'products'
            referencedColumns: ['id']
          },
          {
            foreignKeyName: 'product_images_product_id_fkey'
            columns: ['product_id']
            isOneToOne: false
            referencedRelation: 'public_catalogue_products'
            referencedColumns: ['id']
          },
        ]
      }
      products: {
        Row: {
          availability: Database['public']['Enums']['product_availability']
          care_instructions: string
          category_id: string
          colour: string
          created_at: string
          currency: string
          customization_available: boolean
          description: string
          dimensions: string
          display_order: number
          id: string
          is_featured: boolean
          is_new_arrival: boolean
          material: string
          name: string
          price_visibility: Database['public']['Enums']['price_visibility']
          published_at: string | null
          regular_price: number | null
          sale_price: number | null
          short_description: string
          sku: string
          slug: string
          status: Database['public']['Enums']['content_status']
          updated_at: string
        }
        ComputedFields: never
        Insert: {
          availability?: Database['public']['Enums']['product_availability']
          care_instructions?: string
          category_id: string
          colour?: string
          created_at?: string
          currency?: string
          customization_available?: boolean
          description?: string
          dimensions?: string
          display_order?: number
          id?: string
          is_featured?: boolean
          is_new_arrival?: boolean
          material?: string
          name: string
          price_visibility?: Database['public']['Enums']['price_visibility']
          published_at?: string | null
          regular_price?: number | null
          sale_price?: number | null
          short_description?: string
          sku: string
          slug: string
          status?: Database['public']['Enums']['content_status']
          updated_at?: string
        }
        Update: {
          availability?: Database['public']['Enums']['product_availability']
          care_instructions?: string
          category_id?: string
          colour?: string
          created_at?: string
          currency?: string
          customization_available?: boolean
          description?: string
          dimensions?: string
          display_order?: number
          id?: string
          is_featured?: boolean
          is_new_arrival?: boolean
          material?: string
          name?: string
          price_visibility?: Database['public']['Enums']['price_visibility']
          published_at?: string | null
          regular_price?: number | null
          sale_price?: number | null
          short_description?: string
          sku?: string
          slug?: string
          status?: Database['public']['Enums']['content_status']
          updated_at?: string
        }
        Relationships: [
          {
            foreignKeyName: 'products_category_id_fkey'
            columns: ['category_id']
            isOneToOne: false
            referencedRelation: 'categories'
            referencedColumns: ['id']
          },
        ]
      }
      site_settings: {
        Row: {
          brand_name: string
          brand_tagline: string
          business_address: string
          business_description: string
          business_phone: string
          created_at: string
          created_by: string | null
          email_address: string
          enquiry_enabled: boolean
          id: string
          is_public: boolean
          logo_asset_id: string | null
          opening_hours: string
          seo_description: string
          seo_title: string
          social_links: NonNullable<Json>
          updated_at: string
          whatsapp_number: string
        }
        ComputedFields: never
        Insert: {
          brand_name: string
          brand_tagline?: string
          business_address?: string
          business_description?: string
          business_phone?: string
          created_at?: string
          created_by?: string | null
          email_address?: string
          enquiry_enabled?: boolean
          id?: string
          is_public?: boolean
          logo_asset_id?: string | null
          opening_hours?: string
          seo_description?: string
          seo_title?: string
          social_links?: NonNullable<Json>
          updated_at?: string
          whatsapp_number?: string
        }
        Update: {
          brand_name?: string
          brand_tagline?: string
          business_address?: string
          business_description?: string
          business_phone?: string
          created_at?: string
          created_by?: string | null
          email_address?: string
          enquiry_enabled?: boolean
          id?: string
          is_public?: boolean
          logo_asset_id?: string | null
          opening_hours?: string
          seo_description?: string
          seo_title?: string
          social_links?: NonNullable<Json>
          updated_at?: string
          whatsapp_number?: string
        }
        Relationships: [
          {
            foreignKeyName: 'site_settings_logo_asset_id_fkey'
            columns: ['logo_asset_id']
            isOneToOne: false
            referencedRelation: 'media_assets'
            referencedColumns: ['id']
          },
        ]
      }
    }
    Views: {
      public_catalogue_products: {
        Row: {
          availability: Database['public']['Enums']['product_availability']
          care_instructions: string
          category_id: string
          category_name: string
          category_slug: string
          colour: string
          currency: string
          customization_available: boolean
          description: string
          dimensions: string
          display_order: number
          effective_price: number
          id: string
          is_featured: boolean
          is_new_arrival: boolean
          material: string
          name: string
          price_visibility: Database['public']['Enums']['price_visibility']
          published_at: string | null
          regular_price: number | null
          sale_price: number | null
          search_text: string | null
          short_description: string
          sku: string
          slug: string
          status: Database['public']['Enums']['content_status']
        }
        ComputedFields: never
        Relationships: [
          {
            foreignKeyName: 'products_category_id_fkey'
            columns: ['category_id']
            isOneToOne: false
            referencedRelation: 'categories'
            referencedColumns: ['id']
          },
        ]
      }
    }
    Functions: {
      admin_replace_collection_products: {
        Args: { p_collection_id: string; p_expected_updated_at: string; p_product_ids: string[] }
        Returns: undefined
      }
      is_active_admin: {
        Args: { required_role?: Database['public']['Enums']['admin_role'] }
        Returns: boolean
      }
      is_active_owner: { Args: Record<PropertyKey, never>; Returns: boolean }
    }
    Enums: {
      admin_role: 'owner' | 'editor'
      admin_status: 'active' | 'suspended'
      content_status: 'draft' | 'published' | 'archived'
      media_status: 'draft' | 'published' | 'archived'
      price_visibility: 'visible' | 'request_quote'
      product_availability: 'in_stock' | 'out_of_stock' | 'made_to_order'
    }
    CompositeTypes: {
      [_ in never]: never
    }
  }
}

type DatabaseWithoutInternals = Omit<Database, '__InternalSupabase'>

type DefaultSchema = DatabaseWithoutInternals[Extract<keyof Database, 'public'>]

export type Tables<
  DefaultSchemaTableNameOrOptions extends
    | keyof (DefaultSchema['Tables'] & DefaultSchema['Views'])
    | { schema: keyof DatabaseWithoutInternals },
  TableName extends (DefaultSchemaTableNameOrOptions extends {
    schema: keyof DatabaseWithoutInternals
  }
    ? keyof (DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions['schema']]['Tables'] &
        DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions['schema']]['Views'])
    : never) = never,
> = DefaultSchemaTableNameOrOptions extends { schema: keyof DatabaseWithoutInternals }
  ? (DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions['schema']]['Tables'] &
      DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions['schema']]['Views'])[TableName] extends {
      Row: infer R
    }
    ? R
    : never
  : DefaultSchemaTableNameOrOptions extends keyof (DefaultSchema['Tables'] & DefaultSchema['Views'])
    ? (DefaultSchema['Tables'] & DefaultSchema['Views'])[DefaultSchemaTableNameOrOptions] extends {
        Row: infer R
      }
      ? R
      : never
    : never

export type TablesInsert<
  DefaultSchemaTableNameOrOptions extends
    keyof DefaultSchema['Tables'] | { schema: keyof DatabaseWithoutInternals },
  TableName extends (DefaultSchemaTableNameOrOptions extends {
    schema: keyof DatabaseWithoutInternals
  }
    ? keyof DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions['schema']]['Tables']
    : never) = never,
> = DefaultSchemaTableNameOrOptions extends { schema: keyof DatabaseWithoutInternals }
  ? DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions['schema']]['Tables'][TableName] extends {
      Insert: infer I
    }
    ? I
    : never
  : DefaultSchemaTableNameOrOptions extends keyof DefaultSchema['Tables']
    ? DefaultSchema['Tables'][DefaultSchemaTableNameOrOptions] extends {
        Insert: infer I
      }
      ? I
      : never
    : never

export type TablesUpdate<
  DefaultSchemaTableNameOrOptions extends
    keyof DefaultSchema['Tables'] | { schema: keyof DatabaseWithoutInternals },
  TableName extends (DefaultSchemaTableNameOrOptions extends {
    schema: keyof DatabaseWithoutInternals
  }
    ? keyof DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions['schema']]['Tables']
    : never) = never,
> = DefaultSchemaTableNameOrOptions extends { schema: keyof DatabaseWithoutInternals }
  ? DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions['schema']]['Tables'][TableName] extends {
      Update: infer U
    }
    ? U
    : never
  : DefaultSchemaTableNameOrOptions extends keyof DefaultSchema['Tables']
    ? DefaultSchema['Tables'][DefaultSchemaTableNameOrOptions] extends {
        Update: infer U
      }
      ? U
      : never
    : never

export type Enums<
  DefaultSchemaEnumNameOrOptions extends
    keyof DefaultSchema['Enums'] | { schema: keyof DatabaseWithoutInternals },
  EnumName extends (DefaultSchemaEnumNameOrOptions extends {
    schema: keyof DatabaseWithoutInternals
  }
    ? keyof DatabaseWithoutInternals[DefaultSchemaEnumNameOrOptions['schema']]['Enums']
    : never) = never,
> = DefaultSchemaEnumNameOrOptions extends { schema: keyof DatabaseWithoutInternals }
  ? DatabaseWithoutInternals[DefaultSchemaEnumNameOrOptions['schema']]['Enums'][EnumName]
  : DefaultSchemaEnumNameOrOptions extends keyof DefaultSchema['Enums']
    ? DefaultSchema['Enums'][DefaultSchemaEnumNameOrOptions]
    : never

export type CompositeTypes<
  PublicCompositeTypeNameOrOptions extends
    keyof DefaultSchema['CompositeTypes'] | { schema: keyof DatabaseWithoutInternals },
  CompositeTypeName extends (PublicCompositeTypeNameOrOptions extends {
    schema: keyof DatabaseWithoutInternals
  }
    ? keyof DatabaseWithoutInternals[PublicCompositeTypeNameOrOptions['schema']]['CompositeTypes']
    : never) = never,
> = PublicCompositeTypeNameOrOptions extends { schema: keyof DatabaseWithoutInternals }
  ? DatabaseWithoutInternals[PublicCompositeTypeNameOrOptions['schema']]['CompositeTypes'][CompositeTypeName]
  : PublicCompositeTypeNameOrOptions extends keyof DefaultSchema['CompositeTypes']
    ? DefaultSchema['CompositeTypes'][PublicCompositeTypeNameOrOptions]
    : never

export const Constants = {
  public: {
    Enums: {
      admin_role: ['owner', 'editor'],
      admin_status: ['active', 'suspended'],
      content_status: ['draft', 'published', 'archived'],
      media_status: ['draft', 'published', 'archived'],
      price_visibility: ['visible', 'request_quote'],
      product_availability: ['in_stock', 'out_of_stock', 'made_to_order'],
    },
  },
} as const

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
      ad_consent_records: {
        Row: {
          advertising: boolean
          choice: string
          created_at: string
          id: string
          notice_version: string
          visitor_key: string
        }
        ComputedFields: never
        Insert: {
          advertising: boolean
          choice: string
          created_at?: string
          id?: string
          notice_version: string
          visitor_key: string
        }
        Update: {
          advertising?: boolean
          choice?: string
          created_at?: string
          id?: string
          notice_version?: string
          visitor_key?: string
        }
        Relationships: []
      }
      admin_users: {
        Row: {
          created_at: string | null
          email: string
          role: string | null
          user_id: string
        }
        ComputedFields: never
        Insert: {
          created_at?: string | null
          email: string
          role?: string | null
          user_id: string
        }
        Update: {
          created_at?: string | null
          email?: string
          role?: string | null
          user_id?: string
        }
        Relationships: []
      }
      analytics_events: {
        Row: {
          browser: string | null
          country: string | null
          created_at: string | null
          device: string | null
          duration_ms: number | null
          event_type: string
          id: string
          is_bounce: boolean | null
          landing_path: string | null
          language: string | null
          os: string | null
          path: string | null
          project_slug: string | null
          referrer: string | null
          referrer_host: string | null
          screen: string | null
          scroll_depth: number | null
          session_id: string | null
          user_agent: string | null
          utm_campaign: string | null
          utm_content: string | null
          utm_medium: string | null
          utm_source: string | null
          utm_term: string | null
          value: Json | null
          visitor_id: string | null
        }
        ComputedFields: never
        Insert: {
          browser?: string | null
          country?: string | null
          created_at?: string | null
          device?: string | null
          duration_ms?: number | null
          event_type: string
          id?: string
          is_bounce?: boolean | null
          landing_path?: string | null
          language?: string | null
          os?: string | null
          path?: string | null
          project_slug?: string | null
          referrer?: string | null
          referrer_host?: string | null
          screen?: string | null
          scroll_depth?: number | null
          session_id?: string | null
          user_agent?: string | null
          utm_campaign?: string | null
          utm_content?: string | null
          utm_medium?: string | null
          utm_source?: string | null
          utm_term?: string | null
          value?: Json | null
          visitor_id?: string | null
        }
        Update: {
          browser?: string | null
          country?: string | null
          created_at?: string | null
          device?: string | null
          duration_ms?: number | null
          event_type?: string
          id?: string
          is_bounce?: boolean | null
          landing_path?: string | null
          language?: string | null
          os?: string | null
          path?: string | null
          project_slug?: string | null
          referrer?: string | null
          referrer_host?: string | null
          screen?: string | null
          scroll_depth?: number | null
          session_id?: string | null
          user_agent?: string | null
          utm_campaign?: string | null
          utm_content?: string | null
          utm_medium?: string | null
          utm_source?: string | null
          utm_term?: string | null
          value?: Json | null
          visitor_id?: string | null
        }
        Relationships: []
      }
      assistant_kb: {
        Row: {
          acoes: NonNullable<Json>
          ativo: boolean
          exemplos: string[]
          gatilhos: string[]
          id: string
          mostrar_na_home: boolean
          ordem: number
          palavras: string[]
          palavras_fortes: string[]
          pergunta: string
          relacionadas: string[]
          resposta: string
          status: string
          sugerir_em: string[]
          tema: string
          updated_at: string
        }
        ComputedFields: never
        Insert: {
          acoes?: NonNullable<Json>
          ativo?: boolean
          exemplos?: string[]
          gatilhos?: string[]
          id: string
          mostrar_na_home?: boolean
          ordem?: number
          palavras?: string[]
          palavras_fortes?: string[]
          pergunta: string
          relacionadas?: string[]
          resposta: string
          status?: string
          sugerir_em?: string[]
          tema: string
          updated_at?: string
        }
        Update: {
          acoes?: NonNullable<Json>
          ativo?: boolean
          exemplos?: string[]
          gatilhos?: string[]
          id?: string
          mostrar_na_home?: boolean
          ordem?: number
          palavras?: string[]
          palavras_fortes?: string[]
          pergunta?: string
          relacionadas?: string[]
          resposta?: string
          status?: string
          sugerir_em?: string[]
          tema?: string
          updated_at?: string
        }
        Relationships: []
      }
      assistant_kb_backup_20261027: {
        Row: {
          acoes: Json | null
          ativo: boolean | null
          exemplos: string[] | null
          gatilhos: string[] | null
          id: string | null
          mostrar_na_home: boolean | null
          ordem: number | null
          palavras: string[] | null
          palavras_fortes: string[] | null
          pergunta: string | null
          relacionadas: string[] | null
          resposta: string | null
          status: string | null
          sugerir_em: string[] | null
          tema: string | null
          updated_at: string | null
        }
        ComputedFields: never
        Insert: {
          acoes?: Json | null
          ativo?: boolean | null
          exemplos?: string[] | null
          gatilhos?: string[] | null
          id?: string | null
          mostrar_na_home?: boolean | null
          ordem?: number | null
          palavras?: string[] | null
          palavras_fortes?: string[] | null
          pergunta?: string | null
          relacionadas?: string[] | null
          resposta?: string | null
          status?: string | null
          sugerir_em?: string[] | null
          tema?: string | null
          updated_at?: string | null
        }
        Update: {
          acoes?: Json | null
          ativo?: boolean | null
          exemplos?: string[] | null
          gatilhos?: string[] | null
          id?: string | null
          mostrar_na_home?: boolean | null
          ordem?: number | null
          palavras?: string[] | null
          palavras_fortes?: string[] | null
          pergunta?: string | null
          relacionadas?: string[] | null
          resposta?: string | null
          status?: string | null
          sugerir_em?: string[] | null
          tema?: string | null
          updated_at?: string | null
        }
        Relationships: []
      }
      assistant_unanswered: {
        Row: {
          created_at: string
          id: string
          path: string | null
          pergunta: string
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          id?: string
          path?: string | null
          pergunta: string
        }
        Update: {
          created_at?: string
          id?: string
          path?: string | null
          pergunta?: string
        }
        Relationships: []
      }
      bewild_posts: {
        Row: {
          author: string
          body: string
          category: string | null
          content_updated_at: string | null
          cover_image: string | null
          created_at: string
          excerpt: string | null
          faq: NonNullable<Json>
          featured: boolean
          focus_keyword: string | null
          id: string
          meta_description: string | null
          meta_title: string | null
          og_image: string | null
          published: boolean
          published_at: string | null
          reading_time: number
          slug: string
          title: string
          updated_at: string
          youtube_video_id: string | null
        }
        ComputedFields: never
        Insert: {
          author?: string
          body?: string
          category?: string | null
          content_updated_at?: string | null
          cover_image?: string | null
          created_at?: string
          excerpt?: string | null
          faq?: NonNullable<Json>
          featured?: boolean
          focus_keyword?: string | null
          id?: string
          meta_description?: string | null
          meta_title?: string | null
          og_image?: string | null
          published?: boolean
          published_at?: string | null
          reading_time?: number
          slug: string
          title: string
          updated_at?: string
          youtube_video_id?: string | null
        }
        Update: {
          author?: string
          body?: string
          category?: string | null
          content_updated_at?: string | null
          cover_image?: string | null
          created_at?: string
          excerpt?: string | null
          faq?: NonNullable<Json>
          featured?: boolean
          focus_keyword?: string | null
          id?: string
          meta_description?: string | null
          meta_title?: string | null
          og_image?: string | null
          published?: boolean
          published_at?: string | null
          reading_time?: number
          slug?: string
          title?: string
          updated_at?: string
          youtube_video_id?: string | null
        }
        Relationships: []
      }
      bewild_posts_backup_20261026: {
        Row: {
          author: string | null
          body: string | null
          category: string | null
          content_updated_at: string | null
          cover_image: string | null
          created_at: string | null
          excerpt: string | null
          faq: Json | null
          featured: boolean | null
          focus_keyword: string | null
          id: string | null
          meta_description: string | null
          meta_title: string | null
          og_image: string | null
          published: boolean | null
          published_at: string | null
          reading_time: number | null
          slug: string | null
          title: string | null
          updated_at: string | null
          youtube_video_id: string | null
        }
        ComputedFields: never
        Insert: {
          author?: string | null
          body?: string | null
          category?: string | null
          content_updated_at?: string | null
          cover_image?: string | null
          created_at?: string | null
          excerpt?: string | null
          faq?: Json | null
          featured?: boolean | null
          focus_keyword?: string | null
          id?: string | null
          meta_description?: string | null
          meta_title?: string | null
          og_image?: string | null
          published?: boolean | null
          published_at?: string | null
          reading_time?: number | null
          slug?: string | null
          title?: string | null
          updated_at?: string | null
          youtube_video_id?: string | null
        }
        Update: {
          author?: string | null
          body?: string | null
          category?: string | null
          content_updated_at?: string | null
          cover_image?: string | null
          created_at?: string | null
          excerpt?: string | null
          faq?: Json | null
          featured?: boolean | null
          focus_keyword?: string | null
          id?: string | null
          meta_description?: string | null
          meta_title?: string | null
          og_image?: string | null
          published?: boolean | null
          published_at?: string | null
          reading_time?: number | null
          slug?: string | null
          title?: string | null
          updated_at?: string | null
          youtube_video_id?: string | null
        }
        Relationships: []
      }
      bewild_posts_backup_20261027: {
        Row: {
          author: string | null
          body: string | null
          category: string | null
          content_updated_at: string | null
          cover_image: string | null
          created_at: string | null
          excerpt: string | null
          faq: Json | null
          featured: boolean | null
          focus_keyword: string | null
          id: string | null
          meta_description: string | null
          meta_title: string | null
          og_image: string | null
          published: boolean | null
          published_at: string | null
          reading_time: number | null
          slug: string | null
          title: string | null
          updated_at: string | null
          youtube_video_id: string | null
        }
        ComputedFields: never
        Insert: {
          author?: string | null
          body?: string | null
          category?: string | null
          content_updated_at?: string | null
          cover_image?: string | null
          created_at?: string | null
          excerpt?: string | null
          faq?: Json | null
          featured?: boolean | null
          focus_keyword?: string | null
          id?: string | null
          meta_description?: string | null
          meta_title?: string | null
          og_image?: string | null
          published?: boolean | null
          published_at?: string | null
          reading_time?: number | null
          slug?: string | null
          title?: string | null
          updated_at?: string | null
          youtube_video_id?: string | null
        }
        Update: {
          author?: string | null
          body?: string | null
          category?: string | null
          content_updated_at?: string | null
          cover_image?: string | null
          created_at?: string | null
          excerpt?: string | null
          faq?: Json | null
          featured?: boolean | null
          focus_keyword?: string | null
          id?: string | null
          meta_description?: string | null
          meta_title?: string | null
          og_image?: string | null
          published?: boolean | null
          published_at?: string | null
          reading_time?: number | null
          slug?: string | null
          title?: string | null
          updated_at?: string | null
          youtube_video_id?: string | null
        }
        Relationships: []
      }
      bewild_posts_backup_20261108: {
        Row: {
          author: string | null
          body: string | null
          category: string | null
          content_updated_at: string | null
          cover_image: string | null
          created_at: string | null
          excerpt: string | null
          faq: Json | null
          featured: boolean | null
          focus_keyword: string | null
          id: string | null
          meta_description: string | null
          meta_title: string | null
          og_image: string | null
          published: boolean | null
          published_at: string | null
          reading_time: number | null
          slug: string | null
          title: string | null
          updated_at: string | null
          youtube_video_id: string | null
        }
        ComputedFields: never
        Insert: {
          author?: string | null
          body?: string | null
          category?: string | null
          content_updated_at?: string | null
          cover_image?: string | null
          created_at?: string | null
          excerpt?: string | null
          faq?: Json | null
          featured?: boolean | null
          focus_keyword?: string | null
          id?: string | null
          meta_description?: string | null
          meta_title?: string | null
          og_image?: string | null
          published?: boolean | null
          published_at?: string | null
          reading_time?: number | null
          slug?: string | null
          title?: string | null
          updated_at?: string | null
          youtube_video_id?: string | null
        }
        Update: {
          author?: string | null
          body?: string | null
          category?: string | null
          content_updated_at?: string | null
          cover_image?: string | null
          created_at?: string | null
          excerpt?: string | null
          faq?: Json | null
          featured?: boolean | null
          focus_keyword?: string | null
          id?: string | null
          meta_description?: string | null
          meta_title?: string | null
          og_image?: string | null
          published?: boolean | null
          published_at?: string | null
          reading_time?: number | null
          slug?: string | null
          title?: string | null
          updated_at?: string | null
          youtube_video_id?: string | null
        }
        Relationships: []
      }
      bewild_posts_backup_20261109: {
        Row: {
          author: string | null
          body: string | null
          category: string | null
          content_updated_at: string | null
          cover_image: string | null
          created_at: string | null
          excerpt: string | null
          faq: Json | null
          featured: boolean | null
          focus_keyword: string | null
          id: string | null
          meta_description: string | null
          meta_title: string | null
          og_image: string | null
          published: boolean | null
          published_at: string | null
          reading_time: number | null
          slug: string | null
          title: string | null
          updated_at: string | null
          youtube_video_id: string | null
        }
        ComputedFields: never
        Insert: {
          author?: string | null
          body?: string | null
          category?: string | null
          content_updated_at?: string | null
          cover_image?: string | null
          created_at?: string | null
          excerpt?: string | null
          faq?: Json | null
          featured?: boolean | null
          focus_keyword?: string | null
          id?: string | null
          meta_description?: string | null
          meta_title?: string | null
          og_image?: string | null
          published?: boolean | null
          published_at?: string | null
          reading_time?: number | null
          slug?: string | null
          title?: string | null
          updated_at?: string | null
          youtube_video_id?: string | null
        }
        Update: {
          author?: string | null
          body?: string | null
          category?: string | null
          content_updated_at?: string | null
          cover_image?: string | null
          created_at?: string | null
          excerpt?: string | null
          faq?: Json | null
          featured?: boolean | null
          focus_keyword?: string | null
          id?: string | null
          meta_description?: string | null
          meta_title?: string | null
          og_image?: string | null
          published?: boolean | null
          published_at?: string | null
          reading_time?: number | null
          slug?: string | null
          title?: string | null
          updated_at?: string | null
          youtube_video_id?: string | null
        }
        Relationships: []
      }
      bewild_posts_backup_20261110: {
        Row: {
          author: string | null
          body: string | null
          category: string | null
          content_updated_at: string | null
          cover_image: string | null
          created_at: string | null
          excerpt: string | null
          faq: Json | null
          featured: boolean | null
          focus_keyword: string | null
          id: string | null
          meta_description: string | null
          meta_title: string | null
          og_image: string | null
          published: boolean | null
          published_at: string | null
          reading_time: number | null
          slug: string | null
          title: string | null
          updated_at: string | null
          youtube_video_id: string | null
        }
        ComputedFields: never
        Insert: {
          author?: string | null
          body?: string | null
          category?: string | null
          content_updated_at?: string | null
          cover_image?: string | null
          created_at?: string | null
          excerpt?: string | null
          faq?: Json | null
          featured?: boolean | null
          focus_keyword?: string | null
          id?: string | null
          meta_description?: string | null
          meta_title?: string | null
          og_image?: string | null
          published?: boolean | null
          published_at?: string | null
          reading_time?: number | null
          slug?: string | null
          title?: string | null
          updated_at?: string | null
          youtube_video_id?: string | null
        }
        Update: {
          author?: string | null
          body?: string | null
          category?: string | null
          content_updated_at?: string | null
          cover_image?: string | null
          created_at?: string | null
          excerpt?: string | null
          faq?: Json | null
          featured?: boolean | null
          focus_keyword?: string | null
          id?: string | null
          meta_description?: string | null
          meta_title?: string | null
          og_image?: string | null
          published?: boolean | null
          published_at?: string | null
          reading_time?: number | null
          slug?: string | null
          title?: string | null
          updated_at?: string | null
          youtube_video_id?: string | null
        }
        Relationships: []
      }
      bewild_posts_backup_20261110_nbr: {
        Row: {
          author: string | null
          body: string | null
          category: string | null
          content_updated_at: string | null
          cover_image: string | null
          created_at: string | null
          excerpt: string | null
          faq: Json | null
          featured: boolean | null
          focus_keyword: string | null
          id: string | null
          meta_description: string | null
          meta_title: string | null
          og_image: string | null
          published: boolean | null
          published_at: string | null
          reading_time: number | null
          slug: string | null
          title: string | null
          updated_at: string | null
          youtube_video_id: string | null
        }
        ComputedFields: never
        Insert: {
          author?: string | null
          body?: string | null
          category?: string | null
          content_updated_at?: string | null
          cover_image?: string | null
          created_at?: string | null
          excerpt?: string | null
          faq?: Json | null
          featured?: boolean | null
          focus_keyword?: string | null
          id?: string | null
          meta_description?: string | null
          meta_title?: string | null
          og_image?: string | null
          published?: boolean | null
          published_at?: string | null
          reading_time?: number | null
          slug?: string | null
          title?: string | null
          updated_at?: string | null
          youtube_video_id?: string | null
        }
        Update: {
          author?: string | null
          body?: string | null
          category?: string | null
          content_updated_at?: string | null
          cover_image?: string | null
          created_at?: string | null
          excerpt?: string | null
          faq?: Json | null
          featured?: boolean | null
          focus_keyword?: string | null
          id?: string | null
          meta_description?: string | null
          meta_title?: string | null
          og_image?: string | null
          published?: boolean | null
          published_at?: string | null
          reading_time?: number | null
          slug?: string | null
          title?: string | null
          updated_at?: string | null
          youtube_video_id?: string | null
        }
        Relationships: []
      }
      bewild_posts_backup_20261115: {
        Row: {
          author: string | null
          body: string | null
          category: string | null
          content_updated_at: string | null
          cover_image: string | null
          created_at: string | null
          excerpt: string | null
          faq: Json | null
          featured: boolean | null
          focus_keyword: string | null
          id: string | null
          meta_description: string | null
          meta_title: string | null
          og_image: string | null
          published: boolean | null
          published_at: string | null
          reading_time: number | null
          slug: string | null
          title: string | null
          updated_at: string | null
          youtube_video_id: string | null
        }
        ComputedFields: never
        Insert: {
          author?: string | null
          body?: string | null
          category?: string | null
          content_updated_at?: string | null
          cover_image?: string | null
          created_at?: string | null
          excerpt?: string | null
          faq?: Json | null
          featured?: boolean | null
          focus_keyword?: string | null
          id?: string | null
          meta_description?: string | null
          meta_title?: string | null
          og_image?: string | null
          published?: boolean | null
          published_at?: string | null
          reading_time?: number | null
          slug?: string | null
          title?: string | null
          updated_at?: string | null
          youtube_video_id?: string | null
        }
        Update: {
          author?: string | null
          body?: string | null
          category?: string | null
          content_updated_at?: string | null
          cover_image?: string | null
          created_at?: string | null
          excerpt?: string | null
          faq?: Json | null
          featured?: boolean | null
          focus_keyword?: string | null
          id?: string | null
          meta_description?: string | null
          meta_title?: string | null
          og_image?: string | null
          published?: boolean | null
          published_at?: string | null
          reading_time?: number | null
          slug?: string | null
          title?: string | null
          updated_at?: string | null
          youtube_video_id?: string | null
        }
        Relationships: []
      }
      bewild_posts_backup_20261116_indice: {
        Row: {
          author: string | null
          body: string | null
          category: string | null
          content_updated_at: string | null
          cover_image: string | null
          created_at: string | null
          excerpt: string | null
          faq: Json | null
          featured: boolean | null
          focus_keyword: string | null
          id: string | null
          meta_description: string | null
          meta_title: string | null
          og_image: string | null
          published: boolean | null
          published_at: string | null
          reading_time: number | null
          slug: string | null
          title: string | null
          updated_at: string | null
          youtube_video_id: string | null
        }
        ComputedFields: never
        Insert: {
          author?: string | null
          body?: string | null
          category?: string | null
          content_updated_at?: string | null
          cover_image?: string | null
          created_at?: string | null
          excerpt?: string | null
          faq?: Json | null
          featured?: boolean | null
          focus_keyword?: string | null
          id?: string | null
          meta_description?: string | null
          meta_title?: string | null
          og_image?: string | null
          published?: boolean | null
          published_at?: string | null
          reading_time?: number | null
          slug?: string | null
          title?: string | null
          updated_at?: string | null
          youtube_video_id?: string | null
        }
        Update: {
          author?: string | null
          body?: string | null
          category?: string | null
          content_updated_at?: string | null
          cover_image?: string | null
          created_at?: string | null
          excerpt?: string | null
          faq?: Json | null
          featured?: boolean | null
          focus_keyword?: string | null
          id?: string | null
          meta_description?: string | null
          meta_title?: string | null
          og_image?: string | null
          published?: boolean | null
          published_at?: string | null
          reading_time?: number | null
          slug?: string | null
          title?: string | null
          updated_at?: string | null
          youtube_video_id?: string | null
        }
        Relationships: []
      }
      bewild_posts_backup_20261116_pilar_leitura: {
        Row: {
          author: string | null
          body: string | null
          category: string | null
          content_updated_at: string | null
          cover_image: string | null
          created_at: string | null
          excerpt: string | null
          faq: Json | null
          featured: boolean | null
          focus_keyword: string | null
          id: string | null
          meta_description: string | null
          meta_title: string | null
          og_image: string | null
          published: boolean | null
          published_at: string | null
          reading_time: number | null
          slug: string | null
          title: string | null
          updated_at: string | null
          youtube_video_id: string | null
        }
        ComputedFields: never
        Insert: {
          author?: string | null
          body?: string | null
          category?: string | null
          content_updated_at?: string | null
          cover_image?: string | null
          created_at?: string | null
          excerpt?: string | null
          faq?: Json | null
          featured?: boolean | null
          focus_keyword?: string | null
          id?: string | null
          meta_description?: string | null
          meta_title?: string | null
          og_image?: string | null
          published?: boolean | null
          published_at?: string | null
          reading_time?: number | null
          slug?: string | null
          title?: string | null
          updated_at?: string | null
          youtube_video_id?: string | null
        }
        Update: {
          author?: string | null
          body?: string | null
          category?: string | null
          content_updated_at?: string | null
          cover_image?: string | null
          created_at?: string | null
          excerpt?: string | null
          faq?: Json | null
          featured?: boolean | null
          focus_keyword?: string | null
          id?: string | null
          meta_description?: string | null
          meta_title?: string | null
          og_image?: string | null
          published?: boolean | null
          published_at?: string | null
          reading_time?: number | null
          slug?: string | null
          title?: string | null
          updated_at?: string | null
          youtube_video_id?: string | null
        }
        Relationships: []
      }
      bewild_posts_backup_20261118: {
        Row: {
          author: string
          body: string
          category: string | null
          content_updated_at: string | null
          cover_image: string | null
          created_at: string
          excerpt: string | null
          faq: NonNullable<Json>
          featured: boolean
          focus_keyword: string | null
          id: string
          meta_description: string | null
          meta_title: string | null
          og_image: string | null
          published: boolean
          published_at: string | null
          reading_time: number
          slug: string
          title: string
          updated_at: string
          youtube_video_id: string | null
        }
        ComputedFields: never
        Insert: {
          author?: string
          body?: string
          category?: string | null
          content_updated_at?: string | null
          cover_image?: string | null
          created_at?: string
          excerpt?: string | null
          faq?: NonNullable<Json>
          featured?: boolean
          focus_keyword?: string | null
          id?: string
          meta_description?: string | null
          meta_title?: string | null
          og_image?: string | null
          published?: boolean
          published_at?: string | null
          reading_time?: number
          slug: string
          title: string
          updated_at?: string
          youtube_video_id?: string | null
        }
        Update: {
          author?: string
          body?: string
          category?: string | null
          content_updated_at?: string | null
          cover_image?: string | null
          created_at?: string
          excerpt?: string | null
          faq?: NonNullable<Json>
          featured?: boolean
          focus_keyword?: string | null
          id?: string
          meta_description?: string | null
          meta_title?: string | null
          og_image?: string | null
          published?: boolean
          published_at?: string | null
          reading_time?: number
          slug?: string
          title?: string
          updated_at?: string
          youtube_video_id?: string | null
        }
        Relationships: []
      }
      bewild_posts_backup_20261118_modelos: {
        Row: {
          author: string | null
          body: string | null
          category: string | null
          content_updated_at: string | null
          cover_image: string | null
          created_at: string | null
          excerpt: string | null
          faq: Json | null
          featured: boolean | null
          focus_keyword: string | null
          id: string | null
          meta_description: string | null
          meta_title: string | null
          og_image: string | null
          published: boolean | null
          published_at: string | null
          reading_time: number | null
          slug: string | null
          title: string | null
          updated_at: string | null
          youtube_video_id: string | null
        }
        ComputedFields: never
        Insert: {
          author?: string | null
          body?: string | null
          category?: string | null
          content_updated_at?: string | null
          cover_image?: string | null
          created_at?: string | null
          excerpt?: string | null
          faq?: Json | null
          featured?: boolean | null
          focus_keyword?: string | null
          id?: string | null
          meta_description?: string | null
          meta_title?: string | null
          og_image?: string | null
          published?: boolean | null
          published_at?: string | null
          reading_time?: number | null
          slug?: string | null
          title?: string | null
          updated_at?: string | null
          youtube_video_id?: string | null
        }
        Update: {
          author?: string | null
          body?: string | null
          category?: string | null
          content_updated_at?: string | null
          cover_image?: string | null
          created_at?: string | null
          excerpt?: string | null
          faq?: Json | null
          featured?: boolean | null
          focus_keyword?: string | null
          id?: string | null
          meta_description?: string | null
          meta_title?: string | null
          og_image?: string | null
          published?: boolean | null
          published_at?: string | null
          reading_time?: number | null
          slug?: string | null
          title?: string | null
          updated_at?: string | null
          youtube_video_id?: string | null
        }
        Relationships: []
      }
      bewild_posts_backup_20261118_prazo: {
        Row: {
          author: string | null
          body: string | null
          category: string | null
          content_updated_at: string | null
          cover_image: string | null
          created_at: string | null
          excerpt: string | null
          faq: Json | null
          featured: boolean | null
          focus_keyword: string | null
          id: string | null
          meta_description: string | null
          meta_title: string | null
          og_image: string | null
          published: boolean | null
          published_at: string | null
          reading_time: number | null
          slug: string | null
          title: string | null
          updated_at: string | null
          youtube_video_id: string | null
        }
        ComputedFields: never
        Insert: {
          author?: string | null
          body?: string | null
          category?: string | null
          content_updated_at?: string | null
          cover_image?: string | null
          created_at?: string | null
          excerpt?: string | null
          faq?: Json | null
          featured?: boolean | null
          focus_keyword?: string | null
          id?: string | null
          meta_description?: string | null
          meta_title?: string | null
          og_image?: string | null
          published?: boolean | null
          published_at?: string | null
          reading_time?: number | null
          slug?: string | null
          title?: string | null
          updated_at?: string | null
          youtube_video_id?: string | null
        }
        Update: {
          author?: string | null
          body?: string | null
          category?: string | null
          content_updated_at?: string | null
          cover_image?: string | null
          created_at?: string | null
          excerpt?: string | null
          faq?: Json | null
          featured?: boolean | null
          focus_keyword?: string | null
          id?: string | null
          meta_description?: string | null
          meta_title?: string | null
          og_image?: string | null
          published?: boolean | null
          published_at?: string | null
          reading_time?: number | null
          slug?: string | null
          title?: string | null
          updated_at?: string | null
          youtube_video_id?: string | null
        }
        Relationships: []
      }
      bewild_posts_backup_20261118_revisor: {
        Row: {
          author: string | null
          body: string | null
          category: string | null
          content_updated_at: string | null
          cover_image: string | null
          created_at: string | null
          excerpt: string | null
          faq: Json | null
          featured: boolean | null
          focus_keyword: string | null
          id: string | null
          meta_description: string | null
          meta_title: string | null
          og_image: string | null
          published: boolean | null
          published_at: string | null
          reading_time: number | null
          slug: string | null
          title: string | null
          updated_at: string | null
          youtube_video_id: string | null
        }
        ComputedFields: never
        Insert: {
          author?: string | null
          body?: string | null
          category?: string | null
          content_updated_at?: string | null
          cover_image?: string | null
          created_at?: string | null
          excerpt?: string | null
          faq?: Json | null
          featured?: boolean | null
          focus_keyword?: string | null
          id?: string | null
          meta_description?: string | null
          meta_title?: string | null
          og_image?: string | null
          published?: boolean | null
          published_at?: string | null
          reading_time?: number | null
          slug?: string | null
          title?: string | null
          updated_at?: string | null
          youtube_video_id?: string | null
        }
        Update: {
          author?: string | null
          body?: string | null
          category?: string | null
          content_updated_at?: string | null
          cover_image?: string | null
          created_at?: string | null
          excerpt?: string | null
          faq?: Json | null
          featured?: boolean | null
          focus_keyword?: string | null
          id?: string | null
          meta_description?: string | null
          meta_title?: string | null
          og_image?: string | null
          published?: boolean | null
          published_at?: string | null
          reading_time?: number | null
          slug?: string | null
          title?: string | null
          updated_at?: string | null
          youtube_video_id?: string | null
        }
        Relationships: []
      }
      bewild_posts_backup_20261118_tabela: {
        Row: {
          author: string | null
          body: string | null
          category: string | null
          content_updated_at: string | null
          cover_image: string | null
          created_at: string | null
          excerpt: string | null
          faq: Json | null
          featured: boolean | null
          focus_keyword: string | null
          id: string | null
          meta_description: string | null
          meta_title: string | null
          og_image: string | null
          published: boolean | null
          published_at: string | null
          reading_time: number | null
          slug: string | null
          title: string | null
          updated_at: string | null
          youtube_video_id: string | null
        }
        ComputedFields: never
        Insert: {
          author?: string | null
          body?: string | null
          category?: string | null
          content_updated_at?: string | null
          cover_image?: string | null
          created_at?: string | null
          excerpt?: string | null
          faq?: Json | null
          featured?: boolean | null
          focus_keyword?: string | null
          id?: string | null
          meta_description?: string | null
          meta_title?: string | null
          og_image?: string | null
          published?: boolean | null
          published_at?: string | null
          reading_time?: number | null
          slug?: string | null
          title?: string | null
          updated_at?: string | null
          youtube_video_id?: string | null
        }
        Update: {
          author?: string | null
          body?: string | null
          category?: string | null
          content_updated_at?: string | null
          cover_image?: string | null
          created_at?: string | null
          excerpt?: string | null
          faq?: Json | null
          featured?: boolean | null
          focus_keyword?: string | null
          id?: string | null
          meta_description?: string | null
          meta_title?: string | null
          og_image?: string | null
          published?: boolean | null
          published_at?: string | null
          reading_time?: number | null
          slug?: string | null
          title?: string | null
          updated_at?: string | null
          youtube_video_id?: string | null
        }
        Relationships: []
      }
      bewild_posts_backup_20261124_bairros: {
        Row: {
          author: string | null
          body: string | null
          category: string | null
          content_updated_at: string | null
          cover_image: string | null
          created_at: string | null
          excerpt: string | null
          faq: Json | null
          featured: boolean | null
          focus_keyword: string | null
          id: string | null
          meta_description: string | null
          meta_title: string | null
          og_image: string | null
          published: boolean | null
          published_at: string | null
          reading_time: number | null
          slug: string | null
          title: string | null
          updated_at: string | null
          youtube_video_id: string | null
        }
        ComputedFields: never
        Insert: {
          author?: string | null
          body?: string | null
          category?: string | null
          content_updated_at?: string | null
          cover_image?: string | null
          created_at?: string | null
          excerpt?: string | null
          faq?: Json | null
          featured?: boolean | null
          focus_keyword?: string | null
          id?: string | null
          meta_description?: string | null
          meta_title?: string | null
          og_image?: string | null
          published?: boolean | null
          published_at?: string | null
          reading_time?: number | null
          slug?: string | null
          title?: string | null
          updated_at?: string | null
          youtube_video_id?: string | null
        }
        Update: {
          author?: string | null
          body?: string | null
          category?: string | null
          content_updated_at?: string | null
          cover_image?: string | null
          created_at?: string | null
          excerpt?: string | null
          faq?: Json | null
          featured?: boolean | null
          focus_keyword?: string | null
          id?: string | null
          meta_description?: string | null
          meta_title?: string | null
          og_image?: string | null
          published?: boolean | null
          published_at?: string | null
          reading_time?: number | null
          slug?: string | null
          title?: string | null
          updated_at?: string | null
          youtube_video_id?: string | null
        }
        Relationships: []
      }
      bewild_posts_backup_20261124_graficos_celular: {
        Row: {
          author: string | null
          body: string | null
          category: string | null
          content_updated_at: string | null
          cover_image: string | null
          created_at: string | null
          excerpt: string | null
          faq: Json | null
          featured: boolean | null
          focus_keyword: string | null
          id: string | null
          meta_description: string | null
          meta_title: string | null
          og_image: string | null
          published: boolean | null
          published_at: string | null
          reading_time: number | null
          slug: string | null
          title: string | null
          updated_at: string | null
          youtube_video_id: string | null
        }
        ComputedFields: never
        Insert: {
          author?: string | null
          body?: string | null
          category?: string | null
          content_updated_at?: string | null
          cover_image?: string | null
          created_at?: string | null
          excerpt?: string | null
          faq?: Json | null
          featured?: boolean | null
          focus_keyword?: string | null
          id?: string | null
          meta_description?: string | null
          meta_title?: string | null
          og_image?: string | null
          published?: boolean | null
          published_at?: string | null
          reading_time?: number | null
          slug?: string | null
          title?: string | null
          updated_at?: string | null
          youtube_video_id?: string | null
        }
        Update: {
          author?: string | null
          body?: string | null
          category?: string | null
          content_updated_at?: string | null
          cover_image?: string | null
          created_at?: string | null
          excerpt?: string | null
          faq?: Json | null
          featured?: boolean | null
          focus_keyword?: string | null
          id?: string | null
          meta_description?: string | null
          meta_title?: string | null
          og_image?: string | null
          published?: boolean | null
          published_at?: string | null
          reading_time?: number | null
          slug?: string | null
          title?: string | null
          updated_at?: string | null
          youtube_video_id?: string | null
        }
        Relationships: []
      }
      bewild_posts_backup_20261124_links_perfil: {
        Row: {
          author: string | null
          body: string | null
          category: string | null
          content_updated_at: string | null
          cover_image: string | null
          created_at: string | null
          excerpt: string | null
          faq: Json | null
          featured: boolean | null
          focus_keyword: string | null
          id: string | null
          meta_description: string | null
          meta_title: string | null
          og_image: string | null
          published: boolean | null
          published_at: string | null
          reading_time: number | null
          slug: string | null
          title: string | null
          updated_at: string | null
          youtube_video_id: string | null
        }
        ComputedFields: never
        Insert: {
          author?: string | null
          body?: string | null
          category?: string | null
          content_updated_at?: string | null
          cover_image?: string | null
          created_at?: string | null
          excerpt?: string | null
          faq?: Json | null
          featured?: boolean | null
          focus_keyword?: string | null
          id?: string | null
          meta_description?: string | null
          meta_title?: string | null
          og_image?: string | null
          published?: boolean | null
          published_at?: string | null
          reading_time?: number | null
          slug?: string | null
          title?: string | null
          updated_at?: string | null
          youtube_video_id?: string | null
        }
        Update: {
          author?: string | null
          body?: string | null
          category?: string | null
          content_updated_at?: string | null
          cover_image?: string | null
          created_at?: string | null
          excerpt?: string | null
          faq?: Json | null
          featured?: boolean | null
          focus_keyword?: string | null
          id?: string | null
          meta_description?: string | null
          meta_title?: string | null
          og_image?: string | null
          published?: boolean | null
          published_at?: string | null
          reading_time?: number | null
          slug?: string | null
          title?: string | null
          updated_at?: string | null
          youtube_video_id?: string | null
        }
        Relationships: []
      }
      bewild_posts_backup_20261124_perfil: {
        Row: {
          author: string | null
          body: string | null
          category: string | null
          content_updated_at: string | null
          cover_image: string | null
          created_at: string | null
          excerpt: string | null
          faq: Json | null
          featured: boolean | null
          focus_keyword: string | null
          id: string | null
          meta_description: string | null
          meta_title: string | null
          og_image: string | null
          published: boolean | null
          published_at: string | null
          reading_time: number | null
          slug: string | null
          title: string | null
          updated_at: string | null
          youtube_video_id: string | null
        }
        ComputedFields: never
        Insert: {
          author?: string | null
          body?: string | null
          category?: string | null
          content_updated_at?: string | null
          cover_image?: string | null
          created_at?: string | null
          excerpt?: string | null
          faq?: Json | null
          featured?: boolean | null
          focus_keyword?: string | null
          id?: string | null
          meta_description?: string | null
          meta_title?: string | null
          og_image?: string | null
          published?: boolean | null
          published_at?: string | null
          reading_time?: number | null
          slug?: string | null
          title?: string | null
          updated_at?: string | null
          youtube_video_id?: string | null
        }
        Update: {
          author?: string | null
          body?: string | null
          category?: string | null
          content_updated_at?: string | null
          cover_image?: string | null
          created_at?: string | null
          excerpt?: string | null
          faq?: Json | null
          featured?: boolean | null
          focus_keyword?: string | null
          id?: string | null
          meta_description?: string | null
          meta_title?: string | null
          og_image?: string | null
          published?: boolean | null
          published_at?: string | null
          reading_time?: number | null
          slug?: string | null
          title?: string | null
          updated_at?: string | null
          youtube_video_id?: string | null
        }
        Relationships: []
      }
      bewild_posts_backup_20261124_perfil_data: {
        Row: {
          content_updated_at: string | null
          featured: boolean | null
          id: string | null
          published_at: string | null
          slug: string | null
          updated_at: string | null
        }
        ComputedFields: never
        Insert: {
          content_updated_at?: string | null
          featured?: boolean | null
          id?: string | null
          published_at?: string | null
          slug?: string | null
          updated_at?: string | null
        }
        Update: {
          content_updated_at?: string | null
          featured?: boolean | null
          id?: string | null
          published_at?: string | null
          slug?: string | null
          updated_at?: string | null
        }
        Relationships: []
      }
      bewild_posts_backup_20261124_perfil_v2: {
        Row: {
          author: string | null
          body: string | null
          category: string | null
          content_updated_at: string | null
          cover_image: string | null
          created_at: string | null
          excerpt: string | null
          faq: Json | null
          featured: boolean | null
          focus_keyword: string | null
          id: string | null
          meta_description: string | null
          meta_title: string | null
          og_image: string | null
          published: boolean | null
          published_at: string | null
          reading_time: number | null
          slug: string | null
          title: string | null
          updated_at: string | null
          youtube_video_id: string | null
        }
        ComputedFields: never
        Insert: {
          author?: string | null
          body?: string | null
          category?: string | null
          content_updated_at?: string | null
          cover_image?: string | null
          created_at?: string | null
          excerpt?: string | null
          faq?: Json | null
          featured?: boolean | null
          focus_keyword?: string | null
          id?: string | null
          meta_description?: string | null
          meta_title?: string | null
          og_image?: string | null
          published?: boolean | null
          published_at?: string | null
          reading_time?: number | null
          slug?: string | null
          title?: string | null
          updated_at?: string | null
          youtube_video_id?: string | null
        }
        Update: {
          author?: string | null
          body?: string | null
          category?: string | null
          content_updated_at?: string | null
          cover_image?: string | null
          created_at?: string | null
          excerpt?: string | null
          faq?: Json | null
          featured?: boolean | null
          focus_keyword?: string | null
          id?: string | null
          meta_description?: string | null
          meta_title?: string | null
          og_image?: string | null
          published?: boolean | null
          published_at?: string | null
          reading_time?: number | null
          slug?: string | null
          title?: string | null
          updated_at?: string | null
          youtube_video_id?: string | null
        }
        Relationships: []
      }
      bewild_posts_backup_20261124_perfil_v3: {
        Row: {
          author: string | null
          body: string | null
          category: string | null
          content_updated_at: string | null
          cover_image: string | null
          created_at: string | null
          excerpt: string | null
          faq: Json | null
          featured: boolean | null
          focus_keyword: string | null
          id: string | null
          meta_description: string | null
          meta_title: string | null
          og_image: string | null
          published: boolean | null
          published_at: string | null
          reading_time: number | null
          slug: string | null
          title: string | null
          updated_at: string | null
          youtube_video_id: string | null
        }
        ComputedFields: never
        Insert: {
          author?: string | null
          body?: string | null
          category?: string | null
          content_updated_at?: string | null
          cover_image?: string | null
          created_at?: string | null
          excerpt?: string | null
          faq?: Json | null
          featured?: boolean | null
          focus_keyword?: string | null
          id?: string | null
          meta_description?: string | null
          meta_title?: string | null
          og_image?: string | null
          published?: boolean | null
          published_at?: string | null
          reading_time?: number | null
          slug?: string | null
          title?: string | null
          updated_at?: string | null
          youtube_video_id?: string | null
        }
        Update: {
          author?: string | null
          body?: string | null
          category?: string | null
          content_updated_at?: string | null
          cover_image?: string | null
          created_at?: string | null
          excerpt?: string | null
          faq?: Json | null
          featured?: boolean | null
          focus_keyword?: string | null
          id?: string | null
          meta_description?: string | null
          meta_title?: string | null
          og_image?: string | null
          published?: boolean | null
          published_at?: string | null
          reading_time?: number | null
          slug?: string | null
          title?: string | null
          updated_at?: string | null
          youtube_video_id?: string | null
        }
        Relationships: []
      }
      bewild_posts_backup_20261124_perfil_v4: {
        Row: {
          author: string | null
          body: string | null
          category: string | null
          content_updated_at: string | null
          cover_image: string | null
          created_at: string | null
          excerpt: string | null
          faq: Json | null
          featured: boolean | null
          focus_keyword: string | null
          id: string | null
          meta_description: string | null
          meta_title: string | null
          og_image: string | null
          published: boolean | null
          published_at: string | null
          reading_time: number | null
          slug: string | null
          title: string | null
          updated_at: string | null
          youtube_video_id: string | null
        }
        ComputedFields: never
        Insert: {
          author?: string | null
          body?: string | null
          category?: string | null
          content_updated_at?: string | null
          cover_image?: string | null
          created_at?: string | null
          excerpt?: string | null
          faq?: Json | null
          featured?: boolean | null
          focus_keyword?: string | null
          id?: string | null
          meta_description?: string | null
          meta_title?: string | null
          og_image?: string | null
          published?: boolean | null
          published_at?: string | null
          reading_time?: number | null
          slug?: string | null
          title?: string | null
          updated_at?: string | null
          youtube_video_id?: string | null
        }
        Update: {
          author?: string | null
          body?: string | null
          category?: string | null
          content_updated_at?: string | null
          cover_image?: string | null
          created_at?: string | null
          excerpt?: string | null
          faq?: Json | null
          featured?: boolean | null
          focus_keyword?: string | null
          id?: string | null
          meta_description?: string | null
          meta_title?: string | null
          og_image?: string | null
          published?: boolean | null
          published_at?: string | null
          reading_time?: number | null
          slug?: string | null
          title?: string | null
          updated_at?: string | null
          youtube_video_id?: string | null
        }
        Relationships: []
      }
      bewild_posts_backup_20261124_perfil_v5: {
        Row: {
          author: string | null
          body: string | null
          category: string | null
          content_updated_at: string | null
          cover_image: string | null
          created_at: string | null
          excerpt: string | null
          faq: Json | null
          featured: boolean | null
          focus_keyword: string | null
          id: string | null
          meta_description: string | null
          meta_title: string | null
          og_image: string | null
          published: boolean | null
          published_at: string | null
          reading_time: number | null
          slug: string | null
          title: string | null
          updated_at: string | null
          youtube_video_id: string | null
        }
        ComputedFields: never
        Insert: {
          author?: string | null
          body?: string | null
          category?: string | null
          content_updated_at?: string | null
          cover_image?: string | null
          created_at?: string | null
          excerpt?: string | null
          faq?: Json | null
          featured?: boolean | null
          focus_keyword?: string | null
          id?: string | null
          meta_description?: string | null
          meta_title?: string | null
          og_image?: string | null
          published?: boolean | null
          published_at?: string | null
          reading_time?: number | null
          slug?: string | null
          title?: string | null
          updated_at?: string | null
          youtube_video_id?: string | null
        }
        Update: {
          author?: string | null
          body?: string | null
          category?: string | null
          content_updated_at?: string | null
          cover_image?: string | null
          created_at?: string | null
          excerpt?: string | null
          faq?: Json | null
          featured?: boolean | null
          focus_keyword?: string | null
          id?: string | null
          meta_description?: string | null
          meta_title?: string | null
          og_image?: string | null
          published?: boolean | null
          published_at?: string | null
          reading_time?: number | null
          slug?: string | null
          title?: string | null
          updated_at?: string | null
          youtube_video_id?: string | null
        }
        Relationships: []
      }
      bewild_posts_backup_20261124_pinheiros_brooklin: {
        Row: {
          author: string | null
          body: string | null
          category: string | null
          content_updated_at: string | null
          cover_image: string | null
          created_at: string | null
          excerpt: string | null
          faq: Json | null
          featured: boolean | null
          focus_keyword: string | null
          id: string | null
          meta_description: string | null
          meta_title: string | null
          og_image: string | null
          published: boolean | null
          published_at: string | null
          reading_time: number | null
          slug: string | null
          title: string | null
          updated_at: string | null
          youtube_video_id: string | null
        }
        ComputedFields: never
        Insert: {
          author?: string | null
          body?: string | null
          category?: string | null
          content_updated_at?: string | null
          cover_image?: string | null
          created_at?: string | null
          excerpt?: string | null
          faq?: Json | null
          featured?: boolean | null
          focus_keyword?: string | null
          id?: string | null
          meta_description?: string | null
          meta_title?: string | null
          og_image?: string | null
          published?: boolean | null
          published_at?: string | null
          reading_time?: number | null
          slug?: string | null
          title?: string | null
          updated_at?: string | null
          youtube_video_id?: string | null
        }
        Update: {
          author?: string | null
          body?: string | null
          category?: string | null
          content_updated_at?: string | null
          cover_image?: string | null
          created_at?: string | null
          excerpt?: string | null
          faq?: Json | null
          featured?: boolean | null
          focus_keyword?: string | null
          id?: string | null
          meta_description?: string | null
          meta_title?: string | null
          og_image?: string | null
          published?: boolean | null
          published_at?: string | null
          reading_time?: number | null
          slug?: string | null
          title?: string | null
          updated_at?: string | null
          youtube_video_id?: string | null
        }
        Relationships: []
      }
      bewild_posts_backup_20261127_afiliados: {
        Row: {
          author: string | null
          body: string | null
          category: string | null
          content_updated_at: string | null
          cover_image: string | null
          created_at: string | null
          excerpt: string | null
          faq: Json | null
          featured: boolean | null
          focus_keyword: string | null
          id: string | null
          meta_description: string | null
          meta_title: string | null
          og_image: string | null
          published: boolean | null
          published_at: string | null
          reading_time: number | null
          slug: string | null
          title: string | null
          updated_at: string | null
          youtube_video_id: string | null
        }
        ComputedFields: never
        Insert: {
          author?: string | null
          body?: string | null
          category?: string | null
          content_updated_at?: string | null
          cover_image?: string | null
          created_at?: string | null
          excerpt?: string | null
          faq?: Json | null
          featured?: boolean | null
          focus_keyword?: string | null
          id?: string | null
          meta_description?: string | null
          meta_title?: string | null
          og_image?: string | null
          published?: boolean | null
          published_at?: string | null
          reading_time?: number | null
          slug?: string | null
          title?: string | null
          updated_at?: string | null
          youtube_video_id?: string | null
        }
        Update: {
          author?: string | null
          body?: string | null
          category?: string | null
          content_updated_at?: string | null
          cover_image?: string | null
          created_at?: string | null
          excerpt?: string | null
          faq?: Json | null
          featured?: boolean | null
          focus_keyword?: string | null
          id?: string | null
          meta_description?: string | null
          meta_title?: string | null
          og_image?: string | null
          published?: boolean | null
          published_at?: string | null
          reading_time?: number | null
          slug?: string | null
          title?: string | null
          updated_at?: string | null
          youtube_video_id?: string | null
        }
        Relationships: []
      }
      bewild_posts_backup_20261127_corretores_v1: {
        Row: {
          body: string | null
          content_updated_at: string | null
          copiado_em: string | null
          faq: Json | null
          id: string | null
          reading_time: number | null
          slug: string | null
          updated_at: string | null
        }
        ComputedFields: never
        Insert: {
          body?: string | null
          content_updated_at?: string | null
          copiado_em?: string | null
          faq?: Json | null
          id?: string | null
          reading_time?: number | null
          slug?: string | null
          updated_at?: string | null
        }
        Update: {
          body?: string | null
          content_updated_at?: string | null
          copiado_em?: string | null
          faq?: Json | null
          id?: string | null
          reading_time?: number | null
          slug?: string | null
          updated_at?: string | null
        }
        Relationships: []
      }
      bewild_posts_backup_20261127_link_corretores: {
        Row: {
          body: string | null
          content_updated_at: string | null
          copiado_em: string | null
          id: string | null
          slug: string | null
          updated_at: string | null
        }
        ComputedFields: never
        Insert: {
          body?: string | null
          content_updated_at?: string | null
          copiado_em?: string | null
          id?: string | null
          slug?: string | null
          updated_at?: string | null
        }
        Update: {
          body?: string | null
          content_updated_at?: string | null
          copiado_em?: string | null
          id?: string | null
          slug?: string | null
          updated_at?: string | null
        }
        Relationships: []
      }
      bewild_posts_backup_20261127_titulos: {
        Row: {
          author: string | null
          body: string | null
          category: string | null
          content_updated_at: string | null
          cover_image: string | null
          created_at: string | null
          excerpt: string | null
          faq: Json | null
          featured: boolean | null
          focus_keyword: string | null
          id: string | null
          meta_description: string | null
          meta_title: string | null
          og_image: string | null
          published: boolean | null
          published_at: string | null
          reading_time: number | null
          slug: string | null
          title: string | null
          updated_at: string | null
          youtube_video_id: string | null
        }
        ComputedFields: never
        Insert: {
          author?: string | null
          body?: string | null
          category?: string | null
          content_updated_at?: string | null
          cover_image?: string | null
          created_at?: string | null
          excerpt?: string | null
          faq?: Json | null
          featured?: boolean | null
          focus_keyword?: string | null
          id?: string | null
          meta_description?: string | null
          meta_title?: string | null
          og_image?: string | null
          published?: boolean | null
          published_at?: string | null
          reading_time?: number | null
          slug?: string | null
          title?: string | null
          updated_at?: string | null
          youtube_video_id?: string | null
        }
        Update: {
          author?: string | null
          body?: string | null
          category?: string | null
          content_updated_at?: string | null
          cover_image?: string | null
          created_at?: string | null
          excerpt?: string | null
          faq?: Json | null
          featured?: boolean | null
          focus_keyword?: string | null
          id?: string | null
          meta_description?: string | null
          meta_title?: string | null
          og_image?: string | null
          published?: boolean | null
          published_at?: string | null
          reading_time?: number | null
          slug?: string | null
          title?: string | null
          updated_at?: string | null
          youtube_video_id?: string | null
        }
        Relationships: []
      }
      bewild_posts_backup_20261129_flip_custo_medido: {
        Row: {
          author: string | null
          body: string | null
          category: string | null
          content_updated_at: string | null
          cover_image: string | null
          created_at: string | null
          excerpt: string | null
          faq: Json | null
          featured: boolean | null
          focus_keyword: string | null
          id: string | null
          meta_description: string | null
          meta_title: string | null
          og_image: string | null
          published: boolean | null
          published_at: string | null
          reading_time: number | null
          slug: string | null
          title: string | null
          updated_at: string | null
          youtube_video_id: string | null
        }
        ComputedFields: never
        Insert: {
          author?: string | null
          body?: string | null
          category?: string | null
          content_updated_at?: string | null
          cover_image?: string | null
          created_at?: string | null
          excerpt?: string | null
          faq?: Json | null
          featured?: boolean | null
          focus_keyword?: string | null
          id?: string | null
          meta_description?: string | null
          meta_title?: string | null
          og_image?: string | null
          published?: boolean | null
          published_at?: string | null
          reading_time?: number | null
          slug?: string | null
          title?: string | null
          updated_at?: string | null
          youtube_video_id?: string | null
        }
        Update: {
          author?: string | null
          body?: string | null
          category?: string | null
          content_updated_at?: string | null
          cover_image?: string | null
          created_at?: string | null
          excerpt?: string | null
          faq?: Json | null
          featured?: boolean | null
          focus_keyword?: string | null
          id?: string | null
          meta_description?: string | null
          meta_title?: string | null
          og_image?: string | null
          published?: boolean | null
          published_at?: string | null
          reading_time?: number | null
          slug?: string | null
          title?: string | null
          updated_at?: string | null
          youtube_video_id?: string | null
        }
        Relationships: []
      }
      bewild_posts_backup_20261129_flip_figuras: {
        Row: {
          author: string | null
          body: string | null
          category: string | null
          content_updated_at: string | null
          cover_image: string | null
          created_at: string | null
          excerpt: string | null
          faq: Json | null
          featured: boolean | null
          focus_keyword: string | null
          id: string | null
          meta_description: string | null
          meta_title: string | null
          og_image: string | null
          published: boolean | null
          published_at: string | null
          reading_time: number | null
          slug: string | null
          title: string | null
          updated_at: string | null
          youtube_video_id: string | null
        }
        ComputedFields: never
        Insert: {
          author?: string | null
          body?: string | null
          category?: string | null
          content_updated_at?: string | null
          cover_image?: string | null
          created_at?: string | null
          excerpt?: string | null
          faq?: Json | null
          featured?: boolean | null
          focus_keyword?: string | null
          id?: string | null
          meta_description?: string | null
          meta_title?: string | null
          og_image?: string | null
          published?: boolean | null
          published_at?: string | null
          reading_time?: number | null
          slug?: string | null
          title?: string | null
          updated_at?: string | null
          youtube_video_id?: string | null
        }
        Update: {
          author?: string | null
          body?: string | null
          category?: string | null
          content_updated_at?: string | null
          cover_image?: string | null
          created_at?: string | null
          excerpt?: string | null
          faq?: Json | null
          featured?: boolean | null
          focus_keyword?: string | null
          id?: string | null
          meta_description?: string | null
          meta_title?: string | null
          og_image?: string | null
          published?: boolean | null
          published_at?: string | null
          reading_time?: number | null
          slug?: string | null
          title?: string | null
          updated_at?: string | null
          youtube_video_id?: string | null
        }
        Relationships: []
      }
      bewild_posts_backup_20261129_flip_revisao_estrutura: {
        Row: {
          author: string | null
          body: string | null
          category: string | null
          content_updated_at: string | null
          cover_image: string | null
          created_at: string | null
          excerpt: string | null
          faq: Json | null
          featured: boolean | null
          focus_keyword: string | null
          id: string | null
          meta_description: string | null
          meta_title: string | null
          og_image: string | null
          published: boolean | null
          published_at: string | null
          reading_time: number | null
          slug: string | null
          title: string | null
          updated_at: string | null
          youtube_video_id: string | null
        }
        ComputedFields: never
        Insert: {
          author?: string | null
          body?: string | null
          category?: string | null
          content_updated_at?: string | null
          cover_image?: string | null
          created_at?: string | null
          excerpt?: string | null
          faq?: Json | null
          featured?: boolean | null
          focus_keyword?: string | null
          id?: string | null
          meta_description?: string | null
          meta_title?: string | null
          og_image?: string | null
          published?: boolean | null
          published_at?: string | null
          reading_time?: number | null
          slug?: string | null
          title?: string | null
          updated_at?: string | null
          youtube_video_id?: string | null
        }
        Update: {
          author?: string | null
          body?: string | null
          category?: string | null
          content_updated_at?: string | null
          cover_image?: string | null
          created_at?: string | null
          excerpt?: string | null
          faq?: Json | null
          featured?: boolean | null
          focus_keyword?: string | null
          id?: string | null
          meta_description?: string | null
          meta_title?: string | null
          og_image?: string | null
          published?: boolean | null
          published_at?: string | null
          reading_time?: number | null
          slug?: string | null
          title?: string | null
          updated_at?: string | null
          youtube_video_id?: string | null
        }
        Relationships: []
      }
      bewild_posts_backup_20261129_links_flip: {
        Row: {
          author: string | null
          body: string | null
          category: string | null
          content_updated_at: string | null
          cover_image: string | null
          created_at: string | null
          excerpt: string | null
          faq: Json | null
          featured: boolean | null
          focus_keyword: string | null
          id: string | null
          meta_description: string | null
          meta_title: string | null
          og_image: string | null
          published: boolean | null
          published_at: string | null
          reading_time: number | null
          slug: string | null
          title: string | null
          updated_at: string | null
          youtube_video_id: string | null
        }
        ComputedFields: never
        Insert: {
          author?: string | null
          body?: string | null
          category?: string | null
          content_updated_at?: string | null
          cover_image?: string | null
          created_at?: string | null
          excerpt?: string | null
          faq?: Json | null
          featured?: boolean | null
          focus_keyword?: string | null
          id?: string | null
          meta_description?: string | null
          meta_title?: string | null
          og_image?: string | null
          published?: boolean | null
          published_at?: string | null
          reading_time?: number | null
          slug?: string | null
          title?: string | null
          updated_at?: string | null
          youtube_video_id?: string | null
        }
        Update: {
          author?: string | null
          body?: string | null
          category?: string | null
          content_updated_at?: string | null
          cover_image?: string | null
          created_at?: string | null
          excerpt?: string | null
          faq?: Json | null
          featured?: boolean | null
          focus_keyword?: string | null
          id?: string | null
          meta_description?: string | null
          meta_title?: string | null
          og_image?: string | null
          published?: boolean | null
          published_at?: string | null
          reading_time?: number | null
          slug?: string | null
          title?: string | null
          updated_at?: string | null
          youtube_video_id?: string | null
        }
        Relationships: []
      }
      bewild_posts_stage_pilar_20261116: {
        Row: {
          body: string | null
          created_at: string | null
          faq: Json | null
          slug: string
          src_sha: string | null
        }
        ComputedFields: never
        Insert: {
          body?: string | null
          created_at?: string | null
          faq?: Json | null
          slug: string
          src_sha?: string | null
        }
        Update: {
          body?: string | null
          created_at?: string | null
          faq?: Json | null
          slug?: string
          src_sha?: string | null
        }
        Relationships: []
      }
      blog_posts: {
        Row: {
          author_name: string | null
          author_role: string | null
          category: string | null
          content_html: string
          cover_alt: string | null
          cover_blur_data_url: string | null
          cover_url: string | null
          cover_url_md: string | null
          cover_url_sm: string | null
          created_at: string
          excerpt: string | null
          id: string
          og_image_url: string | null
          order_index: number | null
          published_at: string | null
          reading_minutes: number | null
          seo_description: string | null
          seo_keywords: string | null
          seo_title: string | null
          slug: string
          subtitle: string | null
          tags: string[] | null
          title: string
          updated_at: string
          visible: boolean
        }
        ComputedFields: never
        Insert: {
          author_name?: string | null
          author_role?: string | null
          category?: string | null
          content_html?: string
          cover_alt?: string | null
          cover_blur_data_url?: string | null
          cover_url?: string | null
          cover_url_md?: string | null
          cover_url_sm?: string | null
          created_at?: string
          excerpt?: string | null
          id?: string
          og_image_url?: string | null
          order_index?: number | null
          published_at?: string | null
          reading_minutes?: number | null
          seo_description?: string | null
          seo_keywords?: string | null
          seo_title?: string | null
          slug: string
          subtitle?: string | null
          tags?: string[] | null
          title: string
          updated_at?: string
          visible?: boolean
        }
        Update: {
          author_name?: string | null
          author_role?: string | null
          category?: string | null
          content_html?: string
          cover_alt?: string | null
          cover_blur_data_url?: string | null
          cover_url?: string | null
          cover_url_md?: string | null
          cover_url_sm?: string | null
          created_at?: string
          excerpt?: string | null
          id?: string
          og_image_url?: string | null
          order_index?: number | null
          published_at?: string | null
          reading_minutes?: number | null
          seo_description?: string | null
          seo_keywords?: string | null
          seo_title?: string | null
          slug?: string
          subtitle?: string | null
          tags?: string[] | null
          title?: string
          updated_at?: string
          visible?: boolean
        }
        Relationships: []
      }
      crash_reports: {
        Row: {
          app_version: string | null
          extra: Json | null
          id: string
          kind: string
          message: string
          occurred_at: string
          received_at: string
          recovered: boolean
          route: string | null
          session_id: string | null
          stack: string | null
          user_agent: string | null
        }
        ComputedFields: never
        Insert: {
          app_version?: string | null
          extra?: Json | null
          id?: string
          kind: string
          message: string
          occurred_at: string
          received_at?: string
          recovered?: boolean
          route?: string | null
          session_id?: string | null
          stack?: string | null
          user_agent?: string | null
        }
        Update: {
          app_version?: string | null
          extra?: Json | null
          id?: string
          kind?: string
          message?: string
          occurred_at?: string
          received_at?: string
          recovered?: boolean
          route?: string | null
          session_id?: string | null
          stack?: string | null
          user_agent?: string | null
        }
        Relationships: []
      }
      diagnostic_leads: {
        Row: {
          budget_range: string | null
          created_at: string
          email: string | null
          id: string
          internal_notes: string | null
          landing_path: string | null
          message: string | null
          name: string
          neighborhood: string | null
          property_type: string | null
          referrer: string | null
          scope: string[] | null
          square_meters: number | null
          status: string
          timeframe: string | null
          updated_at: string
          user_agent: string | null
          utm_campaign: string | null
          utm_medium: string | null
          utm_source: string | null
          whatsapp: string
        }
        ComputedFields: never
        Insert: {
          budget_range?: string | null
          created_at?: string
          email?: string | null
          id?: string
          internal_notes?: string | null
          landing_path?: string | null
          message?: string | null
          name: string
          neighborhood?: string | null
          property_type?: string | null
          referrer?: string | null
          scope?: string[] | null
          square_meters?: number | null
          status?: string
          timeframe?: string | null
          updated_at?: string
          user_agent?: string | null
          utm_campaign?: string | null
          utm_medium?: string | null
          utm_source?: string | null
          whatsapp: string
        }
        Update: {
          budget_range?: string | null
          created_at?: string
          email?: string | null
          id?: string
          internal_notes?: string | null
          landing_path?: string | null
          message?: string | null
          name?: string
          neighborhood?: string | null
          property_type?: string | null
          referrer?: string | null
          scope?: string[] | null
          square_meters?: number | null
          status?: string
          timeframe?: string | null
          updated_at?: string
          user_agent?: string | null
          utm_campaign?: string | null
          utm_medium?: string | null
          utm_source?: string | null
          whatsapp?: string
        }
        Relationships: []
      }
      edge_rate_limits: {
        Row: {
          hits: number
          key: string
          window_start: string
        }
        ComputedFields: never
        Insert: {
          hits?: number
          key: string
          window_start?: string
        }
        Update: {
          hits?: number
          key?: string
          window_start?: string
        }
        Relationships: []
      }
      engine_quality_outbox: {
        Row: {
          attempts: number
          created_at: string
          decision: string
          id: string
          last_error: string | null
          lead_id: string
          marked_at: string
          next_attempt_at: string
          outcome: string | null
          sent_at: string | null
          status: string
        }
        ComputedFields: never
        Insert: {
          attempts?: number
          created_at?: string
          decision: string
          id?: string
          last_error?: string | null
          lead_id: string
          marked_at: string
          next_attempt_at?: string
          outcome?: string | null
          sent_at?: string | null
          status?: string
        }
        Update: {
          attempts?: number
          created_at?: string
          decision?: string
          id?: string
          last_error?: string | null
          lead_id?: string
          marked_at?: string
          next_attempt_at?: string
          outcome?: string | null
          sent_at?: string | null
          status?: string
        }
        Relationships: [
          {
            foreignKeyName: "engine_quality_outbox_lead_id_fkey"
            columns: ["lead_id"]
            isOneToOne: false
            referencedRelation: "leads"
            referencedColumns: ["id"]
          },
        ]
      }
      export_keys: {
        Row: {
          created_at: string
          created_by: string | null
          created_by_email: string | null
          datasets: string[]
          id: string
          key_hash: string
          last_used_at: string | null
          name: string
          prefix: string
          revoked_at: string | null
          use_count: number
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          created_by?: string | null
          created_by_email?: string | null
          datasets: string[]
          id?: string
          key_hash: string
          last_used_at?: string | null
          name: string
          prefix: string
          revoked_at?: string | null
          use_count?: number
        }
        Update: {
          created_at?: string
          created_by?: string | null
          created_by_email?: string | null
          datasets?: string[]
          id?: string
          key_hash?: string
          last_used_at?: string | null
          name?: string
          prefix?: string
          revoked_at?: string | null
          use_count?: number
        }
        Relationships: []
      }
      external_api_connections: {
        Row: {
          created_at: string
          created_by: string
          encrypted_key: string
          id: string
          name: string
          provider: string
          updated_at: string
          website_url: string
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          created_by: string
          encrypted_key: string
          id?: string
          name: string
          provider?: string
          updated_at?: string
          website_url: string
        }
        Update: {
          created_at?: string
          created_by?: string
          encrypted_key?: string
          id?: string
          name?: string
          provider?: string
          updated_at?: string
          website_url?: string
        }
        Relationships: []
      }
      faq_items: {
        Row: {
          answer: string
          created_at: string
          id: string
          order_index: number
          question: string
          updated_at: string
          visible: boolean
        }
        ComputedFields: never
        Insert: {
          answer: string
          created_at?: string
          id?: string
          order_index?: number
          question: string
          updated_at?: string
          visible?: boolean
        }
        Update: {
          answer?: string
          created_at?: string
          id?: string
          order_index?: number
          question?: string
          updated_at?: string
          visible?: boolean
        }
        Relationships: []
      }
      google_ads_delivery_queue: {
        Row: {
          attempts: number
          callback_token: string
          created_at: string
          dedup_key: string
          event_at: string
          id: string
          kind: string
          lead_id: string
          lease_until: string | null
          next_attempt_at: string
          outcome: string | null
          request_id: string | null
          state: string
          transaction_id: string
        }
        ComputedFields: never
        Insert: {
          attempts?: number
          callback_token?: string
          created_at?: string
          dedup_key: string
          event_at: string
          id?: string
          kind: string
          lead_id: string
          lease_until?: string | null
          next_attempt_at?: string
          outcome?: string | null
          request_id?: string | null
          state?: string
          transaction_id: string
        }
        Update: {
          attempts?: number
          callback_token?: string
          created_at?: string
          dedup_key?: string
          event_at?: string
          id?: string
          kind?: string
          lead_id?: string
          lease_until?: string | null
          next_attempt_at?: string
          outcome?: string | null
          request_id?: string | null
          state?: string
          transaction_id?: string
        }
        Relationships: [
          {
            foreignKeyName: "google_ads_delivery_queue_lead_id_fkey"
            columns: ["lead_id"]
            isOneToOne: false
            referencedRelation: "leads"
            referencedColumns: ["id"]
          },
        ]
      }
      google_ads_delivery_settings: {
        Row: {
          activated_at: string | null
          enabled: boolean
          id: boolean
          qualification_import_disabled: boolean
        }
        ComputedFields: never
        Insert: {
          activated_at?: string | null
          enabled?: boolean
          id?: boolean
          qualification_import_disabled?: boolean
        }
        Update: {
          activated_at?: string | null
          enabled?: boolean
          id?: boolean
          qualification_import_disabled?: boolean
        }
        Relationships: []
      }
      image_alt_texts: {
        Row: {
          alt: string
          created_at: string
          model: string | null
          updated_at: string
          url: string
        }
        ComputedFields: never
        Insert: {
          alt: string
          created_at?: string
          model?: string | null
          updated_at?: string
          url: string
        }
        Update: {
          alt?: string
          created_at?: string
          model?: string | null
          updated_at?: string
          url?: string
        }
        Relationships: []
      }
      integration_log: {
        Row: {
          created_at: string
          detail: Json | null
          event_name: string | null
          http_status: number | null
          id: number
          integration: string
          lead_id: string | null
          status: string
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          detail?: Json | null
          event_name?: string | null
          http_status?: number | null
          id?: never
          integration: string
          lead_id?: string | null
          status: string
        }
        Update: {
          created_at?: string
          detail?: Json | null
          event_name?: string | null
          http_status?: number | null
          id?: never
          integration?: string
          lead_id?: string | null
          status?: string
        }
        Relationships: [
          {
            foreignKeyName: "integration_log_lead_id_fkey"
            columns: ["lead_id"]
            isOneToOne: false
            referencedRelation: "leads"
            referencedColumns: ["id"]
          },
        ]
      }
      lead_qualification_log: {
        Row: {
          changed_by: string | null
          changed_by_email: string | null
          created_at: string
          from_status: string | null
          id: string
          lead_id: string
          note: string | null
          to_status: string
        }
        ComputedFields: never
        Insert: {
          changed_by?: string | null
          changed_by_email?: string | null
          created_at?: string
          from_status?: string | null
          id?: string
          lead_id: string
          note?: string | null
          to_status: string
        }
        Update: {
          changed_by?: string | null
          changed_by_email?: string | null
          created_at?: string
          from_status?: string | null
          id?: string
          lead_id?: string
          note?: string | null
          to_status?: string
        }
        Relationships: [
          {
            foreignKeyName: "lead_qualification_log_lead_id_fkey"
            columns: ["lead_id"]
            isOneToOne: false
            referencedRelation: "leads"
            referencedColumns: ["id"]
          },
        ]
      }
      leads: {
        Row: {
          area_m2: number | null
          chaves: string | null
          consent_marketing: boolean | null
          consent_record_id: string | null
          consent_visitor_key: string | null
          created_at: string
          crm_deal_count: number | null
          crm_last_change_at: string | null
          crm_lost: boolean | null
          crm_max_stage_key: string | null
          crm_stage_key: string | null
          crm_stage_name: string | null
          crm_synced_at: string | null
          crm_won: boolean | null
          email: string | null
          event_id: string | null
          fbc: string | null
          fbclid: string | null
          fbp: string | null
          first_utm_campaign: string | null
          first_utm_medium: string | null
          first_utm_source: string | null
          form_path: string | null
          gclid: string | null
          id: string
          landing_path: string | null
          lead_source: string | null
          lives_in_sp: boolean | null
          location: string | null
          manual_qualification: string | null
          manual_qualification_at: string | null
          manual_qualification_reason: string | null
          manual_qualification_source: string | null
          message: string | null
          meta_lead_sent_at: string | null
          meta_qualified_sent_at: string | null
          name: string
          objetivo: string | null
          planta: string | null
          privacy_visited_before_submit: boolean | null
          referrer: string | null
          status: string
          submission_id: string | null
          updated_at: string
          user_agent: string | null
          utm_campaign: string | null
          utm_content: string | null
          utm_medium: string | null
          utm_source: string | null
          utm_term: string | null
          whatsapp: string
        }
        ComputedFields: never
        Insert: {
          area_m2?: number | null
          chaves?: string | null
          consent_marketing?: boolean | null
          consent_record_id?: string | null
          consent_visitor_key?: string | null
          created_at?: string
          crm_deal_count?: number | null
          crm_last_change_at?: string | null
          crm_lost?: boolean | null
          crm_max_stage_key?: string | null
          crm_stage_key?: string | null
          crm_stage_name?: string | null
          crm_synced_at?: string | null
          crm_won?: boolean | null
          email?: string | null
          event_id?: string | null
          fbc?: string | null
          fbclid?: string | null
          fbp?: string | null
          first_utm_campaign?: string | null
          first_utm_medium?: string | null
          first_utm_source?: string | null
          form_path?: string | null
          gclid?: string | null
          id?: string
          landing_path?: string | null
          lead_source?: string | null
          lives_in_sp?: boolean | null
          location?: string | null
          manual_qualification?: string | null
          manual_qualification_at?: string | null
          manual_qualification_reason?: string | null
          manual_qualification_source?: string | null
          message?: string | null
          meta_lead_sent_at?: string | null
          meta_qualified_sent_at?: string | null
          name: string
          objetivo?: string | null
          planta?: string | null
          privacy_visited_before_submit?: boolean | null
          referrer?: string | null
          status?: string
          submission_id?: string | null
          updated_at?: string
          user_agent?: string | null
          utm_campaign?: string | null
          utm_content?: string | null
          utm_medium?: string | null
          utm_source?: string | null
          utm_term?: string | null
          whatsapp: string
        }
        Update: {
          area_m2?: number | null
          chaves?: string | null
          consent_marketing?: boolean | null
          consent_record_id?: string | null
          consent_visitor_key?: string | null
          created_at?: string
          crm_deal_count?: number | null
          crm_last_change_at?: string | null
          crm_lost?: boolean | null
          crm_max_stage_key?: string | null
          crm_stage_key?: string | null
          crm_stage_name?: string | null
          crm_synced_at?: string | null
          crm_won?: boolean | null
          email?: string | null
          event_id?: string | null
          fbc?: string | null
          fbclid?: string | null
          fbp?: string | null
          first_utm_campaign?: string | null
          first_utm_medium?: string | null
          first_utm_source?: string | null
          form_path?: string | null
          gclid?: string | null
          id?: string
          landing_path?: string | null
          lead_source?: string | null
          lives_in_sp?: boolean | null
          location?: string | null
          manual_qualification?: string | null
          manual_qualification_at?: string | null
          manual_qualification_reason?: string | null
          manual_qualification_source?: string | null
          message?: string | null
          meta_lead_sent_at?: string | null
          meta_qualified_sent_at?: string | null
          name?: string
          objetivo?: string | null
          planta?: string | null
          privacy_visited_before_submit?: boolean | null
          referrer?: string | null
          status?: string
          submission_id?: string | null
          updated_at?: string
          user_agent?: string | null
          utm_campaign?: string | null
          utm_content?: string | null
          utm_medium?: string | null
          utm_source?: string | null
          utm_term?: string | null
          whatsapp?: string
        }
        Relationships: [
          {
            foreignKeyName: "leads_consent_record_id_fkey"
            columns: ["consent_record_id"]
            isOneToOne: false
            referencedRelation: "ad_consent_records"
            referencedColumns: ["id"]
          },
        ]
      }
      meta_ads_daily: {
        Row: {
          account_id: string
          campaign_id: string
          campaign_name: string | null
          clicks: number
          conversations: number
          currency: string | null
          date: string
          form_leads: number
          impressions: number
          leads: number
          link_clicks: number
          objective: string | null
          site_leads: number
          spend: number
          synced_at: string
        }
        ComputedFields: never
        Insert: {
          account_id: string
          campaign_id: string
          campaign_name?: string | null
          clicks?: number
          conversations?: number
          currency?: string | null
          date: string
          form_leads?: number
          impressions?: number
          leads?: number
          link_clicks?: number
          objective?: string | null
          site_leads?: number
          spend?: number
          synced_at?: string
        }
        Update: {
          account_id?: string
          campaign_id?: string
          campaign_name?: string | null
          clicks?: number
          conversations?: number
          currency?: string | null
          date?: string
          form_leads?: number
          impressions?: number
          leads?: number
          link_clicks?: number
          objective?: string | null
          site_leads?: number
          spend?: number
          synced_at?: string
        }
        Relationships: []
      }
      meta_leads: {
        Row: {
          ad_id: string | null
          ad_name: string | null
          adset_id: string | null
          adset_name: string | null
          answers: NonNullable<Json>
          campaign_id: string | null
          campaign_name: string | null
          city: string | null
          created_time: string
          deleted_at: string | null
          email: string | null
          form_id: string | null
          form_name: string | null
          id: string
          is_organic: boolean | null
          is_test: boolean
          meta_lead_id: string
          name: string | null
          notified_at: string | null
          notify: Json | null
          page_id: string | null
          phone: string | null
          platform: string | null
          status: string
          synced_at: string
          updated_at: string
        }
        ComputedFields: never
        Insert: {
          ad_id?: string | null
          ad_name?: string | null
          adset_id?: string | null
          adset_name?: string | null
          answers?: NonNullable<Json>
          campaign_id?: string | null
          campaign_name?: string | null
          city?: string | null
          created_time: string
          deleted_at?: string | null
          email?: string | null
          form_id?: string | null
          form_name?: string | null
          id?: string
          is_organic?: boolean | null
          is_test?: boolean
          meta_lead_id: string
          name?: string | null
          notified_at?: string | null
          notify?: Json | null
          page_id?: string | null
          phone?: string | null
          platform?: string | null
          status?: string
          synced_at?: string
          updated_at?: string
        }
        Update: {
          ad_id?: string | null
          ad_name?: string | null
          adset_id?: string | null
          adset_name?: string | null
          answers?: NonNullable<Json>
          campaign_id?: string | null
          campaign_name?: string | null
          city?: string | null
          created_time?: string
          deleted_at?: string | null
          email?: string | null
          form_id?: string | null
          form_name?: string | null
          id?: string
          is_organic?: boolean | null
          is_test?: boolean
          meta_lead_id?: string
          name?: string | null
          notified_at?: string | null
          notify?: Json | null
          page_id?: string | null
          phone?: string | null
          platform?: string | null
          status?: string
          synced_at?: string
          updated_at?: string
        }
        Relationships: []
      }
      meta_sync_state: {
        Row: {
          cursor: NonNullable<Json>
          key: string
          last_error: string | null
          last_run_at: string | null
          last_success_at: string | null
          stats: NonNullable<Json>
          updated_at: string
        }
        ComputedFields: never
        Insert: {
          cursor?: NonNullable<Json>
          key: string
          last_error?: string | null
          last_run_at?: string | null
          last_success_at?: string | null
          stats?: NonNullable<Json>
          updated_at?: string
        }
        Update: {
          cursor?: NonNullable<Json>
          key?: string
          last_error?: string | null
          last_run_at?: string | null
          last_success_at?: string | null
          stats?: NonNullable<Json>
          updated_at?: string
        }
        Relationships: []
      }
      nutricao_envios: {
        Row: {
          created_at: string
          email: string
          enviado_em: string | null
          erro: string | null
          id: string
          idempotency_key: string
          status: string
          template_data: NonNullable<Json>
          tentativas: number
          teste: boolean
          trilha: string
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          email: string
          enviado_em?: string | null
          erro?: string | null
          id?: string
          idempotency_key: string
          status?: string
          template_data: NonNullable<Json>
          tentativas?: number
          teste?: boolean
          trilha: string
        }
        Update: {
          created_at?: string
          email?: string
          enviado_em?: string | null
          erro?: string | null
          id?: string
          idempotency_key?: string
          status?: string
          template_data?: NonNullable<Json>
          tentativas?: number
          teste?: boolean
          trilha?: string
        }
        Relationships: []
      }
      partner_cases: {
        Row: {
          created_at: string
          partner_name: string
          project_slugs: string[]
          published: boolean
          quote_author: string | null
          quote_role: string | null
          quote_text: string | null
          slug: string
          stats: NonNullable<Json>
          timeline: NonNullable<Json>
          updated_at: string
          updated_on: string | null
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          partner_name: string
          project_slugs?: string[]
          published?: boolean
          quote_author?: string | null
          quote_role?: string | null
          quote_text?: string | null
          slug: string
          stats?: NonNullable<Json>
          timeline?: NonNullable<Json>
          updated_at?: string
          updated_on?: string | null
        }
        Update: {
          created_at?: string
          partner_name?: string
          project_slugs?: string[]
          published?: boolean
          quote_author?: string | null
          quote_role?: string | null
          quote_text?: string | null
          slug?: string
          stats?: NonNullable<Json>
          timeline?: NonNullable<Json>
          updated_at?: string
          updated_on?: string | null
        }
        Relationships: []
      }
      partner_referrals: {
        Row: {
          client_name: string | null
          commission_amount: number | null
          commission_status: string
          company: string | null
          confirmed_at: string | null
          confirmed_by: string | null
          contract_value: number | null
          created_at: string
          document: string | null
          email: string | null
          id: string
          internal_notes: string | null
          landing_path: string | null
          message: string | null
          origin: string | null
          partner_name: string
          partner_type: string | null
          referrer: string | null
          region: string | null
          status: string
          units: string | null
          updated_at: string
          user_agent: string | null
          whatsapp: string
        }
        ComputedFields: never
        Insert: {
          client_name?: string | null
          commission_amount?: number | null
          commission_status?: string
          company?: string | null
          confirmed_at?: string | null
          confirmed_by?: string | null
          contract_value?: number | null
          created_at?: string
          document?: string | null
          email?: string | null
          id?: string
          internal_notes?: string | null
          landing_path?: string | null
          message?: string | null
          origin?: string | null
          partner_name: string
          partner_type?: string | null
          referrer?: string | null
          region?: string | null
          status?: string
          units?: string | null
          updated_at?: string
          user_agent?: string | null
          whatsapp: string
        }
        Update: {
          client_name?: string | null
          commission_amount?: number | null
          commission_status?: string
          company?: string | null
          confirmed_at?: string | null
          confirmed_by?: string | null
          contract_value?: number | null
          created_at?: string
          document?: string | null
          email?: string | null
          id?: string
          internal_notes?: string | null
          landing_path?: string | null
          message?: string | null
          origin?: string | null
          partner_name?: string
          partner_type?: string | null
          referrer?: string | null
          region?: string | null
          status?: string
          units?: string | null
          updated_at?: string
          user_agent?: string | null
          whatsapp?: string
        }
        Relationships: []
      }
      produtos_afiliados: {
        Row: {
          ativo: boolean
          categoria: string
          created_at: string
          id: string
          imagem_alt: string | null
          imagem_url: string | null
          link_afiliado: string
          motivo: string
          nome: string
          perfil: string
          preco: number | null
          preco_em: string | null
          projeto_slug: string | null
          slug: string
          sort_order: number
          updated_at: string
        }
        ComputedFields: never
        Insert: {
          ativo?: boolean
          categoria: string
          created_at?: string
          id?: string
          imagem_alt?: string | null
          imagem_url?: string | null
          link_afiliado: string
          motivo?: string
          nome: string
          perfil?: string
          preco?: number | null
          preco_em?: string | null
          projeto_slug?: string | null
          slug: string
          sort_order?: number
          updated_at?: string
        }
        Update: {
          ativo?: boolean
          categoria?: string
          created_at?: string
          id?: string
          imagem_alt?: string | null
          imagem_url?: string | null
          link_afiliado?: string
          motivo?: string
          nome?: string
          perfil?: string
          preco?: number | null
          preco_em?: string | null
          projeto_slug?: string | null
          slug?: string
          sort_order?: number
          updated_at?: string
        }
        Relationships: []
      }
      project_images: {
        Row: {
          alt: string
          blur_data_url: string | null
          caption: string | null
          created_at: string | null
          format: string | null
          id: string
          order_index: number | null
          project_id: string
          url: string
          url_md: string | null
          url_sm: string | null
        }
        ComputedFields: never
        Insert: {
          alt: string
          blur_data_url?: string | null
          caption?: string | null
          created_at?: string | null
          format?: string | null
          id?: string
          order_index?: number | null
          project_id: string
          url: string
          url_md?: string | null
          url_sm?: string | null
        }
        Update: {
          alt?: string
          blur_data_url?: string | null
          caption?: string | null
          created_at?: string | null
          format?: string | null
          id?: string
          order_index?: number | null
          project_id?: string
          url?: string
          url_md?: string | null
          url_sm?: string | null
        }
        Relationships: [
          {
            foreignKeyName: "project_images_project_id_fkey"
            columns: ["project_id"]
            isOneToOne: false
            referencedRelation: "projects"
            referencedColumns: ["id"]
          },
        ]
      }
      projects: {
        Row: {
          after_image_url: string | null
          area: string | null
          area_m2: number | null
          before_image_url: string | null
          before_text: string | null
          budget_range: string | null
          challenge: string | null
          content_updated_at: string | null
          cover_alt: string | null
          cover_blur_data_url: string | null
          cover_url: string | null
          cover_url_md: string | null
          cover_url_sm: string | null
          created_at: string | null
          duration: string | null
          em: string | null
          featured: boolean
          featured_order: number
          gallery_urls: string[]
          id: string
          intro: string | null
          location: string | null
          materials: string[] | null
          neighborhood: string | null
          number: string | null
          og_image_url: string | null
          order_index: number | null
          photographer: string | null
          portfolio_tags: string[]
          program: string | null
          project_type: string | null
          published: boolean
          ready_gallery_urls: string[]
          ready_image_url: string | null
          ready_items: string[]
          result_text: string | null
          scope: string[]
          seo_description: string | null
          seo_title: string | null
          slug: string
          solution: string | null
          sort_order: number
          status: string | null
          summary: string | null
          tag: string
          team: string | null
          testimonial: string | null
          testimonial_author: string | null
          title: string
          updated_at: string | null
          visible: boolean | null
          year: string | null
        }
        ComputedFields: never
        Insert: {
          after_image_url?: string | null
          area?: string | null
          area_m2?: number | null
          before_image_url?: string | null
          before_text?: string | null
          budget_range?: string | null
          challenge?: string | null
          content_updated_at?: string | null
          cover_alt?: string | null
          cover_blur_data_url?: string | null
          cover_url?: string | null
          cover_url_md?: string | null
          cover_url_sm?: string | null
          created_at?: string | null
          duration?: string | null
          em?: string | null
          featured?: boolean
          featured_order?: number
          gallery_urls?: string[]
          id?: string
          intro?: string | null
          location?: string | null
          materials?: string[] | null
          neighborhood?: string | null
          number?: string | null
          og_image_url?: string | null
          order_index?: number | null
          photographer?: string | null
          portfolio_tags?: string[]
          program?: string | null
          project_type?: string | null
          published?: boolean
          ready_gallery_urls?: string[]
          ready_image_url?: string | null
          ready_items?: string[]
          result_text?: string | null
          scope?: string[]
          seo_description?: string | null
          seo_title?: string | null
          slug: string
          solution?: string | null
          sort_order?: number
          status?: string | null
          summary?: string | null
          tag: string
          team?: string | null
          testimonial?: string | null
          testimonial_author?: string | null
          title: string
          updated_at?: string | null
          visible?: boolean | null
          year?: string | null
        }
        Update: {
          after_image_url?: string | null
          area?: string | null
          area_m2?: number | null
          before_image_url?: string | null
          before_text?: string | null
          budget_range?: string | null
          challenge?: string | null
          content_updated_at?: string | null
          cover_alt?: string | null
          cover_blur_data_url?: string | null
          cover_url?: string | null
          cover_url_md?: string | null
          cover_url_sm?: string | null
          created_at?: string | null
          duration?: string | null
          em?: string | null
          featured?: boolean
          featured_order?: number
          gallery_urls?: string[]
          id?: string
          intro?: string | null
          location?: string | null
          materials?: string[] | null
          neighborhood?: string | null
          number?: string | null
          og_image_url?: string | null
          order_index?: number | null
          photographer?: string | null
          portfolio_tags?: string[]
          program?: string | null
          project_type?: string | null
          published?: boolean
          ready_gallery_urls?: string[]
          ready_image_url?: string | null
          ready_items?: string[]
          result_text?: string | null
          scope?: string[]
          seo_description?: string | null
          seo_title?: string | null
          slug?: string
          solution?: string | null
          sort_order?: number
          status?: string | null
          summary?: string | null
          tag?: string
          team?: string | null
          testimonial?: string | null
          testimonial_author?: string | null
          title?: string
          updated_at?: string | null
          visible?: boolean | null
          year?: string | null
        }
        Relationships: []
      }
      projects_backup_20261118: {
        Row: {
          after_image_url: string | null
          area: string | null
          area_m2: number | null
          before_image_url: string | null
          before_text: string | null
          budget_range: string | null
          challenge: string | null
          content_updated_at: string | null
          cover_alt: string | null
          cover_blur_data_url: string | null
          cover_url: string | null
          cover_url_md: string | null
          cover_url_sm: string | null
          created_at: string | null
          duration: string | null
          em: string | null
          featured: boolean | null
          featured_order: number | null
          gallery_urls: string[] | null
          id: string | null
          intro: string | null
          location: string | null
          materials: string[] | null
          neighborhood: string | null
          number: string | null
          og_image_url: string | null
          order_index: number | null
          photographer: string | null
          portfolio_tags: string[] | null
          program: string | null
          project_type: string | null
          published: boolean | null
          ready_gallery_urls: string[] | null
          ready_image_url: string | null
          ready_items: string[] | null
          result_text: string | null
          scope: string[] | null
          seo_description: string | null
          seo_title: string | null
          slug: string | null
          solution: string | null
          sort_order: number | null
          status: string | null
          summary: string | null
          tag: string | null
          team: string | null
          testimonial: string | null
          testimonial_author: string | null
          title: string | null
          updated_at: string | null
          visible: boolean | null
          year: string | null
        }
        ComputedFields: never
        Insert: {
          after_image_url?: string | null
          area?: string | null
          area_m2?: number | null
          before_image_url?: string | null
          before_text?: string | null
          budget_range?: string | null
          challenge?: string | null
          content_updated_at?: string | null
          cover_alt?: string | null
          cover_blur_data_url?: string | null
          cover_url?: string | null
          cover_url_md?: string | null
          cover_url_sm?: string | null
          created_at?: string | null
          duration?: string | null
          em?: string | null
          featured?: boolean | null
          featured_order?: number | null
          gallery_urls?: string[] | null
          id?: string | null
          intro?: string | null
          location?: string | null
          materials?: string[] | null
          neighborhood?: string | null
          number?: string | null
          og_image_url?: string | null
          order_index?: number | null
          photographer?: string | null
          portfolio_tags?: string[] | null
          program?: string | null
          project_type?: string | null
          published?: boolean | null
          ready_gallery_urls?: string[] | null
          ready_image_url?: string | null
          ready_items?: string[] | null
          result_text?: string | null
          scope?: string[] | null
          seo_description?: string | null
          seo_title?: string | null
          slug?: string | null
          solution?: string | null
          sort_order?: number | null
          status?: string | null
          summary?: string | null
          tag?: string | null
          team?: string | null
          testimonial?: string | null
          testimonial_author?: string | null
          title?: string | null
          updated_at?: string | null
          visible?: boolean | null
          year?: string | null
        }
        Update: {
          after_image_url?: string | null
          area?: string | null
          area_m2?: number | null
          before_image_url?: string | null
          before_text?: string | null
          budget_range?: string | null
          challenge?: string | null
          content_updated_at?: string | null
          cover_alt?: string | null
          cover_blur_data_url?: string | null
          cover_url?: string | null
          cover_url_md?: string | null
          cover_url_sm?: string | null
          created_at?: string | null
          duration?: string | null
          em?: string | null
          featured?: boolean | null
          featured_order?: number | null
          gallery_urls?: string[] | null
          id?: string | null
          intro?: string | null
          location?: string | null
          materials?: string[] | null
          neighborhood?: string | null
          number?: string | null
          og_image_url?: string | null
          order_index?: number | null
          photographer?: string | null
          portfolio_tags?: string[] | null
          program?: string | null
          project_type?: string | null
          published?: boolean | null
          ready_gallery_urls?: string[] | null
          ready_image_url?: string | null
          ready_items?: string[] | null
          result_text?: string | null
          scope?: string[] | null
          seo_description?: string | null
          seo_title?: string | null
          slug?: string | null
          solution?: string | null
          sort_order?: number | null
          status?: string | null
          summary?: string | null
          tag?: string | null
          team?: string | null
          testimonial?: string | null
          testimonial_author?: string | null
          title?: string | null
          updated_at?: string | null
          visible?: boolean | null
          year?: string | null
        }
        Relationships: []
      }
      search_console_snapshots: {
        Row: {
          attempted_at: string | null
          cache_key: string
          error: string | null
          payload: Json | null
          refreshed_at: string | null
          request: NonNullable<Json>
          site_url: string | null
        }
        ComputedFields: never
        Insert: {
          attempted_at?: string | null
          cache_key: string
          error?: string | null
          payload?: Json | null
          refreshed_at?: string | null
          request?: NonNullable<Json>
          site_url?: string | null
        }
        Update: {
          attempted_at?: string | null
          cache_key?: string
          error?: string | null
          payload?: Json | null
          refreshed_at?: string | null
          request?: NonNullable<Json>
          site_url?: string | null
        }
        Relationships: []
      }
      seo_404_log: {
        Row: {
          created_at: string
          first_seen_at: string
          hits: number
          id: number
          last_seen_at: string
          notes: string | null
          path: string
          reason: string | null
          redirect_to: string | null
          referrer: string | null
          resolved_at: string | null
          source: string
          status: string
          updated_at: string
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          first_seen_at?: string
          hits?: number
          id?: number
          last_seen_at?: string
          notes?: string | null
          path: string
          reason?: string | null
          redirect_to?: string | null
          referrer?: string | null
          resolved_at?: string | null
          source?: string
          status?: string
          updated_at?: string
        }
        Update: {
          created_at?: string
          first_seen_at?: string
          hits?: number
          id?: number
          last_seen_at?: string
          notes?: string | null
          path?: string
          reason?: string | null
          redirect_to?: string | null
          referrer?: string | null
          resolved_at?: string | null
          source?: string
          status?: string
          updated_at?: string
        }
        Relationships: []
      }
      seo_audit_log: {
        Row: {
          created_at: string | null
          id: number
          issues: Json | null
          kind: string
          notes: string | null
          score: number | null
        }
        ComputedFields: never
        Insert: {
          created_at?: string | null
          id?: number
          issues?: Json | null
          kind: string
          notes?: string | null
          score?: number | null
        }
        Update: {
          created_at?: string | null
          id?: number
          issues?: Json | null
          kind?: string
          notes?: string | null
          score?: number | null
        }
        Relationships: []
      }
      seo_index_runs: {
        Row: {
          checked: number
          errors: number
          id: number
          newly_indexed: number
          notes: string | null
          ran_at: string
          source: string
          urls_total: number
        }
        ComputedFields: never
        Insert: {
          checked?: number
          errors?: number
          id?: number
          newly_indexed?: number
          notes?: string | null
          ran_at?: string
          source?: string
          urls_total?: number
        }
        Update: {
          checked?: number
          errors?: number
          id?: number
          newly_indexed?: number
          notes?: string | null
          ran_at?: string
          source?: string
          urls_total?: number
        }
        Relationships: []
      }
      seo_index_status: {
        Row: {
          acknowledged_at: string | null
          changed_at: string | null
          coverage_state: string | null
          error: string | null
          first_seen_at: string
          id: number
          indexed: boolean
          indexed_at: string | null
          last_checked_at: string | null
          last_crawl_at: string | null
          previous_verdict: string | null
          removed: boolean
          robots_state: string | null
          updated_at: string
          url: string
          verdict: string | null
        }
        ComputedFields: never
        Insert: {
          acknowledged_at?: string | null
          changed_at?: string | null
          coverage_state?: string | null
          error?: string | null
          first_seen_at?: string
          id?: number
          indexed?: boolean
          indexed_at?: string | null
          last_checked_at?: string | null
          last_crawl_at?: string | null
          previous_verdict?: string | null
          removed?: boolean
          robots_state?: string | null
          updated_at?: string
          url: string
          verdict?: string | null
        }
        Update: {
          acknowledged_at?: string | null
          changed_at?: string | null
          coverage_state?: string | null
          error?: string | null
          first_seen_at?: string
          id?: number
          indexed?: boolean
          indexed_at?: string | null
          last_checked_at?: string | null
          last_crawl_at?: string | null
          previous_verdict?: string | null
          removed?: boolean
          robots_state?: string | null
          updated_at?: string
          url?: string
          verdict?: string | null
        }
        Relationships: []
      }
      site_licenses: {
        Row: {
          body: string | null
          citation_model: string | null
          intro: string | null
          name: string
          slug: string
          title: string | null
          updated_at: string
          updated_by_email: string | null
        }
        ComputedFields: never
        Insert: {
          body?: string | null
          citation_model?: string | null
          intro?: string | null
          name: string
          slug: string
          title?: string | null
          updated_at?: string
          updated_by_email?: string | null
        }
        Update: {
          body?: string | null
          citation_model?: string | null
          intro?: string | null
          name?: string
          slug?: string
          title?: string | null
          updated_at?: string
          updated_by_email?: string | null
        }
        Relationships: []
      }
      site_settings: {
        Row: {
          address_city: string | null
          address_region: string | null
          address_street: string | null
          bastidores_seo: NonNullable<Json>
          bing_site_verification: string | null
          business_founding_year: string | null
          business_opening_hours: string | null
          business_postal_code: string | null
          business_price_range: string | null
          business_type: string | null
          cau: string | null
          clarity_id: string | null
          cnpj: string | null
          contact_email: string | null
          contact_phone: string | null
          default_og_image: string | null
          facebook_domain_verification: string | null
          google_ads_application_label: string | null
          google_ads_contact_label: string | null
          google_ads_conversion_id: string | null
          google_ads_lead_label: string | null
          google_analytics_id: string | null
          google_business_profile_url: string | null
          google_maps_url: string | null
          google_site_verification: string | null
          google_tag_manager_id: string | null
          home_og_description: string | null
          home_og_image: string | null
          home_og_title: string | null
          home_seo_description: string | null
          home_seo_title: string | null
          hotjar_id: string | null
          id: number
          instagram_url: string | null
          linkedin_url: string | null
          meta_capi_test_event_code: string | null
          meta_pixel_id: string | null
          pages_seo: NonNullable<Json>
          pinterest_site_verification: string | null
          pinterest_url: string | null
          seo_author: string | null
          seo_canonical_base: string | null
          seo_custom_head_html: string | null
          seo_default_description: string | null
          seo_default_title: string | null
          seo_geo_placename: string | null
          seo_geo_position: string | null
          seo_geo_region: string | null
          seo_keywords: string | null
          seo_last_audit_at: string | null
          seo_last_search_console_submit: string | null
          seo_og_image: string | null
          seo_robots: string | null
          seo_twitter_handle: string | null
          site_description: string | null
          site_title: string | null
          updated_at: string | null
          whatsapp_number: string | null
          yandex_verification: string | null
        }
        ComputedFields: never
        Insert: {
          address_city?: string | null
          address_region?: string | null
          address_street?: string | null
          bastidores_seo?: NonNullable<Json>
          bing_site_verification?: string | null
          business_founding_year?: string | null
          business_opening_hours?: string | null
          business_postal_code?: string | null
          business_price_range?: string | null
          business_type?: string | null
          cau?: string | null
          clarity_id?: string | null
          cnpj?: string | null
          contact_email?: string | null
          contact_phone?: string | null
          default_og_image?: string | null
          facebook_domain_verification?: string | null
          google_ads_application_label?: string | null
          google_ads_contact_label?: string | null
          google_ads_conversion_id?: string | null
          google_ads_lead_label?: string | null
          google_analytics_id?: string | null
          google_business_profile_url?: string | null
          google_maps_url?: string | null
          google_site_verification?: string | null
          google_tag_manager_id?: string | null
          home_og_description?: string | null
          home_og_image?: string | null
          home_og_title?: string | null
          home_seo_description?: string | null
          home_seo_title?: string | null
          hotjar_id?: string | null
          id?: number
          instagram_url?: string | null
          linkedin_url?: string | null
          meta_capi_test_event_code?: string | null
          meta_pixel_id?: string | null
          pages_seo?: NonNullable<Json>
          pinterest_site_verification?: string | null
          pinterest_url?: string | null
          seo_author?: string | null
          seo_canonical_base?: string | null
          seo_custom_head_html?: string | null
          seo_default_description?: string | null
          seo_default_title?: string | null
          seo_geo_placename?: string | null
          seo_geo_position?: string | null
          seo_geo_region?: string | null
          seo_keywords?: string | null
          seo_last_audit_at?: string | null
          seo_last_search_console_submit?: string | null
          seo_og_image?: string | null
          seo_robots?: string | null
          seo_twitter_handle?: string | null
          site_description?: string | null
          site_title?: string | null
          updated_at?: string | null
          whatsapp_number?: string | null
          yandex_verification?: string | null
        }
        Update: {
          address_city?: string | null
          address_region?: string | null
          address_street?: string | null
          bastidores_seo?: NonNullable<Json>
          bing_site_verification?: string | null
          business_founding_year?: string | null
          business_opening_hours?: string | null
          business_postal_code?: string | null
          business_price_range?: string | null
          business_type?: string | null
          cau?: string | null
          clarity_id?: string | null
          cnpj?: string | null
          contact_email?: string | null
          contact_phone?: string | null
          default_og_image?: string | null
          facebook_domain_verification?: string | null
          google_ads_application_label?: string | null
          google_ads_contact_label?: string | null
          google_ads_conversion_id?: string | null
          google_ads_lead_label?: string | null
          google_analytics_id?: string | null
          google_business_profile_url?: string | null
          google_maps_url?: string | null
          google_site_verification?: string | null
          google_tag_manager_id?: string | null
          home_og_description?: string | null
          home_og_image?: string | null
          home_og_title?: string | null
          home_seo_description?: string | null
          home_seo_title?: string | null
          hotjar_id?: string | null
          id?: number
          instagram_url?: string | null
          linkedin_url?: string | null
          meta_capi_test_event_code?: string | null
          meta_pixel_id?: string | null
          pages_seo?: NonNullable<Json>
          pinterest_site_verification?: string | null
          pinterest_url?: string | null
          seo_author?: string | null
          seo_canonical_base?: string | null
          seo_custom_head_html?: string | null
          seo_default_description?: string | null
          seo_default_title?: string | null
          seo_geo_placename?: string | null
          seo_geo_position?: string | null
          seo_geo_region?: string | null
          seo_keywords?: string | null
          seo_last_audit_at?: string | null
          seo_last_search_console_submit?: string | null
          seo_og_image?: string | null
          seo_robots?: string | null
          seo_twitter_handle?: string | null
          site_description?: string | null
          site_title?: string | null
          updated_at?: string | null
          whatsapp_number?: string | null
          yandex_verification?: string | null
        }
        Relationships: []
      }
      tracking_hits: {
        Row: {
          agent: string | null
          campaign: string | null
          content: string | null
          country: string | null
          created_at: string
          id: number
          is_bot: boolean
          kind: string
          medium: string | null
          referer_host: string | null
          source: string | null
          target_host: string | null
          target_path: string | null
          term: string | null
        }
        ComputedFields: never
        Insert: {
          agent?: string | null
          campaign?: string | null
          content?: string | null
          country?: string | null
          created_at?: string
          id?: never
          is_bot?: boolean
          kind: string
          medium?: string | null
          referer_host?: string | null
          source?: string | null
          target_host?: string | null
          target_path?: string | null
          term?: string | null
        }
        Update: {
          agent?: string | null
          campaign?: string | null
          content?: string | null
          country?: string | null
          created_at?: string
          id?: never
          is_bot?: boolean
          kind?: string
          medium?: string | null
          referer_host?: string | null
          source?: string | null
          target_host?: string | null
          target_path?: string | null
          term?: string | null
        }
        Relationships: []
      }
    }
    Views: {
      analytics_daily: {
        Row: {
          day: string | null
          event_type: string | null
          events: number | null
          sessions: number | null
        }
        ComputedFields: never
        Relationships: []
      }
      analytics_sessions: {
        Row: {
          conversions: number | null
          converted: boolean | null
          country: string | null
          device: string | null
          duration_s: number | null
          ended_at: string | null
          engagement_ms: number | null
          is_bounce: boolean | null
          landing_path: string | null
          pageviews: number | null
          referrer_host: string | null
          session_id: string | null
          started_at: string | null
          utm_campaign: string | null
          utm_medium: string | null
          utm_source: string | null
          visitor_id: string | null
        }
        ComputedFields: never
        Relationships: []
      }
    }
    Functions: {
      analytics_breakdown: {
        Args: {
          p_dim: string
          p_limit?: number
          p_since: string
          p_until: string
        }
        Returns: {
          avg_duration_s: number
          bounce_rate: number
          conversions: number
          dim: string
          sessions: number
        }[]
      }
      analytics_consent_daily: {
        Args: { p_since: string; p_tz?: string; p_until: string }
        Returns: {
          accepts: number
          day: string
          declines: number
        }[]
      }
      analytics_funnel: {
        Args: { p_since: string; p_steps: string[]; p_until: string }
        Returns: {
          event_type: string
          sessions: number
          step: number
        }[]
      }
      analytics_funnel_v2: {
        Args: { p_since: string; p_until: string }
        Returns: {
          sessions: number
          step: number
          step_key: string
        }[]
      }
      analytics_hours_dow: {
        Args: {
          p_country?: string
          p_device?: string
          p_landing_path?: string
          p_referrer_host?: string
          p_since: string
          p_until: string
          p_utm_campaign?: string
          p_utm_medium?: string
          p_utm_source?: string
        }
        Returns: {
          dow: number
          hour: number
          sessions: number
        }[]
      }
      analytics_live_panel: { Args: { p_days?: number }; Returns: Json }
      analytics_overview_kpis: {
        Args: {
          p_country?: string
          p_device?: string
          p_landing_path?: string
          p_referrer_host?: string
          p_since: string
          p_until: string
          p_utm_campaign?: string
          p_utm_medium?: string
          p_utm_source?: string
        }
        Returns: {
          avg_engagement_ms: number
          bounce_rate: number
          conversion_rate: number
          conversions: number
          pages_per_session: number
          pageviews: number
          sessions: number
          spark: Json
          unique_visitors: number
        }[]
      }
      analytics_realtime: {
        Args: Record<PropertyKey, never>
        Returns: {
          minute: string
          pageviews: number
          sessions: number
        }[]
      }
      analytics_retention: {
        Args: { p_since: string; p_weeks?: number }
        Returns: {
          cohort_week: string
          visitors: number
          week_offset: number
        }[]
      }
      analytics_timeseries: {
        Args: { p_grain?: string; p_since: string; p_until: string }
        Returns: {
          bucket: string
          conversions: number
          pageviews: number
          sessions: number
        }[]
      }
      analytics_timeseries_v2: {
        Args: {
          p_country?: string
          p_device?: string
          p_grain: string
          p_landing_path?: string
          p_referrer_host?: string
          p_since: string
          p_tz: string
          p_until: string
          p_utm_campaign?: string
          p_utm_medium?: string
          p_utm_source?: string
        }
        Returns: {
          bucket: string
          conversions: number
          pageviews: number
          sessions: number
          visitors: number
        }[]
      }
      analytics_top_paths_v2: {
        Args: {
          p_country?: string
          p_device?: string
          p_landing_path?: string
          p_limit?: number
          p_referrer_host?: string
          p_since: string
          p_until: string
          p_utm_campaign?: string
          p_utm_medium?: string
          p_utm_source?: string
        }
        Returns: {
          pageviews: number
          path: string
          sessions: number
        }[]
      }
      analytics_top_projects_v2: {
        Args: {
          p_country?: string
          p_device?: string
          p_landing_path?: string
          p_limit?: number
          p_referrer_host?: string
          p_since: string
          p_until: string
          p_utm_campaign?: string
          p_utm_medium?: string
          p_utm_source?: string
        }
        Returns: {
          project_slug: string
          sessions: number
          views: number
        }[]
      }
      claim_google_ads_delivery: {
        Args: { p_id: string; p_token: string }
        Returns: {
          attempts: number
          callback_token: string
          created_at: string
          dedup_key: string
          event_at: string
          id: string
          kind: string
          lead_id: string
          lease_until: string | null
          next_attempt_at: string
          outcome: string | null
          request_id: string | null
          state: string
          transaction_id: string
        }[]
        SetofOptions: {
          from: "*"
          to: "google_ads_delivery_queue"
          isOneToOne: false
          isSetofReturn: true
        }
      }
      create_export_key: {
        Args: { p_datasets: string[]; p_name: string }
        Returns: {
          id: string
          prefix: string
          token: string
        }[]
      }
      export_analytics_daily: {
        Args: { p_since: string; p_until: string }
        Returns: Json
      }
      export_key_touch: { Args: { p_id: string }; Returns: undefined }
      export_tracking_daily: {
        Args: { p_since: string; p_until: string }
        Returns: Json
      }
      finish_google_ads_delivery: {
        Args: {
          p_id: string
          p_next: string
          p_outcome: string
          p_request_id: string
          p_state: string
          p_token: string
        }
        Returns: undefined
      }
      get_image_alts: {
        Args: { p_urls: string[] }
        Returns: {
          alt: string
          url: string
        }[]
      }
      get_partner_case: {
        Args: { p_slug: string }
        Returns: {
          partner_name: string
          project_slugs: string[]
          published: boolean
          quote_author: string
          quote_role: string
          quote_text: string
          slug: string
          stats: Json
          timeline: Json
          updated_on: string
        }[]
      }
      get_public_license: {
        Args: { p_slug: string }
        Returns: {
          body: string
          citation_model: string
          intro: string
          title: string
        }[]
      }
      get_public_site_settings: {
        Args: Record<PropertyKey, never>
        Returns: Json
      }
      hit_rate_limit: {
        Args: { p_key: string; p_max: number; p_window_s: number }
        Returns: boolean
      }
      is_admin: { Args: Record<PropertyKey, never>; Returns: boolean }
      log_404: {
        Args: { p_path: string; p_reason?: string; p_referrer?: string }
        Returns: undefined
      }
      prepare_search_console_daily_job: {
        Args: { p_secret: string }
        Returns: number
      }
      record_ad_consent: {
        Args: {
          p_choice: string
          p_notice_version: string
          p_visitor_key: string
        }
        Returns: string
      }
      resolve_404_redirect: { Args: { p_path: string }; Returns: string }
      retry_google_ads_delivery: { Args: { p_id: string }; Returns: undefined }
      revoke_export_key: { Args: { p_id: string }; Returns: undefined }
      set_manual_lead_qualification: {
        Args: { p_lead_id: string; p_status: string }
        Returns: string
      }
      top_projects: {
        Args: { p_days?: number; p_limit?: number }
        Returns: {
          area_m2: number
          cover_url: string
          duration: string
          id: string
          location: string
          neighborhood: string
          project_type: string
          slug: string
          title: string
          views: number
        }[]
      }
      tracking_hits_summary: {
        Args: { p_since: string; p_until: string }
        Returns: {
          bots: number
          campaign: string
          clicks: number
          content: string
          first_at: string
          last_at: string
          medium: string
          opens: number
          source: string
          views: number
        }[]
      }
    }
    Enums: {
      [_ in never]: never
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
    Enums: {},
  },
} as const

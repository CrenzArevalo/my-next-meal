// Database row types based on the project's existing supabase/schema.sql.
// These types only improve compile-time checks; they do not alter database behavior.
export type Json =
  | string
  | number
  | boolean
  | null
  | { [key: string]: Json | undefined }
  | Json[];

export interface Database {
  public: {
    Tables: {
      activity_logs: {
        Row: {
          id: string;
          user_id: string;
          category: string;
          title: string;
          logged_at: string;
          created_at: string;
        };
        Insert: {
          id: string;
          user_id?: string;
          category: string;
          title: string;
          logged_at: string;
          created_at?: string;
        };
        Update: {
          id?: string;
          user_id?: string;
          category?: string;
          title?: string;
          logged_at?: string;
          created_at?: string;
        };
        Relationships: [];
      };
      daily_diaries: {
        Row: {
          user_id: string;
          date_key: string;
          content: string;
          updated_at: string;
        };
        Insert: {
          user_id?: string;
          date_key: string;
          content?: string;
          updated_at?: string;
        };
        Update: {
          user_id?: string;
          date_key?: string;
          content?: string;
          updated_at?: string;
        };
        Relationships: [];
      };
    };
    Views: Record<string, never>;
    Functions: Record<string, never>;
    Enums: Record<string, never>;
    CompositeTypes: Record<string, never>;
  };
}

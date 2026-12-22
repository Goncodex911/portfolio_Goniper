export type Json = string | number | boolean | null | { [key: string]: Json | undefined } | Json[];

export type Database = {
  public: {
    Tables: {
      awards: {
        Row: {
          category: Json | null;
          date: string;
          description: NonNullable<Json>;
          event: string;
          id: string;
          image: string | null;
          organizer: NonNullable<Json>;
          position: number;
          title: NonNullable<Json>;
          url: string | null;
        };
        ComputedFields: never;
        Insert: {
          category?: Json | null;
          date: string;
          description: NonNullable<Json>;
          event: string;
          id: string;
          image?: string | null;
          organizer: NonNullable<Json>;
          position?: number;
          title: NonNullable<Json>;
          url?: string | null;
        };
        Update: {
          category?: Json | null;
          date?: string;
          description?: NonNullable<Json>;
          event?: string;
          id?: string;
          image?: string | null;
          organizer?: NonNullable<Json>;
          position?: number;
          title?: NonNullable<Json>;
          url?: string | null;
        };
        Relationships: [];
      };
      certificates: {
        Row: {
          date: string | null;
          id: string;
          issuer: string;
          name: string;
          position: number;
          url: string | null;
          zone: string;
        };
        ComputedFields: never;
        Insert: {
          date?: string | null;
          id: string;
          issuer: string;
          name: string;
          position?: number;
          url?: string | null;
          zone: string;
        };
        Update: {
          date?: string | null;
          id?: string;
          issuer?: string;
          name?: string;
          position?: number;
          url?: string | null;
          zone?: string;
        };
        Relationships: [];
      };
      education: {
        Row: {
          degree: NonNullable<Json>;
          end: string | null;
          field: NonNullable<Json>;
          id: string;
          location: NonNullable<Json>;
          position: number;
          school: NonNullable<Json>;
          start: string;
          url: string | null;
        };
        ComputedFields: never;
        Insert: {
          degree: NonNullable<Json>;
          end?: string | null;
          field: NonNullable<Json>;
          id: string;
          location: NonNullable<Json>;
          position?: number;
          school: NonNullable<Json>;
          start: string;
          url?: string | null;
        };
        Update: {
          degree?: NonNullable<Json>;
          end?: string | null;
          field?: NonNullable<Json>;
          id?: string;
          location?: NonNullable<Json>;
          position?: number;
          school?: NonNullable<Json>;
          start?: string;
          url?: string | null;
        };
        Relationships: [];
      };
      events: {
        Row: {
          created_at: string;
          id: number;
          name: string;
          target: string | null;
        };
        ComputedFields: never;
        Insert: {
          created_at?: string;
          id?: never;
          name: string;
          target?: string | null;
        };
        Update: {
          created_at?: string;
          id?: never;
          name?: string;
          target?: string | null;
        };
        Relationships: [];
      };
      experience: {
        Row: {
          company: string;
          end: string | null;
          highlights: NonNullable<Json>;
          id: string;
          location: NonNullable<Json>;
          position: number;
          role: NonNullable<Json>;
          start: string;
          summary: NonNullable<Json>;
          tech: string[];
          type: string;
          url: string | null;
        };
        ComputedFields: never;
        Insert: {
          company: string;
          end?: string | null;
          highlights?: NonNullable<Json>;
          id: string;
          location: NonNullable<Json>;
          position?: number;
          role: NonNullable<Json>;
          start: string;
          summary: NonNullable<Json>;
          tech?: string[];
          type: string;
          url?: string | null;
        };
        Update: {
          company?: string;
          end?: string | null;
          highlights?: NonNullable<Json>;
          id?: string;
          location?: NonNullable<Json>;
          position?: number;
          role?: NonNullable<Json>;
          start?: string;
          summary?: NonNullable<Json>;
          tech?: string[];
          type?: string;
          url?: string | null;
        };
        Relationships: [];
      };
      languages: {
        Row: {
          certificate: string | null;
          id: string;
          level: NonNullable<Json>;
          name: NonNullable<Json>;
          position: number;
        };
        ComputedFields: never;
        Insert: {
          certificate?: string | null;
          id: string;
          level: NonNullable<Json>;
          name: NonNullable<Json>;
          position?: number;
        };
        Update: {
          certificate?: string | null;
          id?: string;
          level?: NonNullable<Json>;
          name?: NonNullable<Json>;
          position?: number;
        };
        Relationships: [];
      };
      messages: {
        Row: {
          body: string;
          created_at: string;
          email: string;
          id: number;
          name: string;
        };
        ComputedFields: never;
        Insert: {
          body: string;
          created_at?: string;
          email: string;
          id?: never;
          name: string;
        };
        Update: {
          body?: string;
          created_at?: string;
          email?: string;
          id?: never;
          name?: string;
        };
        Relationships: [];
      };
      profile: {
        Row: {
          about: NonNullable<Json>;
          avatar: string;
          email: string;
          full_name: string;
          headline: NonNullable<Json>;
          id: string;
          links: NonNullable<Json>;
          location: NonNullable<Json>;
          nickname: string;
          roles: string[];
        };
        ComputedFields: never;
        Insert: {
          about: NonNullable<Json>;
          avatar: string;
          email: string;
          full_name: string;
          headline: NonNullable<Json>;
          id?: string;
          links: NonNullable<Json>;
          location: NonNullable<Json>;
          nickname: string;
          roles: string[];
        };
        Update: {
          about?: NonNullable<Json>;
          avatar?: string;
          email?: string;
          full_name?: string;
          headline?: NonNullable<Json>;
          id?: string;
          links?: NonNullable<Json>;
          location?: NonNullable<Json>;
          nickname?: string;
          roles?: string[];
        };
        Relationships: [];
      };
      projects: {
        Row: {
          end: string | null;
          featured: boolean;
          highlights: NonNullable<Json>;
          id: string;
          images: string[];
          kind: string;
          links: NonNullable<Json>;
          name: string;
          position: number;
          results: NonNullable<Json>;
          role: NonNullable<Json>;
          start: string;
          subtitle: NonNullable<Json>;
          summary: NonNullable<Json>;
          team_size: number | null;
          tech: string[];
          zone: string;
        };
        ComputedFields: never;
        Insert: {
          end?: string | null;
          featured?: boolean;
          highlights: NonNullable<Json>;
          id: string;
          images?: string[];
          kind: string;
          links?: NonNullable<Json>;
          name: string;
          position?: number;
          results?: NonNullable<Json>;
          role: NonNullable<Json>;
          start: string;
          subtitle: NonNullable<Json>;
          summary: NonNullable<Json>;
          team_size?: number | null;
          tech: string[];
          zone: string;
        };
        Update: {
          end?: string | null;
          featured?: boolean;
          highlights?: NonNullable<Json>;
          id?: string;
          images?: string[];
          kind?: string;
          links?: NonNullable<Json>;
          name?: string;
          position?: number;
          results?: NonNullable<Json>;
          role?: NonNullable<Json>;
          start?: string;
          subtitle?: NonNullable<Json>;
          summary?: NonNullable<Json>;
          team_size?: number | null;
          tech?: string[];
          zone?: string;
        };
        Relationships: [];
      };
      skills: {
        Row: {
          category: string;
          id: string;
          level: number | null;
          name: string;
          position: number;
          projects: string[];
        };
        ComputedFields: never;
        Insert: {
          category: string;
          id: string;
          level?: number | null;
          name: string;
          position?: number;
          projects?: string[];
        };
        Update: {
          category?: string;
          id?: string;
          level?: number | null;
          name?: string;
          position?: number;
          projects?: string[];
        };
        Relationships: [];
      };
    };
    Views: {
      [_ in never]: never;
    };
    Functions: {
      [_ in never]: never;
    };
    Enums: {
      [_ in never]: never;
    };
    CompositeTypes: {
      [_ in never]: never;
    };
  };
};

type DatabaseWithoutInternals = Omit<Database, "__InternalSupabase">;

type DefaultSchema = DatabaseWithoutInternals[Extract<keyof Database, "public">];

export type Tables<
  DefaultSchemaTableNameOrOptions extends
    | keyof (DefaultSchema["Tables"] & DefaultSchema["Views"])
    | { schema: keyof DatabaseWithoutInternals },
  TableName extends (DefaultSchemaTableNameOrOptions extends {
    schema: keyof DatabaseWithoutInternals;
  }
    ? keyof (DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions["schema"]]["Tables"] &
        DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions["schema"]]["Views"])
    : never) = never,
> = DefaultSchemaTableNameOrOptions extends { schema: keyof DatabaseWithoutInternals }
  ? (DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions["schema"]]["Tables"] &
      DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions["schema"]]["Views"])[TableName] extends {
      Row: infer R;
    }
    ? R
    : never
  : DefaultSchemaTableNameOrOptions extends keyof (DefaultSchema["Tables"] & DefaultSchema["Views"])
    ? (DefaultSchema["Tables"] & DefaultSchema["Views"])[DefaultSchemaTableNameOrOptions] extends {
        Row: infer R;
      }
      ? R
      : never
    : never;

export type TablesInsert<
  DefaultSchemaTableNameOrOptions extends
    keyof DefaultSchema["Tables"] | { schema: keyof DatabaseWithoutInternals },
  TableName extends (DefaultSchemaTableNameOrOptions extends {
    schema: keyof DatabaseWithoutInternals;
  }
    ? keyof DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions["schema"]]["Tables"]
    : never) = never,
> = DefaultSchemaTableNameOrOptions extends { schema: keyof DatabaseWithoutInternals }
  ? DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions["schema"]]["Tables"][TableName] extends {
      Insert: infer I;
    }
    ? I
    : never
  : DefaultSchemaTableNameOrOptions extends keyof DefaultSchema["Tables"]
    ? DefaultSchema["Tables"][DefaultSchemaTableNameOrOptions] extends {
        Insert: infer I;
      }
      ? I
      : never
    : never;

export type TablesUpdate<
  DefaultSchemaTableNameOrOptions extends
    keyof DefaultSchema["Tables"] | { schema: keyof DatabaseWithoutInternals },
  TableName extends (DefaultSchemaTableNameOrOptions extends {
    schema: keyof DatabaseWithoutInternals;
  }
    ? keyof DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions["schema"]]["Tables"]
    : never) = never,
> = DefaultSchemaTableNameOrOptions extends { schema: keyof DatabaseWithoutInternals }
  ? DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions["schema"]]["Tables"][TableName] extends {
      Update: infer U;
    }
    ? U
    : never
  : DefaultSchemaTableNameOrOptions extends keyof DefaultSchema["Tables"]
    ? DefaultSchema["Tables"][DefaultSchemaTableNameOrOptions] extends {
        Update: infer U;
      }
      ? U
      : never
    : never;

export type Enums<
  DefaultSchemaEnumNameOrOptions extends
    keyof DefaultSchema["Enums"] | { schema: keyof DatabaseWithoutInternals },
  EnumName extends (DefaultSchemaEnumNameOrOptions extends {
    schema: keyof DatabaseWithoutInternals;
  }
    ? keyof DatabaseWithoutInternals[DefaultSchemaEnumNameOrOptions["schema"]]["Enums"]
    : never) = never,
> = DefaultSchemaEnumNameOrOptions extends { schema: keyof DatabaseWithoutInternals }
  ? DatabaseWithoutInternals[DefaultSchemaEnumNameOrOptions["schema"]]["Enums"][EnumName]
  : DefaultSchemaEnumNameOrOptions extends keyof DefaultSchema["Enums"]
    ? DefaultSchema["Enums"][DefaultSchemaEnumNameOrOptions]
    : never;

export type CompositeTypes<
  PublicCompositeTypeNameOrOptions extends
    keyof DefaultSchema["CompositeTypes"] | { schema: keyof DatabaseWithoutInternals },
  CompositeTypeName extends (PublicCompositeTypeNameOrOptions extends {
    schema: keyof DatabaseWithoutInternals;
  }
    ? keyof DatabaseWithoutInternals[PublicCompositeTypeNameOrOptions["schema"]]["CompositeTypes"]
    : never) = never,
> = PublicCompositeTypeNameOrOptions extends { schema: keyof DatabaseWithoutInternals }
  ? DatabaseWithoutInternals[PublicCompositeTypeNameOrOptions["schema"]]["CompositeTypes"][CompositeTypeName]
  : PublicCompositeTypeNameOrOptions extends keyof DefaultSchema["CompositeTypes"]
    ? DefaultSchema["CompositeTypes"][PublicCompositeTypeNameOrOptions]
    : never;

export const Constants = {
  public: {
    Enums: {},
  },
} as const;

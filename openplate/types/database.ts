export type Json = string | number | boolean | null | { [key: string]: Json | undefined } | Json[];

export type Database = {
  public: {
    Tables: {
      profiles: {
        Row: {
          id: string;
          email: string;
          display_name: string;
          handle: string;
          country: string;
          region: string;
          bio: string;
          instagram_handle: string;
          avatar_url: string | null;
          is_verified: boolean;
          trust_level: "new" | "standard" | "verified" | "suspicious";
          account_role: "competitor" | "viewer";
          created_at: string;
          updated_at: string;
        };
        Insert: {
          id: string;
          email: string;
          display_name?: string;
          handle?: string;
          country?: string;
          region?: string;
          bio?: string;
          instagram_handle?: string;
          avatar_url?: string | null;
          is_verified?: boolean;
          trust_level?: "new" | "standard" | "verified" | "suspicious";
          account_role?: "competitor" | "viewer";
          created_at?: string;
          updated_at?: string;
        };
        Update: {
          display_name?: string;
          handle?: string;
          country?: string;
          region?: string;
          bio?: string;
          instagram_handle?: string;
          avatar_url?: string | null;
          is_verified?: boolean;
          trust_level?: "new" | "standard" | "verified" | "suspicious";
          account_role?: "competitor" | "viewer";
          updated_at?: string;
        };
        Relationships: [];
      };
      seasons: {
        Row: {
          id: string;
          name: string;
          tagline: string;
          total_weeks: number;
          is_active: boolean;
          starts_at: string;
          ends_at: string;
          competitor_cap: number;
          competitor_count: number;
          competitor_registration_open: boolean;
          created_at: string;
        };
        Insert: {
          id?: string;
          name: string;
          tagline?: string;
          total_weeks?: number;
          is_active?: boolean;
          starts_at: string;
          ends_at: string;
          competitor_cap?: number;
          competitor_count?: number;
          competitor_registration_open?: boolean;
        };
        Update: {
          name?: string;
          tagline?: string;
          total_weeks?: number;
          is_active?: boolean;
          starts_at?: string;
          ends_at?: string;
          competitor_cap?: number;
          competitor_count?: number;
          competitor_registration_open?: boolean;
        };
        Relationships: [];
      };
      weeks: {
        Row: {
          id: string;
          season_id: string;
          week_number: number;
          title: string;
          theme: string;
          deadline: string;
          is_active: boolean;
          created_at: string;
        };
        Insert: {
          id?: string;
          season_id: string;
          week_number: number;
          title: string;
          theme?: string;
          deadline: string;
          is_active?: boolean;
        };
        Update: {
          week_number?: number;
          title?: string;
          theme?: string;
          deadline?: string;
          is_active?: boolean;
        };
        Relationships: [];
      };
      challenge_briefs: {
        Row: {
          id: string;
          week_id: string;
          difficulty: "easy" | "medium" | "hard";
          title: string;
          brief: string;
          points: number;
          created_at: string;
        };
        Insert: {
          id?: string;
          week_id: string;
          difficulty: "easy" | "medium" | "hard";
          title: string;
          brief: string;
          points?: number;
        };
        Update: {
          title?: string;
          brief?: string;
          points?: number;
        };
        Relationships: [];
      };
      submissions: {
        Row: {
          id: string;
          user_id: string;
          challenge_id: string;
          title: string;
          concept: string;
          ingredients: string[];
          substitutions: string;
          intended: string;
          changed: string;
          plating_description: string;
          status: "draft" | "submitted" | "scoring" | "scored" | "flagged";
          ai_score: number | null;
          community_score: number | null;
          final_score: number | null;
          rank: number | null;
          previous_rank: number | null;
          created_at: string;
          updated_at: string;
        };
        Insert: {
          id?: string;
          user_id: string;
          challenge_id: string;
          title: string;
          concept?: string;
          ingredients?: string[];
          substitutions?: string;
          intended?: string;
          changed?: string;
          plating_description?: string;
          status?: "draft" | "submitted" | "scoring" | "scored" | "flagged";
        };
        Update: {
          title?: string;
          concept?: string;
          ingredients?: string[];
          substitutions?: string;
          intended?: string;
          changed?: string;
          plating_description?: string;
          status?: "draft" | "submitted" | "scoring" | "scored" | "flagged";
          ai_score?: number | null;
          community_score?: number | null;
          final_score?: number | null;
          rank?: number | null;
          previous_rank?: number | null;
          updated_at?: string;
        };
        Relationships: [];
      };
      submission_media: {
        Row: {
          id: string;
          submission_id: string;
          url: string;
          media_type: "image" | "video";
          sort_order: number;
          created_at: string;
        };
        Insert: {
          id?: string;
          submission_id: string;
          url: string;
          media_type?: "image" | "video";
          sort_order?: number;
        };
        Update: {
          url?: string;
          sort_order?: number;
        };
        Relationships: [];
      };
      community_votes: {
        Row: {
          id: string;
          submission_id: string;
          voter_id: string;
          plating: number;
          creativity: number;
          appetite_appeal: number;
          challenge_fit: number;
          trust_weight: number;
          created_at: string;
        };
        Insert: {
          id?: string;
          submission_id: string;
          voter_id: string;
          plating: number;
          creativity: number;
          appetite_appeal: number;
          challenge_fit: number;
          trust_weight?: number;
        };
        Update: {
          plating?: number;
          creativity?: number;
          appetite_appeal?: number;
          challenge_fit?: number;
          trust_weight?: number;
        };
        Relationships: [];
      };
      guest_community_votes: {
        Row: {
          id: string;
          submission_id: string;
          client_key: string;
          plating: number;
          creativity: number;
          appetite_appeal: number;
          challenge_fit: number;
          trust_weight: number;
          created_at: string;
        };
        Insert: {
          id?: string;
          submission_id: string;
          client_key: string;
          plating: number;
          creativity: number;
          appetite_appeal: number;
          challenge_fit: number;
          trust_weight?: number;
        };
        Update: {
          plating?: number;
          creativity?: number;
          appetite_appeal?: number;
          challenge_fit?: number;
          trust_weight?: number;
        };
        Relationships: [];
      };
      ai_scores: {
        Row: {
          id: string;
          submission_id: string;
          challenge_adherence: number | null;
          visual_execution: number | null;
          plating_quality: number | null;
          creativity: number | null;
          coherence: number | null;
          ingredient_logic: number | null;
          difficulty_fulfillment: number | null;
          overall: number;
          confidence: number;
          provider: string;
          error_message: string | null;
          created_at: string;
        };
        Insert: {
          id?: string;
          submission_id: string;
          challenge_adherence?: number | null;
          visual_execution?: number | null;
          plating_quality?: number | null;
          creativity?: number | null;
          coherence?: number | null;
          ingredient_logic?: number | null;
          difficulty_fulfillment?: number | null;
          overall: number;
          confidence?: number;
          provider?: string;
          error_message?: string | null;
        };
        Update: {
          challenge_adherence?: number | null;
          visual_execution?: number | null;
          plating_quality?: number | null;
          creativity?: number | null;
          coherence?: number | null;
          ingredient_logic?: number | null;
          difficulty_fulfillment?: number | null;
          overall?: number;
          confidence?: number;
          provider?: string;
          error_message?: string | null;
        };
        Relationships: [];
      };
      leaderboard_entries: {
        Row: {
          id: string;
          week_id: string;
          user_id: string;
          scope: "global" | "country" | "region";
          scope_value: string;
          rank: number;
          previous_rank: number | null;
          score: number;
          created_at: string;
        };
        Insert: {
          id?: string;
          week_id: string;
          user_id: string;
          scope: "global" | "country" | "region";
          scope_value?: string;
          rank: number;
          previous_rank?: number | null;
          score?: number;
        };
        Update: {
          rank?: number;
          previous_rank?: number | null;
          score?: number;
        };
        Relationships: [];
      };
      moderation_flags: {
        Row: {
          id: string;
          target_type: "submission" | "vote" | "profile";
          target_id: string;
          reason: string;
          status: "pending" | "reviewed" | "dismissed" | "actioned";
          created_at: string;
        };
        Insert: {
          id?: string;
          target_type: "submission" | "vote" | "profile";
          target_id: string;
          reason?: string;
          status?: "pending" | "reviewed" | "dismissed" | "actioned";
        };
        Update: {
          reason?: string;
          status?: "pending" | "reviewed" | "dismissed" | "actioned";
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

export type Profile = Database["public"]["Tables"]["profiles"]["Row"];
export type Season = Database["public"]["Tables"]["seasons"]["Row"];
export type Week = Database["public"]["Tables"]["weeks"]["Row"];
export type ChallengeBrief = Database["public"]["Tables"]["challenge_briefs"]["Row"];
export type Submission = Database["public"]["Tables"]["submissions"]["Row"];
export type SubmissionMedia = Database["public"]["Tables"]["submission_media"]["Row"];
export type CommunityVote = Database["public"]["Tables"]["community_votes"]["Row"];
export type AiScore = Database["public"]["Tables"]["ai_scores"]["Row"];
export type LeaderboardEntry = Database["public"]["Tables"]["leaderboard_entries"]["Row"];

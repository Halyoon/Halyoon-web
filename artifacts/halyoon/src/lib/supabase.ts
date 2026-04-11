import { createClient } from "@supabase/supabase-js";

const supabaseUrl = import.meta.env.VITE_SUPABASE_URL as string;
const supabaseAnonKey = import.meta.env.VITE_SUPABASE_ANON_KEY as string;

if (!supabaseUrl || !supabaseAnonKey) {
  console.warn("Supabase credentials not configured. Auth features will be disabled.");
}

export const supabase = createClient(
  supabaseUrl || "https://placeholder.supabase.co",
  supabaseAnonKey || "placeholder"
);

export type Database = {
  public: {
    Tables: {
      trending_videos: {
        Row: {
          id: string;
          platform: "youtube" | "tiktok" | "instagram";
          video_id: string | null;
          title: string;
          creator_name: string | null;
          creator_avatar: string | null;
          thumbnail_url: string | null;
          video_url: string | null;
          view_count: number;
          like_count: number;
          comment_count: number;
          share_count: number;
          engagement_rate: number;
          category: string | null;
          tags: string[] | null;
          duration_seconds: number | null;
          trending_score: number;
          region: string;
          published_at: string | null;
          fetched_at: string;
          created_at: string;
        };
      };
    };
  };
};

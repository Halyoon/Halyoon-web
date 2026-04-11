import { createClient } from "@supabase/supabase-js";

export async function setupSupabaseTable() {
  const url = process.env.SUPABASE_URL;
  const key = process.env.SUPABASE_SERVICE_ROLE_KEY;
  if (!url || !key) {
    console.warn("Supabase credentials missing — skipping setup");
    return;
  }

  const sb = createClient(url, key);

  const { error } = await sb.from("trending_videos").select("id").limit(1);
  if (!error) {
    console.log("trending_videos table already exists");
    return;
  }

  if (error.code === "42P01" || error.message?.includes("does not exist")) {
    console.warn(
      "\n\n📋 SUPABASE SETUP REQUIRED\n" +
      "Run this SQL in your Supabase SQL Editor (https://supabase.com/dashboard/project/tkyzzpeknlwrzgtlloaw/sql/new):\n\n" +
      SETUP_SQL +
      "\n\nThen restart the server.\n"
    );
  } else {
    console.error("Supabase check error:", error.message);
  }
}

export const SETUP_SQL = `
-- Create trending_videos table
CREATE TABLE IF NOT EXISTS public.trending_videos (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  platform TEXT NOT NULL CHECK (platform IN ('youtube', 'tiktok', 'instagram')),
  video_id TEXT,
  title TEXT NOT NULL,
  creator_name TEXT,
  creator_avatar TEXT,
  thumbnail_url TEXT,
  video_url TEXT,
  view_count BIGINT DEFAULT 0,
  like_count BIGINT DEFAULT 0,
  comment_count BIGINT DEFAULT 0,
  share_count BIGINT DEFAULT 0,
  engagement_rate FLOAT DEFAULT 0,
  category TEXT,
  tags TEXT[],
  duration_seconds INT,
  trending_score FLOAT DEFAULT 0,
  region TEXT DEFAULT 'global',
  published_at TIMESTAMPTZ,
  fetched_at TIMESTAMPTZ DEFAULT NOW(),
  created_at TIMESTAMPTZ DEFAULT NOW()
);

-- Enable Row Level Security
ALTER TABLE public.trending_videos ENABLE ROW LEVEL SECURITY;

-- Allow authenticated users to read all trending videos
CREATE POLICY IF NOT EXISTS "Authenticated users can read trending_videos"
  ON public.trending_videos FOR SELECT
  TO authenticated USING (true);

-- Allow service role to insert/update (for seeding)
CREATE POLICY IF NOT EXISTS "Service role can manage trending_videos"
  ON public.trending_videos FOR ALL
  TO service_role USING (true);
`;

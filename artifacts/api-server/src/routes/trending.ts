import { Router } from "express";
import { createClient } from "@supabase/supabase-js";

const router = Router();

const supabaseUrl = process.env.SUPABASE_URL!;
const supabaseServiceKey = process.env.SUPABASE_SERVICE_ROLE_KEY!;

function getSupabase() {
  return createClient(supabaseUrl, supabaseServiceKey);
}

const SEED_DATA = [
  {
    platform: "youtube",
    video_id: "dQw4w9WgXcQ",
    title: "AI Creates Entire App in 60 Seconds — This Changes Everything",
    creator_name: "TechPulse",
    creator_avatar: "https://api.dicebear.com/7.x/avataaars/svg?seed=techpulse",
    thumbnail_url: "https://picsum.photos/seed/yt1/640/360",
    video_url: "https://youtube.com/shorts/dQw4w9WgXcQ",
    view_count: 4800000,
    like_count: 312000,
    comment_count: 18500,
    share_count: 92000,
    engagement_rate: 8.8,
    category: "Technology",
    tags: ["AI", "coding", "tech", "shorts"],
    duration_seconds: 58,
    trending_score: 97.4,
    region: "global",
    published_at: new Date(Date.now() - 2 * 24 * 60 * 60 * 1000).toISOString(),
  },
  {
    platform: "youtube",
    video_id: "abc123",
    title: "This Arabic Content Strategy Got 10M Views in 7 Days",
    creator_name: "GrowthLab Arabia",
    creator_avatar: "https://api.dicebear.com/7.x/avataaars/svg?seed=growthlab",
    thumbnail_url: "https://picsum.photos/seed/yt2/640/360",
    video_url: "https://youtube.com/shorts/abc123",
    view_count: 10200000,
    like_count: 820000,
    comment_count: 45000,
    share_count: 210000,
    engagement_rate: 10.6,
    category: "Marketing",
    tags: ["arabic", "MENA", "growth", "viral"],
    duration_seconds: 54,
    trending_score: 99.1,
    region: "MENA",
    published_at: new Date(Date.now() - 1 * 24 * 60 * 60 * 1000).toISOString(),
  },
  {
    platform: "youtube",
    video_id: "xyz789",
    title: "Watch 2 Minutes of This and You'll Never Scroll Instagram the Same Way",
    creator_name: "MindFeed",
    creator_avatar: "https://api.dicebear.com/7.x/avataaars/svg?seed=mindfeed",
    thumbnail_url: "https://picsum.photos/seed/yt3/640/360",
    video_url: "https://youtube.com/shorts/xyz789",
    view_count: 7600000,
    like_count: 590000,
    comment_count: 31000,
    share_count: 175000,
    engagement_rate: 10.5,
    category: "Education",
    tags: ["psychology", "social media", "attention"],
    duration_seconds: 60,
    trending_score: 96.8,
    region: "global",
    published_at: new Date(Date.now() - 3 * 24 * 60 * 60 * 1000).toISOString(),
  },
  {
    platform: "youtube",
    video_id: "mn456",
    title: "Kids Learn Arabic in 60 Seconds With This Trick",
    creator_name: "TfoleLearn",
    creator_avatar: "https://api.dicebear.com/7.x/avataaars/svg?seed=tfole",
    thumbnail_url: "https://picsum.photos/seed/yt4/640/360",
    video_url: "https://youtube.com/shorts/mn456",
    view_count: 3200000,
    like_count: 280000,
    comment_count: 22000,
    share_count: 145000,
    engagement_rate: 14.5,
    category: "Education",
    tags: ["arabic", "kids", "education", "learning"],
    duration_seconds: 57,
    trending_score: 95.2,
    region: "MENA",
    published_at: new Date(Date.now() - 1 * 24 * 60 * 60 * 1000).toISOString(),
  },
  {
    platform: "tiktok",
    video_id: "tt1001",
    title: "POV: You Used AI to Create 30 Days of Content in 1 Hour",
    creator_name: "@contentqueen",
    creator_avatar: "https://api.dicebear.com/7.x/avataaars/svg?seed=contentqueen",
    thumbnail_url: "https://picsum.photos/seed/tt1/360/640",
    video_url: "https://tiktok.com/@contentqueen/video/tt1001",
    view_count: 22000000,
    like_count: 1800000,
    comment_count: 92000,
    share_count: 540000,
    engagement_rate: 11.1,
    category: "Marketing",
    tags: ["AI", "contentcreator", "viral", "fyp"],
    duration_seconds: 45,
    trending_score: 99.6,
    region: "global",
    published_at: new Date(Date.now() - 12 * 60 * 60 * 1000).toISOString(),
  },
  {
    platform: "tiktok",
    video_id: "tt1002",
    title: "Duet this if you're a creator who wants 1M followers",
    creator_name: "@viralgrowth",
    creator_avatar: "https://api.dicebear.com/7.x/avataaars/svg?seed=viralgrowth",
    thumbnail_url: "https://picsum.photos/seed/tt2/360/640",
    video_url: "https://tiktok.com/@viralgrowth/video/tt1002",
    view_count: 18500000,
    like_count: 2100000,
    comment_count: 118000,
    share_count: 830000,
    engagement_rate: 16.5,
    category: "Entertainment",
    tags: ["duet", "viral", "creator", "fyp"],
    duration_seconds: 30,
    trending_score: 98.9,
    region: "global",
    published_at: new Date(Date.now() - 18 * 60 * 60 * 1000).toISOString(),
  },
  {
    platform: "tiktok",
    video_id: "tt1003",
    title: "أطفال يتعلمون العربية مع تفولة — لا تبكي 🥺",
    creator_name: "@tfole.kids",
    creator_avatar: "https://api.dicebear.com/7.x/avataaars/svg?seed=tfole2",
    thumbnail_url: "https://picsum.photos/seed/tt3/360/640",
    video_url: "https://tiktok.com/@tfole.kids/video/tt1003",
    view_count: 9200000,
    like_count: 1200000,
    comment_count: 67000,
    share_count: 390000,
    engagement_rate: 17.9,
    category: "Education",
    tags: ["arabic", "kids", "تفولة", "MENA", "fyp"],
    duration_seconds: 38,
    trending_score: 97.7,
    region: "MENA",
    published_at: new Date(Date.now() - 6 * 60 * 60 * 1000).toISOString(),
  },
  {
    platform: "tiktok",
    video_id: "tt1004",
    title: "How I Went From 0 to 500K Followers Using Data (Not Luck)",
    creator_name: "@halyoon.growth",
    creator_avatar: "https://api.dicebear.com/7.x/avataaars/svg?seed=halyoon2",
    thumbnail_url: "https://picsum.photos/seed/tt4/360/640",
    video_url: "https://tiktok.com/@halyoon.growth/video/tt1004",
    view_count: 6700000,
    like_count: 720000,
    comment_count: 38000,
    share_count: 220000,
    engagement_rate: 14.6,
    category: "Marketing",
    tags: ["data", "growth", "socialmedia", "creator"],
    duration_seconds: 52,
    trending_score: 96.1,
    region: "global",
    published_at: new Date(Date.now() - 2 * 24 * 60 * 60 * 1000).toISOString(),
  },
  {
    platform: "instagram",
    video_id: "ig1001",
    title: "The reel format that got me 800K views in 24 hours (save this)",
    creator_name: "@reelmaster",
    creator_avatar: "https://api.dicebear.com/7.x/avataaars/svg?seed=reelmaster",
    thumbnail_url: "https://picsum.photos/seed/ig1/360/640",
    video_url: "https://instagram.com/reel/ig1001",
    view_count: 8200000,
    like_count: 640000,
    comment_count: 28000,
    share_count: 190000,
    engagement_rate: 10.5,
    category: "Marketing",
    tags: ["reels", "viral", "instagram", "contentcreator"],
    duration_seconds: 29,
    trending_score: 98.2,
    region: "global",
    published_at: new Date(Date.now() - 24 * 60 * 60 * 1000).toISOString(),
  },
  {
    platform: "instagram",
    video_id: "ig1002",
    title: "Stop making Reels without watching this first 🔴",
    creator_name: "@socialsecrets",
    creator_avatar: "https://api.dicebear.com/7.x/avataaars/svg?seed=socialsecrets",
    thumbnail_url: "https://picsum.photos/seed/ig2/360/640",
    video_url: "https://instagram.com/reel/ig1002",
    view_count: 12000000,
    like_count: 870000,
    comment_count: 41000,
    share_count: 310000,
    engagement_rate: 10.2,
    category: "Education",
    tags: ["reels", "tutorial", "instagram", "growth"],
    duration_seconds: 35,
    trending_score: 99.3,
    region: "global",
    published_at: new Date(Date.now() - 8 * 60 * 60 * 1000).toISOString(),
  },
  {
    platform: "instagram",
    video_id: "ig1003",
    title: "محتوى الأطفال الأكثر مشاهدة في المنطقة العربية هذا الأسبوع",
    creator_name: "@arabiakids",
    creator_avatar: "https://api.dicebear.com/7.x/avataaars/svg?seed=arabiakids",
    thumbnail_url: "https://picsum.photos/seed/ig3/360/640",
    video_url: "https://instagram.com/reel/ig1003",
    view_count: 4500000,
    like_count: 410000,
    comment_count: 19000,
    share_count: 155000,
    engagement_rate: 12.8,
    category: "Entertainment",
    tags: ["arabic", "kids", "MENA", "trending"],
    duration_seconds: 42,
    trending_score: 94.5,
    region: "MENA",
    published_at: new Date(Date.now() - 3 * 24 * 60 * 60 * 1000).toISOString(),
  },
  {
    platform: "instagram",
    video_id: "ig1004",
    title: "I analyzed 10,000 viral reels — here's exactly what they have in common",
    creator_name: "@datadrivenreels",
    creator_avatar: "https://api.dicebear.com/7.x/avataaars/svg?seed=datareel",
    thumbnail_url: "https://picsum.photos/seed/ig4/360/640",
    video_url: "https://instagram.com/reel/ig1004",
    view_count: 6800000,
    like_count: 580000,
    comment_count: 27000,
    share_count: 240000,
    engagement_rate: 12.4,
    category: "Marketing",
    tags: ["data", "viral", "reels", "analysis"],
    duration_seconds: 55,
    trending_score: 96.7,
    region: "global",
    published_at: new Date(Date.now() - 2 * 24 * 60 * 60 * 1000).toISOString(),
  },
];

async function ensureTableAndSeed() {
  if (!supabaseUrl || !supabaseServiceKey) return;
  const sb = getSupabase();

  const { data: existing } = await sb
    .from("trending_videos")
    .select("id")
    .limit(1);

  if (existing && existing.length > 0) return;

  const { error } = await sb.from("trending_videos").insert(SEED_DATA);
  if (error) console.error("Seed error:", error.message);
  else console.log("Seeded trending_videos with", SEED_DATA.length, "rows");
}

ensureTableAndSeed().catch(console.error);

router.get("/", async (req, res) => {
  try {
    const sb = getSupabase();
    const { platform, category, region, limit = "20", offset = "0" } = req.query as Record<string, string>;

    let query = sb
      .from("trending_videos")
      .select("*")
      .order("trending_score", { ascending: false })
      .range(parseInt(offset), parseInt(offset) + parseInt(limit) - 1);

    if (platform && platform !== "all") query = query.eq("platform", platform);
    if (category) query = query.eq("category", category);
    if (region) query = query.eq("region", region);

    const { data, error } = await query;
    if (error) throw error;

    res.json({ videos: data || [], total: data?.length || 0 });
  } catch (err: any) {
    console.error("Trending fetch error:", err);
    res.status(500).json({ error: err.message });
  }
});

router.get("/stats", async (_req, res) => {
  try {
    const sb = getSupabase();
    const { data, error } = await sb.from("trending_videos").select("platform, trending_score, view_count");
    if (error) throw error;

    const stats = { youtube: 0, tiktok: 0, instagram: 0, total: data?.length || 0 };
    data?.forEach((v) => { stats[v.platform as keyof typeof stats] = (stats[v.platform as keyof typeof stats] as number) + 1; });

    res.json(stats);
  } catch (err: any) {
    res.status(500).json({ error: err.message });
  }
});

export default router;

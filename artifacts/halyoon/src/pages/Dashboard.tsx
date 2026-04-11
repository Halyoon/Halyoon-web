import React, { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { useAuth } from "@/contexts/AuthContext";
import { useLocation } from "wouter";
import {
  TrendingUp, LogOut, Search, Filter, Play, Heart, MessageCircle, Share2,
  Eye, ChevronDown, Zap, Youtube, BarChart3, RefreshCw, ExternalLink, X
} from "lucide-react";

interface Video {
  id: string;
  platform: "youtube" | "tiktok" | "instagram";
  video_id: string;
  title: string;
  creator_name: string;
  creator_avatar: string;
  thumbnail_url: string;
  video_url: string;
  view_count: number;
  like_count: number;
  comment_count: number;
  share_count: number;
  engagement_rate: number;
  category: string;
  tags: string[];
  duration_seconds: number;
  trending_score: number;
  region: string;
  published_at: string;
}

const PLATFORM_CONFIG = {
  all: { label: "All Platforms", color: "#2A4F88", bg: "rgba(42,79,136,0.08)" },
  youtube: { label: "YouTube Shorts", color: "#FF0000", bg: "rgba(255,0,0,0.08)" },
  tiktok: { label: "TikTok", color: "#010101", bg: "rgba(0,0,0,0.06)" },
  instagram: { label: "Instagram Reels", color: "#E1306C", bg: "rgba(225,48,108,0.08)" },
};

function formatNum(n: number): string {
  if (n >= 1_000_000) return (n / 1_000_000).toFixed(1) + "M";
  if (n >= 1_000) return (n / 1_000).toFixed(0) + "K";
  return String(n);
}

function timeAgo(dateStr: string): string {
  const diff = Date.now() - new Date(dateStr).getTime();
  const h = Math.floor(diff / 3_600_000);
  if (h < 1) return "Just now";
  if (h < 24) return `${h}h ago`;
  return `${Math.floor(h / 24)}d ago`;
}

function PlatformIcon({ platform, size = 14 }: { platform: string; size?: number }) {
  if (platform === "youtube") return <Youtube style={{ width: size, height: size, color: "#FF0000" }} />;
  if (platform === "tiktok") return (
    <svg viewBox="0 0 24 24" style={{ width: size, height: size, fill: "#010101" }}>
      <path d="M19.59 6.69a4.83 4.83 0 01-3.77-4.25V2h-3.45v13.67a2.89 2.89 0 01-2.88 2.5 2.89 2.89 0 01-2.89-2.89 2.89 2.89 0 012.89-2.89c.28 0 .54.04.79.1V9.01a6.32 6.32 0 00-.79-.05 6.34 6.34 0 00-6.34 6.34 6.34 6.34 0 006.34 6.34 6.34 6.34 0 006.33-6.34V8.69a8.18 8.18 0 004.77 1.51V6.77a4.85 4.85 0 01-1-.08z" />
    </svg>
  );
  return (
    <svg viewBox="0 0 24 24" style={{ width: size, height: size, fill: "#E1306C" }}>
      <path d="M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zm0-2.163c-3.259 0-3.667.014-4.947.072-4.358.2-6.78 2.618-6.98 6.98-.059 1.281-.073 1.689-.073 4.948 0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98 1.281.058 1.689.072 4.948.072 3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98-1.281-.059-1.69-.073-4.949-.073zm0 5.838c-3.403 0-6.162 2.759-6.162 6.162s2.759 6.163 6.162 6.163 6.162-2.759 6.162-6.163c0-3.403-2.759-6.162-6.162-6.162zm0 10.162c-2.209 0-4-1.79-4-4 0-2.209 1.791-4 4-4s4 1.791 4 4c0 2.21-1.791 4-4 4zm6.406-11.845c-.796 0-1.441.645-1.441 1.44s.645 1.44 1.441 1.44c.795 0 1.439-.645 1.439-1.44s-.644-1.44-1.439-1.44z" />
    </svg>
  );
}

function VideoCard({ video, onSelect }: { video: Video; onSelect: (v: Video) => void }) {
  const conf = PLATFORM_CONFIG[video.platform];
  return (
    <motion.div
      initial={{ opacity: 0, y: 12 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.35 }}
      className="bg-white border border-gray-200 overflow-hidden group hover:shadow-md hover:-translate-y-0.5 transition-all duration-300 cursor-pointer"
      style={{ borderRadius: "2px" }}
      onClick={() => onSelect(video)}
    >
      <div className="relative overflow-hidden bg-gray-100 aspect-video">
        <img
          src={video.thumbnail_url}
          alt={video.title}
          className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
          onError={(e) => { (e.target as HTMLImageElement).src = `https://picsum.photos/seed/${video.id}/640/360`; }}
        />
        <div className="absolute inset-0 bg-black/20 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center">
          <div className="w-10 h-10 rounded-full bg-white/90 flex items-center justify-center shadow-md">
            <Play className="w-4 h-4 ml-0.5" style={{ color: "#2A4F88" }} />
          </div>
        </div>
        <div className="absolute top-2 left-2 flex items-center gap-1.5 px-2 py-1 text-[10px] font-bold backdrop-blur-sm" style={{ background: "rgba(255,255,255,0.92)", borderRadius: "2px", color: conf.color }}>
          <PlatformIcon platform={video.platform} size={11} />
          {conf.label}
        </div>
        <div className="absolute top-2 right-2 flex items-center gap-1 px-2 py-1 text-[10px] font-bold text-white" style={{ background: "rgba(42,79,136,0.9)", borderRadius: "2px" }}>
          <Zap className="w-2.5 h-2.5" />
          {video.trending_score.toFixed(0)}
        </div>
        {video.duration_seconds && (
          <div className="absolute bottom-2 right-2 px-1.5 py-0.5 text-[10px] font-medium text-white" style={{ background: "rgba(0,0,0,0.7)", borderRadius: "2px" }}>
            {Math.floor(video.duration_seconds / 60)}:{String(video.duration_seconds % 60).padStart(2, "0")}
          </div>
        )}
      </div>

      <div className="p-3">
        <div className="flex items-center gap-2 mb-2">
          <img
            src={video.creator_avatar}
            alt={video.creator_name}
            className="w-5 h-5 rounded-full flex-shrink-0"
            onError={(e) => { (e.target as HTMLImageElement).src = `https://api.dicebear.com/7.x/avataaars/svg?seed=${video.creator_name}`; }}
          />
          <span className="text-xs text-gray-500 truncate">{video.creator_name}</span>
          <span className="text-xs text-gray-300 ml-auto flex-shrink-0">{timeAgo(video.published_at)}</span>
        </div>

        <h3 className="text-sm font-semibold leading-snug mb-2.5 line-clamp-2" style={{ color: "#2A4F88" }}>{video.title}</h3>

        <div className="flex items-center gap-3 text-xs text-gray-500">
          <div className="flex items-center gap-1">
            <Eye className="w-3 h-3" />
            <span>{formatNum(video.view_count)}</span>
          </div>
          <div className="flex items-center gap-1">
            <Heart className="w-3 h-3" />
            <span>{formatNum(video.like_count)}</span>
          </div>
          <div className="flex items-center gap-1">
            <Share2 className="w-3 h-3" />
            <span>{formatNum(video.share_count)}</span>
          </div>
          <div className="flex items-center gap-1 ml-auto" style={{ color: "#00FFD4" }}>
            <TrendingUp className="w-3 h-3" />
            <span className="font-semibold">{video.engagement_rate.toFixed(1)}%</span>
          </div>
        </div>

        {video.category && (
          <div className="mt-2 flex flex-wrap gap-1">
            <span className="text-[10px] px-1.5 py-0.5 font-medium" style={{ background: "rgba(42,79,136,0.06)", color: "#2A4F88", borderRadius: "2px" }}>
              {video.category}
            </span>
            {video.region === "MENA" && (
              <span className="text-[10px] px-1.5 py-0.5 font-medium" style={{ background: "rgba(0,255,212,0.08)", color: "#00b89c", borderRadius: "2px" }}>
                MENA
              </span>
            )}
          </div>
        )}
      </div>
    </motion.div>
  );
}

function VideoModal({ video, onClose }: { video: Video; onClose: () => void }) {
  const conf = PLATFORM_CONFIG[video.platform];
  return (
    <AnimatePresence>
      <div className="fixed inset-0 z-[200] flex items-center justify-center p-4">
        <motion.div
          initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}
          className="absolute inset-0 bg-black/60 backdrop-blur-sm"
          onClick={onClose}
        />
        <motion.div
          initial={{ opacity: 0, scale: 0.95 }} animate={{ opacity: 1, scale: 1 }} exit={{ opacity: 0, scale: 0.95 }}
          transition={{ duration: 0.2 }}
          className="relative w-full max-w-2xl bg-white shadow-2xl max-h-[90vh] overflow-y-auto"
          style={{ borderRadius: "2px" }}
        >
          <div className="absolute inset-x-0 top-0 h-0.5" style={{ background: `linear-gradient(90deg, #2A4F88, #00FFD4)` }} />
          <div className="relative aspect-video bg-gray-100">
            <img src={video.thumbnail_url} alt={video.title} className="w-full h-full object-cover" />
            <div className="absolute inset-0 flex items-center justify-center">
              <a href={video.video_url} target="_blank" rel="noopener noreferrer"
                className="w-16 h-16 rounded-full bg-white/90 flex items-center justify-center shadow-xl hover:scale-110 transition-transform">
                <Play className="w-6 h-6 ml-1" style={{ color: "#2A4F88" }} />
              </a>
            </div>
            <button onClick={onClose} className="absolute top-3 right-3 w-8 h-8 bg-black/50 text-white flex items-center justify-center hover:bg-black/70 transition-colors" style={{ borderRadius: "2px" }}>
              <X className="w-4 h-4" />
            </button>
          </div>
          <div className="p-5">
            <div className="flex items-center gap-2 mb-3">
              <div className="flex items-center gap-1.5 px-2 py-1 text-xs font-semibold" style={{ background: conf.bg, color: conf.color, borderRadius: "2px" }}>
                <PlatformIcon platform={video.platform} size={12} />
                {conf.label}
              </div>
              {video.category && <span className="text-xs px-2 py-1 text-gray-600 bg-gray-100" style={{ borderRadius: "2px" }}>{video.category}</span>}
              {video.region === "MENA" && <span className="text-xs px-2 py-1 font-medium" style={{ background: "rgba(0,255,212,0.08)", color: "#00b89c", borderRadius: "2px" }}>MENA</span>}
            </div>
            <h2 className="text-lg font-bold mb-2 leading-snug" style={{ color: "#2A4F88" }}>{video.title}</h2>
            <div className="flex items-center gap-2 mb-5">
              <img src={video.creator_avatar} alt="" className="w-7 h-7 rounded-full" />
              <span className="text-sm font-medium text-gray-700">{video.creator_name}</span>
              <span className="text-xs text-gray-400 ml-auto">{timeAgo(video.published_at)}</span>
            </div>
            <div className="grid grid-cols-4 gap-3 mb-5">
              {[
                { icon: Eye, label: "Views", value: formatNum(video.view_count), color: "#2A4F88" },
                { icon: Heart, label: "Likes", value: formatNum(video.like_count), color: "#E85600" },
                { icon: MessageCircle, label: "Comments", value: formatNum(video.comment_count), color: "#2A4F88" },
                { icon: Share2, label: "Shares", value: formatNum(video.share_count), color: "#00FFD4" },
              ].map(({ icon: Icon, label, value, color }) => (
                <div key={label} className="bg-gray-50 border border-gray-100 p-3 text-center" style={{ borderRadius: "2px" }}>
                  <Icon className="w-4 h-4 mx-auto mb-1" style={{ color }} />
                  <div className="text-sm font-bold" style={{ color }}>{value}</div>
                  <div className="text-[10px] text-gray-400">{label}</div>
                </div>
              ))}
            </div>
            <div className="flex items-center justify-between p-3 mb-4" style={{ background: "rgba(42,79,136,0.04)", borderRadius: "2px", border: "1px solid rgba(42,79,136,0.1)" }}>
              <div>
                <div className="text-xs text-gray-500 mb-0.5">Engagement Rate</div>
                <div className="text-xl font-black" style={{ color: "#00FFD4" }}>{video.engagement_rate.toFixed(1)}%</div>
              </div>
              <div>
                <div className="text-xs text-gray-500 mb-0.5">Trending Score</div>
                <div className="text-xl font-black" style={{ color: "#2A4F88" }}>{video.trending_score.toFixed(0)}/100</div>
              </div>
              <div>
                <div className="text-xs text-gray-500 mb-0.5">Duration</div>
                <div className="text-xl font-black" style={{ color: "#2A4F88" }}>
                  {video.duration_seconds ? `${video.duration_seconds}s` : "—"}
                </div>
              </div>
            </div>
            {video.tags && video.tags.length > 0 && (
              <div className="flex flex-wrap gap-1.5 mb-5">
                {video.tags.map((tag) => (
                  <span key={tag} className="text-xs px-2 py-0.5 text-gray-500 bg-gray-100" style={{ borderRadius: "2px" }}>#{tag}</span>
                ))}
              </div>
            )}
            <a href={video.video_url} target="_blank" rel="noopener noreferrer"
              className="flex items-center justify-center gap-2 w-full py-2.5 text-sm font-semibold text-white transition-opacity hover:opacity-90"
              style={{ background: "#2A4F88", borderRadius: "2px" }}>
              <ExternalLink className="w-4 h-4" />
              Open on {conf.label}
            </a>
          </div>
        </motion.div>
      </div>
    </AnimatePresence>
  );
}

export default function Dashboard() {
  const { user, signOut, loading } = useAuth();
  const [, setLocation] = useLocation();
  const [platform, setPlatform] = useState<"all" | "youtube" | "tiktok" | "instagram">("all");
  const [videos, setVideos] = useState<Video[]>([]);
  const [fetchLoading, setFetchLoading] = useState(true);
  const [searchQuery, setSearchQuery] = useState("");
  const [selectedVideo, setSelectedVideo] = useState<Video | null>(null);
  const [refreshing, setRefreshing] = useState(false);

  useEffect(() => {
    if (!loading && !user) setLocation("/");
  }, [user, loading, setLocation]);

  const fetchVideos = async () => {
    setFetchLoading(true);
    try {
      const base = import.meta.env.BASE_URL || "/";
      const params = new URLSearchParams();
      if (platform !== "all") params.set("platform", platform);
      params.set("limit", "20");
      const res = await fetch(`${base}api/trending?${params}`);
      const data = await res.json();
      setVideos(data.videos || []);
    } catch (err) {
      console.error("Failed to fetch videos:", err);
    } finally {
      setFetchLoading(false);
      setRefreshing(false);
    }
  };

  useEffect(() => { fetchVideos(); }, [platform]);

  const handleRefresh = () => { setRefreshing(true); fetchVideos(); };

  const filteredVideos = videos.filter((v) =>
    !searchQuery || v.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
    v.creator_name?.toLowerCase().includes(searchQuery.toLowerCase()) ||
    v.tags?.some((t) => t.toLowerCase().includes(searchQuery.toLowerCase()))
  );

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-white">
        <div className="flex flex-col items-center gap-3">
          <div className="w-8 h-8 border-2 border-[#00FFD4] border-t-transparent rounded-full animate-spin" />
          <span className="text-sm text-gray-500">Loading...</span>
        </div>
      </div>
    );
  }

  if (!user) return null;

  const displayName = user.user_metadata?.full_name || user.email?.split("@")[0] || "User";
  const initials = displayName.split(" ").map((w: string) => w[0]).join("").toUpperCase().slice(0, 2);

  return (
    <div className="min-h-screen" style={{ background: "#F8F8FC" }}>
      <header className="sticky top-0 z-40 bg-white border-b border-gray-200 shadow-sm">
        <div className="container mx-auto px-6 h-16 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="w-7 h-7 flex items-center justify-center font-black text-xs text-white" style={{ background: "linear-gradient(135deg, #2A4F88, #1a3360)", borderRadius: "2px" }}>H</div>
            <span className="font-bold text-sm tracking-wider" style={{ color: "#2A4F88" }}>HALYOON</span>
            <span className="text-gray-300 text-xs">|</span>
            <span className="text-sm font-medium text-gray-500 flex items-center gap-1.5">
              <TrendingUp className="w-3.5 h-3.5" style={{ color: "#00FFD4" }} />
              Trending Intelligence
            </span>
          </div>

          <div className="flex items-center gap-3">
            <div className="flex items-center gap-2.5">
              <div className="w-8 h-8 flex items-center justify-center text-xs font-bold text-white" style={{ background: "linear-gradient(135deg, #00FFD4, #41E9CD)", color: "#1a3360", borderRadius: "2px" }}>
                {initials}
              </div>
              <div className="hidden sm:block">
                <p className="text-xs font-semibold leading-none" style={{ color: "#2A4F88" }}>{displayName}</p>
                <p className="text-[10px] text-gray-400 leading-none mt-0.5">{user.email}</p>
              </div>
            </div>
            <button
              onClick={signOut}
              className="flex items-center gap-1.5 px-3 py-1.5 text-xs font-semibold border border-gray-200 text-gray-500 hover:text-[#2A4F88] hover:border-[#2A4F88]/30 transition-all"
              style={{ borderRadius: "2px" }}
            >
              <LogOut className="w-3.5 h-3.5" />
              Sign out
            </button>
          </div>
        </div>
      </header>

      <div className="container mx-auto px-6 py-6">
        <div className="mb-6">
          <h1 className="text-2xl font-bold mb-1" style={{ color: "#2A4F88" }}>Trending Videos</h1>
          <p className="text-sm text-gray-500">Real-time viral content across TikTok, YouTube Shorts & Instagram Reels</p>
        </div>

        <div className="flex flex-col sm:flex-row gap-3 mb-6">
          <div className="flex gap-1 p-1 bg-white border border-gray-200" style={{ borderRadius: "2px" }}>
            {(Object.keys(PLATFORM_CONFIG) as Array<keyof typeof PLATFORM_CONFIG>).map((p) => (
              <button
                key={p}
                onClick={() => setPlatform(p as any)}
                className="px-3 py-1.5 text-xs font-semibold transition-all duration-200 flex items-center gap-1.5"
                style={{
                  borderRadius: "2px",
                  background: platform === p ? "#2A4F88" : "transparent",
                  color: platform === p ? "#fff" : "#6b7280",
                }}
              >
                {p !== "all" && <PlatformIcon platform={p} size={11} />}
                {PLATFORM_CONFIG[p].label}
              </button>
            ))}
          </div>

          <div className="relative flex-1 max-w-sm">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400" />
            <input
              type="text"
              placeholder="Search videos, creators, tags..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="w-full pl-9 pr-4 py-2 border border-gray-200 bg-white text-sm focus:outline-none focus:border-[#2A4F88]/40 transition-colors"
              style={{ borderRadius: "2px" }}
            />
          </div>

          <button
            onClick={handleRefresh}
            disabled={refreshing}
            className="flex items-center gap-2 px-4 py-2 text-xs font-semibold border border-gray-200 bg-white text-gray-600 hover:border-[#2A4F88]/30 hover:text-[#2A4F88] transition-all disabled:opacity-50"
            style={{ borderRadius: "2px" }}
          >
            <RefreshCw className={`w-3.5 h-3.5 ${refreshing ? "animate-spin" : ""}`} />
            Refresh
          </button>
        </div>

        {fetchLoading ? (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4">
            {Array.from({ length: 8 }).map((_, i) => (
              <div key={i} className="bg-white border border-gray-200 overflow-hidden animate-pulse" style={{ borderRadius: "2px" }}>
                <div className="aspect-video bg-gray-200" />
                <div className="p-3 space-y-2">
                  <div className="h-3 bg-gray-200 rounded w-3/4" />
                  <div className="h-3 bg-gray-200 rounded w-full" />
                  <div className="h-3 bg-gray-200 rounded w-1/2" />
                </div>
              </div>
            ))}
          </div>
        ) : filteredVideos.length === 0 ? (
          <div className="text-center py-20">
            <BarChart3 className="w-12 h-12 mx-auto mb-4 text-gray-300" />
            <p className="text-gray-500 font-medium">No trending videos found</p>
            <p className="text-sm text-gray-400 mt-1">Try a different platform or search term</p>
          </div>
        ) : (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4">
            {filteredVideos.map((video) => (
              <VideoCard key={video.id} video={video} onSelect={setSelectedVideo} />
            ))}
          </div>
        )}
      </div>

      {selectedVideo && <VideoModal video={selectedVideo} onClose={() => setSelectedVideo(null)} />}
    </div>
  );
}

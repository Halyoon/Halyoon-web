import React from "react";
import { motion } from "framer-motion";
import { useInView } from "framer-motion";
import { useRef } from "react";
import { Database, Search, Video, RefreshCw } from "lucide-react";

const pillars = [
  {
    icon: Database,
    number: "01",
    title: "Data Layer",
    color: "primary",
    colorClass: "text-primary",
    bgClass: "bg-primary/10",
    borderClass: "border-primary/20",
    glowClass: "group-hover:shadow-[0_0_30px_hsl(var(--primary)/0.15)]",
    desc: "Continuously collects influencer, channel, and viral video data across TikTok, YouTube Shorts, and Instagram Reels — structured, labeled, and ready for intelligence extraction.",
    tags: ["TikTok", "YouTube Shorts", "Instagram Reels"],
  },
  {
    icon: Search,
    number: "02",
    title: "Search & Recommendation Engine",
    color: "accent",
    colorClass: "text-accent",
    bgClass: "bg-accent/10",
    borderClass: "border-accent/20",
    glowClass: "group-hover:shadow-[0_0_30px_hsl(var(--accent)/0.15)]",
    desc: "Finds similar channels, top-performing content patterns, categories, formats, and styles most likely to work — intelligently ranked for any target audience or vertical.",
    tags: ["Pattern Matching", "Category Analysis", "Style Ranking"],
  },
  {
    icon: Video,
    number: "03",
    title: "AI Video Generation",
    color: "primary",
    colorClass: "text-primary",
    bgClass: "bg-primary/10",
    borderClass: "border-primary/20",
    glowClass: "group-hover:shadow-[0_0_30px_hsl(var(--primary)/0.15)]",
    desc: "Generates new videos based on reference videos, natural language prompts, content style and category, and selected AI model parameters — at scale.",
    tags: ["Prompt-to-Video", "Reference-Based", "Multi-Model"],
  },
  {
    icon: RefreshCw,
    number: "04",
    title: "Feedback Loop",
    color: "accent",
    colorClass: "text-accent",
    bgClass: "bg-accent/10",
    borderClass: "border-accent/20",
    glowClass: "group-hover:shadow-[0_0_30px_hsl(var(--accent)/0.15)]",
    desc: "Re-fetches channel and performance data to continuously improve recommendations, refine prompt quality, and optimize AI model parameters through real-world feedback.",
    tags: ["Performance Learning", "Prompt Optimization", "Continuous Improvement"],
  },
];

export default function WhatItDoes() {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });

  return (
    <section id="platform" className="py-28 px-6">
      <div className="container mx-auto">
        <motion.div
          ref={ref}
          initial={{ opacity: 0, y: 40 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
          className="max-w-3xl mx-auto text-center mb-20"
        >
          <span className="inline-block text-xs font-semibold uppercase tracking-widest text-primary mb-4 px-3 py-1 rounded-full bg-primary/10 border border-primary/20">
            What Halyoon Does
          </span>
          <h2 className="text-4xl md:text-5xl font-bold text-white mb-6 leading-tight">
            Four Core Pillars of{" "}
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-primary to-accent">
              Social Growth Intelligence
            </span>
          </h2>
          <p className="text-lg text-muted-foreground leading-relaxed">
            Each layer works in concert — from raw data collection to AI-generated output, continuously refined by performance signal.
          </p>
        </motion.div>

        <div className="grid md:grid-cols-2 gap-6">
          {pillars.map((pillar, i) => (
            <motion.div
              key={pillar.title}
              initial={{ opacity: 0, y: 40 }}
              animate={isInView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.7, delay: i * 0.15, ease: [0.16, 1, 0.3, 1] }}
              className={`glass-card rounded-2xl p-8 group transition-all duration-500 ${pillar.glowClass} hover:-translate-y-1`}
            >
              <div className="flex items-start gap-5">
                <div className={`w-12 h-12 rounded-xl ${pillar.bgClass} border ${pillar.borderClass} flex items-center justify-center flex-shrink-0 group-hover:scale-110 transition-transform duration-300`}>
                  <pillar.icon className={`w-6 h-6 ${pillar.colorClass}`} />
                </div>
                <div className="flex-1">
                  <div className="flex items-center gap-3 mb-3">
                    <span className={`text-xs font-mono font-bold ${pillar.colorClass} opacity-60`}>{pillar.number}</span>
                    <h3 className="text-xl font-bold text-white">{pillar.title}</h3>
                  </div>
                  <p className="text-muted-foreground leading-relaxed mb-5">{pillar.desc}</p>
                  <div className="flex flex-wrap gap-2">
                    {pillar.tags.map((tag) => (
                      <span key={tag} className={`text-xs px-2 py-1 rounded-full ${pillar.bgClass} ${pillar.colorClass} border ${pillar.borderClass} font-medium`}>
                        {tag}
                      </span>
                    ))}
                  </div>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}

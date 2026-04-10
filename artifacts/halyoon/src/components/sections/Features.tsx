import React from "react";
import { motion } from "framer-motion";
import { useInView } from "framer-motion";
import { useRef } from "react";
import { Flame, Library, UserCheck, Palette, Wand2, Film, SlidersHorizontal, RotateCcw, MapPin, Rocket } from "lucide-react";

const features = [
  { icon: Flame, title: "Viral Trend Intelligence", desc: "Real-time detection of emerging trends before they peak.", color: "primary" },
  { icon: Library, title: "Cross-Platform Channel Library", desc: "Searchable database of channels across TikTok, Reels, and Shorts.", color: "accent" },
  { icon: UserCheck, title: "Influencer Classification", desc: "Automated tagging of creators by niche, style, and performance tier.", color: "primary" },
  { icon: Palette, title: "Category & Style Analysis", desc: "Deep content categorization across formats, tones, and visual styles.", color: "accent" },
  { icon: Wand2, title: "AI Prompt-to-Video Workflow", desc: "Turn a text prompt into a production-ready video using proven patterns.", color: "primary" },
  { icon: Film, title: "Reference-to-Video Generation", desc: "Use any viral video as a style reference to generate original content.", color: "accent" },
  { icon: SlidersHorizontal, title: "Recommendation Optimization", desc: "Smart ranking of content formats and strategies by predicted performance.", color: "primary" },
  { icon: RotateCcw, title: "Feedback-Based Learning Loop", desc: "Performance signals continuously refine the recommendation engine.", color: "accent" },
  { icon: MapPin, title: "Arabic-First / MENA Insights", desc: "Specialized trend data and models for the Arabic-speaking market.", color: "primary" },
  { icon: Rocket, title: "Scalable Content Engine", desc: "Built to generate and manage content at enterprise scale.", color: "accent" },
];

export default function Features() {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });

  return (
    <section id="features" className="py-28 px-6">
      <div className="container mx-auto">
        <motion.div
          ref={ref}
          initial={{ opacity: 0, y: 40 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
          className="max-w-3xl mx-auto text-center mb-20"
        >
          <span className="inline-block text-xs font-semibold uppercase tracking-widest text-primary mb-4 px-3 py-1 rounded-full bg-primary/10 border border-primary/20">
            Platform Features
          </span>
          <h2 className="text-4xl md:text-5xl font-bold text-white mb-6 leading-tight">
            Everything You Need to{" "}
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-primary to-accent">
              Own Your Niche
            </span>
          </h2>
          <p className="text-lg text-muted-foreground leading-relaxed">
            Halyoon's platform is built from the ground up to give growth teams, brands, and media businesses an unfair advantage.
          </p>
        </motion.div>

        <div className="grid sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-5 gap-4">
          {features.map((feature, i) => (
            <motion.div
              key={feature.title}
              initial={{ opacity: 0, y: 30 }}
              animate={isInView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.6, delay: i * 0.06, ease: [0.16, 1, 0.3, 1] }}
              className={`glass-card rounded-2xl p-5 group hover:-translate-y-1 transition-all duration-300
                ${feature.color === "primary" ? "hover:border-primary/20 hover:shadow-[0_0_20px_hsl(var(--primary)/0.1)]" : "hover:border-accent/20 hover:shadow-[0_0_20px_hsl(var(--accent)/0.1)]"}`}
            >
              <div className={`w-9 h-9 rounded-lg mb-4 flex items-center justify-center
                ${feature.color === "primary" ? "bg-primary/15 border border-primary/25 group-hover:bg-primary/25" : "bg-accent/15 border border-accent/25 group-hover:bg-accent/25"}
                transition-colors duration-300`}>
                <feature.icon className={`w-4 h-4 ${feature.color === "primary" ? "text-primary" : "text-accent"}`} />
              </div>
              <h3 className="text-sm font-semibold text-white mb-2 leading-snug">{feature.title}</h3>
              <p className="text-xs text-muted-foreground leading-relaxed">{feature.desc}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}

import React from "react";
import { motion } from "framer-motion";
import { useInView } from "framer-motion";
import { useRef } from "react";
import { Download, Tag, Sparkles, TrendingUp } from "lucide-react";

const steps = [
  {
    icon: Download,
    step: "01",
    title: "Collect Viral Social Data",
    desc: "Halyoon continuously harvests video, channel, and engagement data from TikTok, YouTube Shorts, and Instagram Reels across categories, languages, and regions.",
    color: "primary",
  },
  {
    icon: Tag,
    step: "02",
    title: "Classify Channels, Categories & Trends",
    desc: "AI-powered classification maps channels and videos to content styles, trend categories, performance tiers, and engagement patterns that define what works.",
    color: "accent",
  },
  {
    icon: Sparkles,
    step: "03",
    title: "Generate Videos With AI",
    desc: "Select proven patterns, add your prompt or reference video, choose your AI model, and let Halyoon generate content aligned with winning styles and formats.",
    color: "primary",
  },
  {
    icon: TrendingUp,
    step: "04",
    title: "Optimize Through Feedback",
    desc: "Performance data flows back into the system — refining recommendations, improving prompts, and updating model parameters based on what actually grows channels.",
    color: "accent",
  },
];

export default function HowItWorks() {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });

  return (
    <section id="how-it-works" className="py-28 px-6 relative">
      <div className="absolute inset-0 bg-gradient-to-b from-transparent via-accent/3 to-transparent pointer-events-none" />
      <div className="container mx-auto">
        <motion.div
          ref={ref}
          initial={{ opacity: 0, y: 40 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
          className="max-w-3xl mx-auto text-center mb-20"
        >
          <span className="inline-block text-xs font-semibold uppercase tracking-widest text-accent mb-4 px-3 py-1 rounded-full bg-accent/10 border border-accent/20">
            How It Works
          </span>
          <h2 className="text-4xl md:text-5xl font-bold text-white mb-6 leading-tight">
            Four Steps From{" "}
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-accent to-primary">
              Data to Growth
            </span>
          </h2>
          <p className="text-lg text-muted-foreground leading-relaxed">
            A structured, intelligent workflow that converts raw social data into channel growth — automatically improving with every cycle.
          </p>
        </motion.div>

        <div className="relative">
          {/* Connector line */}
          <div className="hidden lg:block absolute top-[88px] left-[calc(12.5%+32px)] right-[calc(12.5%+32px)] h-px bg-gradient-to-r from-primary/20 via-accent/40 to-primary/20" />

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
            {steps.map((step, i) => (
              <motion.div
                key={step.step}
                initial={{ opacity: 0, y: 40 }}
                animate={isInView ? { opacity: 1, y: 0 } : {}}
                transition={{ duration: 0.7, delay: i * 0.15, ease: [0.16, 1, 0.3, 1] }}
                className="relative flex flex-col items-center text-center group"
              >
                <div className={`relative w-16 h-16 rounded-2xl mb-6 flex items-center justify-center z-10
                  ${step.color === "primary" ? "bg-primary/15 border border-primary/30 group-hover:bg-primary/25 group-hover:shadow-[0_0_25px_hsl(var(--primary)/0.3)]" : "bg-accent/15 border border-accent/30 group-hover:bg-accent/25 group-hover:shadow-[0_0_25px_hsl(var(--accent)/0.3)]"}
                  transition-all duration-300`}>
                  <step.icon className={`w-7 h-7 ${step.color === "primary" ? "text-primary" : "text-accent"}`} />
                  <div className={`absolute -top-2 -right-2 w-6 h-6 rounded-full text-[10px] font-bold flex items-center justify-center
                    ${step.color === "primary" ? "bg-primary text-primary-foreground" : "bg-accent text-accent-foreground"}`}>
                    {i + 1}
                  </div>
                </div>

                <div className="glass-card rounded-2xl p-6 w-full">
                  <h3 className="text-base font-bold text-white mb-3 leading-snug">{step.title}</h3>
                  <p className="text-sm text-muted-foreground leading-relaxed">{step.desc}</p>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

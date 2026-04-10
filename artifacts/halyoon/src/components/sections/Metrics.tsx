import React from "react";
import { motion } from "framer-motion";
import { useInView } from "framer-motion";
import { useRef } from "react";
import { Zap, TrendingUp, Video, Brain, BarChart3 } from "lucide-react";

const metrics = [
  {
    icon: Zap,
    stat: "10x",
    label: "Faster Trend Discovery",
    desc: "Identify viral patterns hours before they hit mainstream awareness.",
    color: "primary",
  },
  {
    icon: TrendingUp,
    stat: "3–5x",
    label: "Channel Growth Rate",
    desc: "Brands using data-driven strategies grow significantly faster than organic-only teams.",
    color: "accent",
  },
  {
    icon: Video,
    stat: "80%",
    label: "AI-Assisted Production",
    desc: "Reduce content production time with AI generation grounded in proven formats.",
    color: "primary",
  },
  {
    icon: Brain,
    stat: "94%",
    label: "Style Match Accuracy",
    desc: "Recommendation engine achieves high accuracy in matching content style to target audience.",
    color: "accent",
  },
  {
    icon: BarChart3,
    stat: "2x",
    label: "Optimization Cycle Speed",
    desc: "Feedback loops cut the time from content publish to data-informed strategy update.",
    color: "primary",
  },
];

export default function Metrics() {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });

  return (
    <section className="py-28 px-6 relative overflow-hidden">
      <div className="absolute inset-0 bg-gradient-to-b from-transparent via-accent/3 to-transparent pointer-events-none" />
      <div className="container mx-auto">
        <motion.div
          ref={ref}
          initial={{ opacity: 0, y: 40 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
          className="max-w-3xl mx-auto text-center mb-20"
        >
          <span className="inline-block text-xs font-semibold uppercase tracking-widest text-primary mb-4 px-3 py-1 rounded-full bg-primary/10 border border-primary/20">
            Outcomes
          </span>
          <h2 className="text-4xl md:text-5xl font-bold text-white mb-6 leading-tight">
            The Numbers Behind{" "}
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-primary to-accent">
              Better Growth
            </span>
          </h2>
          <p className="text-lg text-muted-foreground leading-relaxed">
            Halyoon is designed to produce measurable, compounding improvement across every dimension of social growth.
          </p>
        </motion.div>

        <div className="grid sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-5 gap-5">
          {metrics.map((metric, i) => (
            <motion.div
              key={metric.label}
              initial={{ opacity: 0, y: 40, scale: 0.95 }}
              animate={isInView ? { opacity: 1, y: 0, scale: 1 } : {}}
              transition={{ duration: 0.6, delay: i * 0.1, ease: [0.16, 1, 0.3, 1] }}
              className={`glass-card rounded-2xl p-6 text-center group hover:-translate-y-2 transition-all duration-300
                ${metric.color === "primary" ? "hover:border-primary/25 hover:shadow-[0_0_40px_hsl(var(--primary)/0.15)]" : "hover:border-accent/25 hover:shadow-[0_0_40px_hsl(var(--accent)/0.15)]"}`}
            >
              <div className={`w-10 h-10 rounded-xl mx-auto mb-4 flex items-center justify-center
                ${metric.color === "primary" ? "bg-primary/15 border border-primary/25 group-hover:bg-primary/30" : "bg-accent/15 border border-accent/25 group-hover:bg-accent/30"}
                transition-colors duration-300`}>
                <metric.icon className={`w-5 h-5 ${metric.color === "primary" ? "text-primary" : "text-accent"}`} />
              </div>
              <div className={`text-4xl font-black mb-2 ${metric.color === "primary" ? "text-transparent bg-clip-text bg-gradient-to-br from-white to-primary" : "text-transparent bg-clip-text bg-gradient-to-br from-white to-accent"}`}>
                {metric.stat}
              </div>
              <h3 className="text-sm font-semibold text-white mb-2 leading-snug">{metric.label}</h3>
              <p className="text-xs text-muted-foreground leading-relaxed">{metric.desc}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}

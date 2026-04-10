import React from "react";
import { motion } from "framer-motion";
import { useInView } from "framer-motion";
import { useRef } from "react";
import { AlertTriangle, TrendingDown, Clock, Layers, Shuffle } from "lucide-react";

const problems = [
  { icon: AlertTriangle, title: "Blind to What Goes Viral", desc: "No clear understanding of why certain videos explode in reach while others fade out immediately." },
  { icon: TrendingDown, title: "Trends Missed in Real-Time", desc: "Social trends peak and die in hours. Without real-time cross-platform tracking, brands always arrive late." },
  { icon: Layers, title: "No Winning Style Playbook", desc: "Creators guess at formats, categories, and styles instead of knowing which patterns consistently perform." },
  { icon: Clock, title: "Inconsistent Content Output", desc: "Scaling quality content production manually is expensive, slow, and unsustainable for growing channels." },
  { icon: Shuffle, title: "No Learning From Performance", desc: "Most tools don't feed performance data back into content strategy, leaving brands repeating mistakes." },
];

const containerVariants = {
  hidden: {},
  visible: { transition: { staggerChildren: 0.1 } },
};

const itemVariants = {
  hidden: { opacity: 0, y: 30 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.6, ease: [0.16, 1, 0.3, 1] } },
};

export default function Problem() {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });

  return (
    <section id="use-cases" className="py-28 px-6 relative">
      <div className="absolute inset-0 bg-gradient-to-b from-transparent via-primary/3 to-transparent pointer-events-none" />
      <div className="container mx-auto">
        <motion.div
          ref={ref}
          initial={{ opacity: 0, y: 40 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
          className="max-w-3xl mx-auto text-center mb-20"
        >
          <span className="inline-block text-xs font-semibold uppercase tracking-widest text-primary mb-4 px-3 py-1 rounded-full bg-primary/10 border border-primary/20">
            The Problem
          </span>
          <h2 className="text-4xl md:text-5xl font-bold text-white mb-6 leading-tight">
            Social Growth Is Broken for{" "}
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-primary to-accent">
              Most Brands
            </span>
          </h2>
          <p className="text-lg text-muted-foreground leading-relaxed">
            Creators, brands, and media companies pour resources into social content — yet channel growth remains elusive, unpredictable, and exhausting.
          </p>
        </motion.div>

        <motion.div
          variants={containerVariants}
          initial="hidden"
          animate={isInView ? "visible" : "hidden"}
          className="grid md:grid-cols-2 lg:grid-cols-3 gap-5 mb-20"
        >
          {problems.map((p) => (
            <motion.div
              key={p.title}
              variants={itemVariants}
              className="glass-card rounded-2xl p-6 group hover:border-white/10 transition-all duration-300 hover:bg-white/5"
            >
              <div className="w-10 h-10 rounded-lg bg-destructive/10 border border-destructive/20 flex items-center justify-center mb-4 group-hover:bg-destructive/15 transition-colors">
                <p.icon className="w-5 h-5 text-red-400" />
              </div>
              <h3 className="text-base font-semibold text-white mb-2">{p.title}</h3>
              <p className="text-sm text-muted-foreground leading-relaxed">{p.desc}</p>
            </motion.div>
          ))}
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 40 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8, delay: 0.5, ease: [0.16, 1, 0.3, 1] }}
          className="relative rounded-3xl overflow-hidden border border-primary/20 bg-gradient-to-br from-primary/10 via-card/80 to-accent/10 p-8 md:p-12 text-center backdrop-blur-xl"
        >
          <div className="absolute inset-0 bg-gradient-to-r from-primary/5 via-transparent to-accent/5 pointer-events-none" />
          <h3 className="text-2xl md:text-3xl font-bold text-white mb-4 relative z-10">
            Halyoon solves this with{" "}
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-primary to-accent">
              Data + AI + Optimization
            </span>
          </h3>
          <p className="text-muted-foreground max-w-2xl mx-auto text-lg relative z-10">
            A unified intelligence layer that collects viral data, classifies winning patterns, generates proven content with AI, and continuously improves through performance feedback.
          </p>
        </motion.div>
      </div>
    </section>
  );
}

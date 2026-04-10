import React from "react";
import { motion } from "framer-motion";
import { useInView } from "framer-motion";
import { useRef } from "react";
import { X, Check } from "lucide-react";

const comparisons = [
  { label: "Just Analytics", what: "Shows you numbers", missing: "Doesn't tell you what to do with them" },
  { label: "Social Listening", what: "Monitors mentions", missing: "Can't generate content from insights" },
  { label: "AI Video Tools", what: "Creates videos from prompts", missing: "Has no trend or performance intelligence" },
  { label: "Creator Research Tools", what: "Finds influencers", missing: "Doesn't build a repeatable growth system" },
];

const halyoonDifference = [
  "Collects and structures real viral social data",
  "Classifies channels, styles, and categories intelligently",
  "Recommends what will work based on actual patterns",
  "Generates AI video content grounded in winning formats",
  "Feeds performance back into the system to keep improving",
  "Powers full media products like Tfole Kids end-to-end",
];

export default function WhyHalyoon() {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });

  return (
    <section className="py-28 px-6 relative">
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
            Why Halyoon
          </span>
          <h2 className="text-4xl md:text-5xl font-bold text-white mb-6 leading-tight">
            Not a Tool.{" "}
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-primary to-accent">
              An Operating System for Growth
            </span>
          </h2>
          <p className="text-lg text-muted-foreground leading-relaxed">
            Every other product solves one piece of the puzzle. Halyoon integrates the entire lifecycle — from data to creation to optimization.
          </p>
        </motion.div>

        <div className="grid lg:grid-cols-2 gap-8 items-start">
          <motion.div
            initial={{ opacity: 0, x: -40 }}
            animate={isInView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.8, delay: 0.2, ease: [0.16, 1, 0.3, 1] }}
            className="space-y-4"
          >
            <h3 className="text-xl font-bold text-white mb-6">The competition falls short</h3>
            {comparisons.map((item) => (
              <div key={item.label} className="glass-card rounded-xl p-5 border-l-2 border-l-destructive/40">
                <div className="flex items-start gap-3 mb-2">
                  <X className="w-4 h-4 text-red-400 mt-0.5 flex-shrink-0" />
                  <div>
                    <span className="text-sm font-semibold text-white">{item.label}</span>
                    <span className="text-xs text-muted-foreground ml-2">— {item.what}</span>
                  </div>
                </div>
                <p className="text-xs text-muted-foreground pl-7">{item.missing}</p>
              </div>
            ))}
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 40 }}
            animate={isInView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.8, delay: 0.3, ease: [0.16, 1, 0.3, 1] }}
            className="glass-card rounded-2xl p-8 border border-primary/20 relative overflow-hidden"
          >
            <div className="absolute inset-0 bg-gradient-to-br from-primary/8 via-transparent to-accent/5 pointer-events-none rounded-2xl" />
            <div className="relative z-10">
              <div className="flex items-center gap-3 mb-8">
                <div className="w-10 h-10 rounded-xl bg-primary/20 border border-primary/30 flex items-center justify-center">
                  <span className="text-sm font-black text-primary">H</span>
                </div>
                <div>
                  <h3 className="text-lg font-bold text-white">Halyoon is different</h3>
                  <p className="text-xs text-muted-foreground">Integrated social growth infrastructure</p>
                </div>
              </div>
              <div className="space-y-4">
                {halyoonDifference.map((item, i) => (
                  <motion.div
                    key={item}
                    initial={{ opacity: 0, x: 20 }}
                    animate={isInView ? { opacity: 1, x: 0 } : {}}
                    transition={{ duration: 0.5, delay: 0.4 + i * 0.08, ease: [0.16, 1, 0.3, 1] }}
                    className="flex items-start gap-3"
                  >
                    <div className="w-5 h-5 rounded-full bg-primary/20 border border-primary/30 flex items-center justify-center flex-shrink-0 mt-0.5">
                      <Check className="w-3 h-3 text-primary" />
                    </div>
                    <p className="text-sm text-white leading-relaxed">{item}</p>
                  </motion.div>
                ))}
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}

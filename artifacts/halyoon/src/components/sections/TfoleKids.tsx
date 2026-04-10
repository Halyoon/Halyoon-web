import React from "react";
import { motion } from "framer-motion";
import { useInView } from "framer-motion";
import { useRef } from "react";
import { Shield, BookOpen, Globe, Layers, Brain, ArrowRight } from "lucide-react";
import { Button } from "@/components/ui/button";

const features = [
  { icon: Shield, title: "Child-Safe Feed", desc: "Zero harmful content. Every video moderated and verified before delivery." },
  { icon: BookOpen, title: "Educational & Entertaining", desc: "Smart injection of educational content between engaging, fun video segments." },
  { icon: Globe, title: "Arabic-First, MENA-Focused", desc: "Built for Arabic-speaking children with culturally relevant, region-first content." },
  { icon: Layers, title: "Controlled Content Generation", desc: "All AI-generated videos reviewed, categorized, and moderated for child safety standards." },
  { icon: Brain, title: "Halyoon-Powered Intelligence", desc: "Recommendations, trends, and generation all run on Halyoon's core engine." },
];

export default function TfoleKids() {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });

  return (
    <section className="py-28 px-6 relative overflow-hidden">
      <div className="absolute inset-0 bg-gradient-to-br from-primary/8 via-transparent to-accent/5 pointer-events-none" />
      <div className="absolute top-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-primary/30 to-transparent" />
      <div className="absolute bottom-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-accent/30 to-transparent" />

      <div className="container mx-auto">
        <motion.div
          ref={ref}
          initial={{ opacity: 0, y: 40 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
          className="max-w-4xl mx-auto"
        >
          <div className="text-center mb-16">
            <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-primary/10 border border-primary/25 mb-6">
              <div className="w-2 h-2 rounded-full bg-primary animate-pulse" />
              <span className="text-xs font-semibold uppercase tracking-widest text-primary">First Use Case Powered by Halyoon</span>
            </div>
            <h2 className="text-4xl md:text-5xl font-bold text-white mb-5 leading-tight">
              Tfole Kids
            </h2>
            <p className="text-xl text-muted-foreground leading-relaxed max-w-2xl mx-auto">
              The first application built entirely on Halyoon's intelligence engine — a child-safe short-video feed delivering safe, educational, and engaging content for children.
            </p>
          </div>

          <div className="grid lg:grid-cols-5 gap-6 items-start">
            <div className="lg:col-span-2">
              <div className="glass-card rounded-2xl p-6 border border-primary/20 relative overflow-hidden">
                <div className="absolute inset-0 bg-gradient-to-br from-primary/10 via-transparent to-accent/5 pointer-events-none rounded-2xl" />
                <div className="relative z-10">
                  <div className="w-14 h-14 rounded-2xl bg-primary/20 border border-primary/30 flex items-center justify-center mb-5">
                    <span className="text-2xl font-black text-primary tracking-tight">TK</span>
                  </div>
                  <h3 className="text-2xl font-bold text-white mb-3">Tfole Kids</h3>
                  <p className="text-sm text-muted-foreground leading-relaxed mb-6">
                    A thoughtfully designed short-video platform for children that eliminates the chaotic, unsafe, and addictive patterns of mainstream social media — replacing them with curated, enriching content experiences powered by Halyoon.
                  </p>
                  <div className="p-3 rounded-lg bg-white/5 border border-white/10 text-xs text-muted-foreground italic mb-5">
                    "Tfole Kids is built on top of Halyoon — not the other way around. Halyoon is the engine that powers it."
                  </div>
                  <Button className="w-full bg-primary/20 hover:bg-primary/30 text-primary border border-primary/30 group">
                    Learn About Tfole Kids
                    <ArrowRight className="ml-2 w-4 h-4 group-hover:translate-x-1 transition-transform" />
                  </Button>
                </div>
              </div>
            </div>

            <div className="lg:col-span-3 grid gap-4">
              {features.map((feature, i) => (
                <motion.div
                  key={feature.title}
                  initial={{ opacity: 0, x: 30 }}
                  animate={isInView ? { opacity: 1, x: 0 } : {}}
                  transition={{ duration: 0.6, delay: 0.2 + i * 0.1, ease: [0.16, 1, 0.3, 1] }}
                  className="glass-card rounded-xl p-5 flex items-start gap-4 group hover:bg-white/5 transition-all duration-300"
                >
                  <div className="w-10 h-10 rounded-lg bg-primary/10 border border-primary/20 flex items-center justify-center flex-shrink-0 group-hover:bg-primary/20 transition-colors">
                    <feature.icon className="w-5 h-5 text-primary" />
                  </div>
                  <div>
                    <h4 className="text-sm font-semibold text-white mb-1">{feature.title}</h4>
                    <p className="text-sm text-muted-foreground leading-relaxed">{feature.desc}</p>
                  </div>
                </motion.div>
              ))}
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}

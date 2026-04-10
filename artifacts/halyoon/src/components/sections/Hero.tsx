import React from "react";
import { motion } from "framer-motion";
import { Button } from "@/components/ui/button";
import { ArrowRight, TrendingUp, BarChart3, Users, Zap, Activity } from "lucide-react";

export default function Hero() {
  return (
    <section className="pt-32 pb-20 md:pt-48 md:pb-32 px-6 overflow-hidden relative">
      <div className="container mx-auto">
        <div className="grid lg:grid-cols-2 gap-12 lg:gap-8 items-center">
          <motion.div 
            initial={{ opacity: 0, x: -50 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="max-w-2xl"
          >
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-white/5 border border-white/10 mb-8 backdrop-blur-sm">
              <span className="flex h-2 w-2 rounded-full bg-primary animate-pulse"></span>
              <span className="text-xs font-medium text-muted-foreground uppercase tracking-wider">Tfole Kids powered by Halyoon</span>
            </div>
            
            <h1 className="text-5xl md:text-7xl font-bold text-white leading-[1.1] mb-6 tracking-tight">
              Turn Social <span className="text-transparent bg-clip-text bg-gradient-to-r from-primary to-accent">Trends</span> <br/>
              Into Channel Growth
            </h1>
            
            <p className="text-lg md:text-xl text-muted-foreground mb-10 leading-relaxed max-w-xl">
              Halyoon is a data-driven social growth engine. We analyze viral patterns across TikTok, Shorts, and Reels to help brands, creators, and media businesses generate proven content at scale.
            </p>
            
            <div className="flex flex-wrap items-center gap-4">
              <Button size="lg" className="bg-primary hover:bg-primary/90 text-primary-foreground h-12 px-8 shadow-[0_0_20px_rgba(var(--primary)/0.4)] transition-all hover:shadow-[0_0_30px_rgba(var(--primary)/0.6)]">
                Request Demo
                <ArrowRight className="ml-2 w-4 h-4" />
              </Button>
              <Button size="lg" variant="outline" className="h-12 px-8 border-white/10 bg-white/5 hover:bg-white/10 hover:text-white backdrop-blur-sm">
                Explore Platform
              </Button>
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 1, delay: 0.4, type: "spring", stiffness: 100 }}
            className="relative lg:h-[600px] flex items-center justify-center"
          >
            <div className="absolute inset-0 bg-gradient-to-tr from-primary/10 via-accent/5 to-transparent rounded-3xl blur-2xl"></div>
            
            {/* Dashboard Mockup */}
            <div className="relative w-full max-w-lg mx-auto glass-card rounded-2xl overflow-hidden flex flex-col shadow-[0_0_50px_rgba(0,0,0,0.5)] border-t border-l border-white/10">
              {/* Header */}
              <div className="h-12 border-b border-white/5 bg-black/40 flex items-center px-4 gap-2">
                <div className="flex gap-1.5">
                  <div className="w-3 h-3 rounded-full bg-white/20"></div>
                  <div className="w-3 h-3 rounded-full bg-white/20"></div>
                  <div className="w-3 h-3 rounded-full bg-white/20"></div>
                </div>
                <div className="ml-4 text-xs text-muted-foreground font-mono bg-white/5 px-2 py-1 rounded flex-1 text-center truncate">
                  app.halyoon.com/intelligence
                </div>
              </div>
              
              {/* Body */}
              <div className="p-5 flex-1 bg-black/20 flex flex-col gap-4">
                <div className="flex items-center justify-between mb-2">
                  <h3 className="text-sm font-medium text-white flex items-center gap-2">
                    <TrendingUp className="w-4 h-4 text-primary" /> Active Trend Signals
                  </h3>
                  <span className="text-xs text-accent bg-accent/10 px-2 py-0.5 rounded">Live</span>
                </div>
                
                <div className="grid grid-cols-2 gap-3">
                  <div className="bg-white/5 border border-white/5 rounded-lg p-3">
                    <div className="text-xs text-muted-foreground mb-1">Velocity</div>
                    <div className="text-lg font-mono text-white flex items-baseline gap-2">
                      +482% <span className="text-[10px] text-primary">↑ 12h</span>
                    </div>
                  </div>
                  <div className="bg-white/5 border border-white/5 rounded-lg p-3">
                    <div className="text-xs text-muted-foreground mb-1">Saturation</div>
                    <div className="text-lg font-mono text-white">Low</div>
                  </div>
                </div>
                
                <div className="bg-white/5 border border-white/5 rounded-lg p-4 mt-2">
                  <div className="flex justify-between items-end mb-4">
                    <div className="text-xs text-muted-foreground">Pattern Recognition</div>
                    <Activity className="w-4 h-4 text-accent" />
                  </div>
                  <div className="h-16 flex items-end gap-1">
                    {[40, 25, 60, 30, 80, 45, 90, 65, 100].map((h, i) => (
                      <motion.div 
                        key={i}
                        initial={{ height: "0%" }}
                        animate={{ height: `${h}%` }}
                        transition={{ duration: 1.5, delay: 0.5 + (i * 0.1), repeat: Infinity, repeatType: "reverse" }}
                        className="flex-1 bg-gradient-to-t from-primary/50 to-accent rounded-t-sm"
                      />
                    ))}
                  </div>
                </div>

                <div className="mt-2 flex items-center gap-3 bg-primary/10 border border-primary/20 rounded-lg p-3">
                  <div className="w-8 h-8 rounded bg-primary/20 flex items-center justify-center">
                    <Zap className="w-4 h-4 text-primary" />
                  </div>
                  <div className="flex-1">
                    <div className="text-xs font-medium text-white">AI Generation Ready</div>
                    <div className="text-[10px] text-muted-foreground">Pattern matched. 3 variations available.</div>
                  </div>
                  <Button size="sm" className="h-7 text-[10px] bg-primary text-white">Generate</Button>
                </div>
              </div>
            </div>
            
            {/* Floating Elements */}
            <motion.div 
              animate={{ y: [0, -10, 0] }}
              transition={{ duration: 4, repeat: Infinity, ease: "easeInOut" }}
              className="absolute -right-6 top-20 glass-card p-3 rounded-lg flex items-center gap-3 border border-white/10"
            >
              <div className="w-8 h-8 bg-accent/20 rounded-full flex items-center justify-center">
                <BarChart3 className="w-4 h-4 text-accent" />
              </div>
              <div>
                <div className="text-xs font-medium text-white">Engagement</div>
                <div className="text-xs text-accent font-mono">+12.4M</div>
              </div>
            </motion.div>
            
            <motion.div 
              animate={{ y: [0, 10, 0] }}
              transition={{ duration: 5, repeat: Infinity, ease: "easeInOut", delay: 1 }}
              className="absolute -left-8 bottom-32 glass-card p-3 rounded-lg flex items-center gap-3 border border-white/10"
            >
              <div className="w-8 h-8 bg-primary/20 rounded-full flex items-center justify-center">
                <Users className="w-4 h-4 text-primary" />
              </div>
              <div>
                <div className="text-xs font-medium text-white">Audience Match</div>
                <div className="text-xs text-primary font-mono">94.2%</div>
              </div>
            </motion.div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}

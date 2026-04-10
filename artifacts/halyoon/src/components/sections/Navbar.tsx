import React from "react";
import { Link } from "wouter";
import { motion } from "framer-motion";
import { Button } from "@/components/ui/button";
import { Activity } from "lucide-react";

export default function Navbar() {
  return (
    <motion.header 
      initial={{ y: -100, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
      className="fixed top-0 left-0 right-0 z-50 border-b border-white/5 bg-background/50 backdrop-blur-md"
    >
      <div className="container mx-auto px-6 h-20 flex items-center justify-between">
        <div className="flex items-center gap-2">
          <div className="w-8 h-8 rounded bg-primary/20 flex items-center justify-center text-primary border border-primary/30">
            <Activity className="w-4 h-4" />
          </div>
          <div>
            <span className="font-bold text-xl tracking-wider text-white block leading-none">HALYOON</span>
            <span className="text-[10px] text-muted-foreground uppercase tracking-widest block font-medium">Growth Engine</span>
          </div>
        </div>

        <nav className="hidden md:flex items-center gap-8">
          {["Platform", "Use Cases", "Features", "How It Works", "Contact"].map((item) => (
            <a key={item} href={`#${item.toLowerCase().replace(/\s+/g, '-')}`} className="text-sm font-medium text-muted-foreground hover:text-white transition-colors duration-200">
              {item}
            </a>
          ))}
        </nav>

        <div className="flex items-center gap-4">
          <Button variant="outline" className="hidden sm:inline-flex border-white/10 bg-transparent hover:bg-white/5 hover:text-white">
            Log In
          </Button>
          <Button className="bg-primary hover:bg-primary/90 text-primary-foreground shadow-[0_0_15px_rgba(var(--primary)/0.3)]">
            Request Demo
          </Button>
        </div>
      </div>
    </motion.header>
  );
}

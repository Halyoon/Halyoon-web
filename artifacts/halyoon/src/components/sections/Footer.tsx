import React from "react";
import { motion } from "framer-motion";
import { Activity, Twitter, Linkedin, Github, ArrowRight } from "lucide-react";

const navLinks = [
  { group: "Platform", links: ["Features", "How It Works", "Data Layer", "AI Generation", "Feedback Loop"] },
  { group: "Use Cases", links: ["Tfole Kids", "Brand Growth", "Creator Channels", "Agency Solutions", "Media Companies"] },
  { group: "Company", links: ["About", "Blog", "Careers", "Press", "Contact"] },
];

export default function Footer() {
  return (
    <footer className="pt-20 pb-10 px-6 border-t border-white/5">
      <div className="container mx-auto">
        <div className="grid md:grid-cols-4 gap-12 mb-16">
          <div className="md:col-span-1">
            <div className="flex items-center gap-2 mb-5">
              <div className="w-8 h-8 rounded bg-primary/20 flex items-center justify-center text-primary border border-primary/30">
                <Activity className="w-4 h-4" />
              </div>
              <div>
                <span className="font-bold text-xl tracking-wider text-white block leading-none">HALYOON</span>
                <span className="text-[10px] text-muted-foreground uppercase tracking-widest block font-medium">Growth Engine</span>
              </div>
            </div>
            <p className="text-sm text-muted-foreground leading-relaxed mb-6">
              The data-driven social growth engine that turns viral trends into channel growth — for creators, brands, and media businesses.
            </p>
            <div className="flex items-center gap-3">
              {[Twitter, Linkedin, Github].map((Icon, i) => (
                <a
                  key={i}
                  href="#"
                  className="w-9 h-9 rounded-lg bg-white/5 border border-white/10 flex items-center justify-center text-muted-foreground hover:text-white hover:bg-white/10 hover:border-white/20 transition-all duration-200"
                >
                  <Icon className="w-4 h-4" />
                </a>
              ))}
            </div>
          </div>

          {navLinks.map((group) => (
            <div key={group.group}>
              <h4 className="text-sm font-semibold text-white mb-5 uppercase tracking-wider">{group.group}</h4>
              <ul className="space-y-3">
                {group.links.map((link) => (
                  <li key={link}>
                    <a href="#" className="text-sm text-muted-foreground hover:text-white transition-colors duration-200">
                      {link}
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        <div className="glass-card rounded-2xl p-6 mb-10 border border-primary/15 bg-primary/5">
          <div className="flex flex-col md:flex-row items-start md:items-center justify-between gap-4">
            <div>
              <h4 className="text-sm font-semibold text-white mb-1">Stay in the loop</h4>
              <p className="text-xs text-muted-foreground">Get early access updates, product news, and growth intelligence insights.</p>
            </div>
            <div className="flex gap-2 w-full md:w-auto">
              <input
                type="email"
                placeholder="your@email.com"
                className="flex-1 md:w-64 px-4 py-2 rounded-lg bg-white/5 border border-white/10 text-sm text-white placeholder:text-muted-foreground focus:outline-none focus:border-primary/50 transition-colors"
              />
              <button className="px-4 py-2 rounded-lg bg-primary hover:bg-primary/90 text-primary-foreground text-sm font-medium flex items-center gap-2 transition-colors">
                Subscribe <ArrowRight className="w-3.5 h-3.5" />
              </button>
            </div>
          </div>
        </div>

        <div className="flex flex-col md:flex-row items-center justify-between gap-4 pt-8 border-t border-white/5">
          <p className="text-xs text-muted-foreground">
            2024 Halyoon. All rights reserved. Powered by data, AI, and relentless optimization.
          </p>
          <div className="flex items-center gap-6">
            {["Privacy Policy", "Terms of Service", "Cookie Policy"].map((link) => (
              <a key={link} href="#" className="text-xs text-muted-foreground hover:text-white transition-colors">
                {link}
              </a>
            ))}
          </div>
        </div>
      </div>
    </footer>
  );
}

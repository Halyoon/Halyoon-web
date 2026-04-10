import React from "react";
import { motion } from "framer-motion";
import { useInView } from "framer-motion";
import { useRef } from "react";
import { User, Building2, Megaphone, Tv, Film, Layers, TrendingUp } from "lucide-react";

const audiences = [
  {
    icon: User,
    title: "Creators",
    desc: "Individual content creators who want to understand what goes viral and build a consistent, growing channel strategy.",
    color: "primary",
  },
  {
    icon: Building2,
    title: "Brands",
    desc: "Consumer and B2B brands building an authentic social presence across platforms with proven, data-backed content.",
    color: "accent",
  },
  {
    icon: Megaphone,
    title: "Agencies",
    desc: "Growth and content agencies managing multiple client channels who need scalable intelligence and production pipelines.",
    color: "primary",
  },
  {
    icon: Tv,
    title: "Media Companies",
    desc: "Digital media publishers and OTT platforms seeking to expand their short-form content reach and engagement.",
    color: "accent",
  },
  {
    icon: Film,
    title: "Studios",
    desc: "Production studios and content houses building IP-driven channels and scaling output through AI-assisted creation.",
    color: "primary",
  },
  {
    icon: Layers,
    title: "Vertical Products",
    desc: "Teams building niche media products — like Tfole Kids — powered by Halyoon's data, recommendation, and generation stack.",
    color: "accent",
  },
  {
    icon: TrendingUp,
    title: "Content Growth Teams",
    desc: "In-house growth teams inside companies looking for a systematic, AI-powered approach to social channel growth.",
    color: "primary",
  },
];

export default function WhoItsFor() {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });

  return (
    <section className="py-28 px-6">
      <div className="container mx-auto">
        <motion.div
          ref={ref}
          initial={{ opacity: 0, y: 40 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
          className="max-w-3xl mx-auto text-center mb-20"
        >
          <span className="inline-block text-xs font-semibold uppercase tracking-widest text-accent mb-4 px-3 py-1 rounded-full bg-accent/10 border border-accent/20">
            Who It's For
          </span>
          <h2 className="text-4xl md:text-5xl font-bold text-white mb-6 leading-tight">
            Built for Everyone Who Wants to{" "}
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-accent to-primary">
              Win on Social
            </span>
          </h2>
          <p className="text-lg text-muted-foreground leading-relaxed">
            From individual creators to enterprise media companies — Halyoon scales to meet any team where they are.
          </p>
        </motion.div>

        <div className="grid sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-5">
          {audiences.map((audience, i) => (
            <motion.div
              key={audience.title}
              initial={{ opacity: 0, y: 30 }}
              animate={isInView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.6, delay: i * 0.08, ease: [0.16, 1, 0.3, 1] }}
              className={`glass-card rounded-2xl p-6 group hover:-translate-y-1 transition-all duration-300
                ${audience.color === "primary" ? "hover:border-primary/20 hover:shadow-[0_0_20px_hsl(var(--primary)/0.1)]" : "hover:border-accent/20 hover:shadow-[0_0_20px_hsl(var(--accent)/0.1)]"}`}
            >
              <div className={`w-11 h-11 rounded-xl mb-4 flex items-center justify-center
                ${audience.color === "primary" ? "bg-primary/15 border border-primary/25 group-hover:bg-primary/25" : "bg-accent/15 border border-accent/25 group-hover:bg-accent/25"}
                transition-colors duration-300`}>
                <audience.icon className={`w-5 h-5 ${audience.color === "primary" ? "text-primary" : "text-accent"}`} />
              </div>
              <h3 className="text-base font-bold text-white mb-2">{audience.title}</h3>
              <p className="text-sm text-muted-foreground leading-relaxed">{audience.desc}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}

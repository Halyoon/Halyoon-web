import React, { useState, useEffect } from "react";
import { motion } from "framer-motion";

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 20);
    window.addEventListener("scroll", onScroll);
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <motion.header
      initial={{ y: -80, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ duration: 0.7, ease: [0.16, 1, 0.3, 1] }}
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        scrolled
          ? "bg-white/95 backdrop-blur-md shadow-[0_2px_20px_rgba(10,0,126,0.08)] border-b border-[#0A007E]/8"
          : "bg-white/80 backdrop-blur-sm"
      }`}
    >
      <div className="container mx-auto px-6 h-18 flex items-center justify-between" style={{ height: "72px" }}>
        <a href="#" className="flex items-center gap-3 group">
          <div className="relative w-9 h-9 flex-shrink-0">
            <svg viewBox="200 100 660 900" className="w-full h-full" xmlns="http://www.w3.org/2000/svg">
              <g transform="matrix(2.53 0 0 2.53 373.24 427.63)">
                <path style={{ fill: "rgb(0,188,158)" }} transform="translate(-203.41, -152.01)" d="M 185.930283 301.91156 C 185.953445 264.763458 186.098022 227.614365 185.802124 190.468781 C 185.774124 186.956131 183.590805 183.008667 181.369675 180.0401 C 168.631622 163.015594 160.229172 144.063568 157.153183 123.1446 C 153.414627 97.71978 157.016708 72.940804 169.211594 50.24876 C 176.032486 37.556557 185.16925 26.100054 193.384521 14.170777 C 196.342819 9.875054 199.658005 5.82513 202.905167 1.331518 C 203.444443 1 203.888901 1 204.761505 1.331516 C 205.736038 2.279696 206.320618 2.866869 206.82283 3.517621 C 211.55098 9.644397 216.265045 15.782025 220.991135 22.288883 C 221.546417 23.825815 221.95903 25.079803 222.66304 26.140381 C 227.068542 32.777332 231.997849 39.111938 235.904327 46.026527 C 248.990067 69.188599 253.250473 94.092163 250.075256 120.473328 C 247.601318 141.027817 240.345901 159.529419 228.356903 176.380096 C 225.793579 179.98288 223.259567 184.642883 223.217209 188.841125 C 222.834137 226.817917 223.008499 264.800354 222.552094 302.840759 C 211.590866 302.915466 201.096725 302.973297 190.603516 302.899261 C 189.043533 302.888245 187.487915 302.256287 185.930283 301.91156 z" />
              </g>
              <g transform="matrix(2.53 0 0 2.53 480.3 427.38)">
                <path style={{ fill: "rgb(65,233,205)" }} transform="translate(-254.08, -151.9)" d="M 255.922653 24.863079 C 260.315948 31.446915 264.795593 37.975071 269.084869 44.626003 C 278.483307 59.199215 283.946503 75.07196 286.153564 92.361443 C 288.981964 114.518906 284.908112 135.357208 275.194611 155.020844 C 270.681274 164.157455 263.986847 172.200928 258.552277 180.909134 C 257.169922 183.124146 256.117065 185.982407 256.106323 188.550079 C 255.948425 226.321548 255.992554 264.093872 255.517456 302.378967 C 244.370682 302.855042 233.695084 302.818085 223.019501 302.781128 C 223.008499 264.800354 222.834137 226.817917 223.217209 188.841125 C 223.259567 184.642883 225.793579 179.98288 228.356903 176.380096 C 240.345901 159.529419 247.601318 141.027817 250.075256 120.473328 C 253.250473 94.092163 248.990067 69.188599 235.904327 46.026527 C 231.997849 39.111938 227.068542 32.777332 222.66304 26.140381 C 221.95903 25.079803 221.546417 23.825815 221.119568 21.97839 C 226.160034 14.53036 231.080017 7.765182 236 1.000002 C 236.444443 1 236.888901 1 237.770508 1.324247 C 244.112656 9.38669 250.017654 17.124886 255.922653 24.863079 z" />
              </g>
              <g transform="matrix(2.53 0 0 2.53 480.3 900.18)">
                <path style={{ fill: "rgb(42,79,136)" }} transform="translate(-246.56, -339.05)" d="M 366.069305 329.891602 C 305.487427 329.928741 264.905548 329.968719 214.323669 330.00058 C 204.839493 330.006561 195.35527 329.980072 184.940689 329.975525 C 184.949036 327.255493 184.966843 324.620087 184.958008 321.547058 C 195.35527 329.980072 204.839493 330.006561 214.323669 330.00058 z" />
              </g>
            </svg>
          </div>
          <div>
            <span className="font-bold text-xl tracking-widest leading-none block" style={{ color: "#0A007E", letterSpacing: "0.12em" }}>HALYOON</span>
            <span className="text-[9px] uppercase tracking-[0.2em] font-medium leading-none block" style={{ color: "#00BC9E" }}>Growth Engine</span>
          </div>
        </a>

        <nav className="hidden md:flex items-center gap-8">
          {["Platform", "Use Cases", "Features", "How It Works", "Contact"].map((item) => (
            <a
              key={item}
              href={`#${item.toLowerCase().replace(/\s+/g, "-")}`}
              className="text-sm font-medium transition-colors duration-200"
              style={{ color: "#5755D9" }}
              onMouseEnter={(e) => (e.currentTarget.style.color = "#0A007E")}
              onMouseLeave={(e) => (e.currentTarget.style.color = "#5755D9")}
            >
              {item}
            </a>
          ))}
        </nav>

        <div className="flex items-center gap-3">
          <a
            href="#contact"
            className="hidden sm:inline-flex items-center px-4 py-2 text-sm font-semibold border transition-all duration-200"
            style={{ color: "#00BC9E", borderColor: "#00BC9E", borderRadius: "50px" }}
            onMouseEnter={(e) => { (e.currentTarget as HTMLElement).style.background = "#00BC9E"; (e.currentTarget as HTMLElement).style.color = "#fff"; }}
            onMouseLeave={(e) => { (e.currentTarget as HTMLElement).style.background = "transparent"; (e.currentTarget as HTMLElement).style.color = "#00BC9E"; }}
          >
            Contact
          </a>
          <a
            href="#contact"
            className="inline-flex items-center px-5 py-2 text-sm font-semibold text-white transition-all duration-200 hover:opacity-90"
            style={{ background: "#0A007E", borderRadius: "2px" }}
          >
            Request Demo
          </a>
        </div>
      </div>
    </motion.header>
  );
}

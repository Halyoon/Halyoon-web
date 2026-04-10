import React from "react";
import { ArrowRight, Twitter, Linkedin, Github } from "lucide-react";

const navLinks = [
  { group: "Platform", links: ["Features", "How It Works", "Data Layer", "AI Generation", "Feedback Loop"] },
  { group: "Use Cases", links: ["Tfole Kids", "Brand Growth", "Creator Channels", "Agency Solutions", "Media Companies"] },
  { group: "Company", links: ["About", "Blog", "Careers", "Press", "Contact"] },
];

export default function Footer() {
  return (
    <footer className="pt-16 pb-8 px-6 border-t border-gray-200 bg-white">
      <div className="container mx-auto">
        <div className="grid md:grid-cols-4 gap-12 mb-14">
          <div className="md:col-span-1">
            <div className="flex items-center gap-3 mb-5">
              <div className="relative w-9 h-9 flex-shrink-0">
                <svg viewBox="200 100 660 900" className="w-full h-full" xmlns="http://www.w3.org/2000/svg">
                  <g transform="matrix(2.53 0 0 2.53 373.24 427.63)">
                    <path style={{ fill: "rgb(0,188,158)" }} transform="translate(-203.41, -152.01)" d="M 185.930283 301.91156 C 185.953445 264.763458 186.098022 227.614365 185.802124 190.468781 C 185.774124 186.956131 183.590805 183.008667 181.369675 180.0401 C 168.631622 163.015594 160.229172 144.063568 157.153183 123.1446 C 153.414627 97.71978 157.016708 72.940804 169.211594 50.24876 C 176.032486 37.556557 185.16925 26.100054 193.384521 14.170777 C 196.342819 9.875054 199.658005 5.82513 202.905167 1.331518 C 203.444443 1 203.888901 1 204.761505 1.331516 C 205.736038 2.279696 206.320618 2.866869 206.82283 3.517621 C 211.55098 9.644397 216.265045 15.782025 220.991135 22.288883 C 221.546417 23.825815 221.95903 25.079803 222.66304 26.140381 C 227.068542 32.777332 231.997849 39.111938 235.904327 46.026527 C 248.990067 69.188599 253.250473 94.092163 250.075256 120.473328 C 247.601318 141.027817 240.345901 159.529419 228.356903 176.380096 C 225.793579 179.98288 223.259567 184.642883 223.217209 188.841125 C 222.834137 226.817917 223.008499 264.800354 222.552094 302.840759 C 211.590866 302.915466 201.096725 302.973297 190.603516 302.899261 C 189.043533 302.888245 187.487915 302.256287 185.930283 301.91156 z" />
                  </g>
                  <g transform="matrix(2.53 0 0 2.53 480.3 427.38)">
                    <path style={{ fill: "rgb(65,233,205)" }} transform="translate(-254.08, -151.9)" d="M 255.922653 24.863079 C 260.315948 31.446915 264.795593 37.975071 269.084869 44.626003 C 278.483307 59.199215 283.946503 75.07196 286.153564 92.361443 C 288.981964 114.518906 284.908112 135.357208 275.194611 155.020844 C 270.681274 164.157455 263.986847 172.200928 258.552277 180.909134 C 257.169922 183.124146 256.117065 185.982407 256.106323 188.550079 C 255.948425 226.321548 255.992554 264.093872 255.517456 302.378967 C 244.370682 302.855042 233.695084 302.818085 223.019501 302.781128 C 223.008499 264.800354 222.834137 226.817917 223.217209 188.841125 C 223.259567 184.642883 225.793579 179.98288 228.356903 176.380096 C 240.345901 159.529419 247.601318 141.027817 250.075256 120.473328 C 253.250473 94.092163 248.990067 69.188599 235.904327 46.026527 C 231.997849 39.111938 227.068542 32.777332 222.66304 26.140381 C 221.95903 25.079803 221.546417 23.825815 221.119568 21.97839 C 226.160034 14.53036 231.080017 7.765182 236 1.000002 C 236.444443 1 236.888901 1 237.770508 1.324247 C 244.112656 9.38669 250.017654 17.124886 255.922653 24.863079 z" />
                  </g>
                </svg>
              </div>
              <div>
                <span className="font-bold text-lg tracking-widest leading-none block" style={{ color: "#0A007E", letterSpacing: "0.12em" }}>HALYOON</span>
                <span className="text-[9px] uppercase tracking-[0.2em] font-medium leading-none block" style={{ color: "#00BC9E" }}>Growth Engine</span>
              </div>
            </div>
            <p className="text-sm text-gray-500 leading-relaxed mb-6">
              The data-driven social growth engine that turns viral trends into channel growth — for creators, brands, and media businesses.
            </p>
            <div className="flex items-center gap-2">
              {[Twitter, Linkedin, Github].map((Icon, i) => (
                <a
                  key={i}
                  href="#"
                  className="w-8 h-8 border border-gray-200 flex items-center justify-center text-gray-400 hover:text-[#0A007E] hover:border-[#0A007E]/30 transition-all duration-200"
                  style={{ borderRadius: "2px" }}
                >
                  <Icon className="w-3.5 h-3.5" />
                </a>
              ))}
            </div>
          </div>

          {navLinks.map((group) => (
            <div key={group.group}>
              <h4 className="text-xs font-bold uppercase tracking-wider mb-5" style={{ color: "#0A007E" }}>{group.group}</h4>
              <ul className="space-y-3">
                {group.links.map((link) => (
                  <li key={link}>
                    <a href="#" className="text-sm text-gray-500 hover:text-[#0A007E] transition-colors duration-200 hover:underline underline-offset-2">
                      {link}
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        <div className="border border-gray-200 p-5 mb-10 flex flex-col md:flex-row items-start md:items-center justify-between gap-4" style={{ background: "rgba(10,0,126,0.02)", borderRadius: "2px" }}>
          <div>
            <h4 className="text-sm font-bold mb-1" style={{ color: "#0A007E" }}>Stay in the loop</h4>
            <p className="text-xs text-gray-500">Get early access updates, product news, and growth intelligence insights.</p>
          </div>
          <div className="flex gap-2 w-full md:w-auto">
            <input
              type="email"
              placeholder="your@email.com"
              className="flex-1 md:w-56 px-4 py-2 border border-gray-200 text-sm text-gray-700 placeholder:text-gray-400 focus:outline-none focus:border-[#0A007E]/40 transition-colors"
              style={{ borderRadius: "2px" }}
            />
            <button
              className="px-4 py-2 text-sm font-semibold text-white flex items-center gap-2 hover:opacity-90 transition-opacity"
              style={{ background: "#0A007E", borderRadius: "2px" }}
            >
              Subscribe <ArrowRight className="w-3.5 h-3.5" />
            </button>
          </div>
        </div>

        <div className="flex flex-col md:flex-row items-center justify-between gap-4 pt-6 border-t border-gray-100">
          <p className="text-xs text-gray-400">
            2024 Halyoon. All rights reserved.
          </p>
          <div className="flex items-center gap-5">
            {["Privacy Policy", "Terms of Service", "Cookie Policy"].map((link) => (
              <a key={link} href="#" className="text-xs text-gray-400 hover:text-[#0A007E] transition-colors">
                {link}
              </a>
            ))}
          </div>
        </div>
      </div>
    </footer>
  );
}

import React, { useState, useEffect } from "react";
import { motion } from "framer-motion";
import { useLocation } from "wouter";
import { LogOut, LayoutDashboard, ChevronDown } from "lucide-react";
import { useAuth } from "@/contexts/AuthContext";
import AuthModal from "@/components/auth/AuthModal";
import logoSvg from "@assets/logo.svg";

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [authOpen, setAuthOpen] = useState(false);
  const [authMode, setAuthMode] = useState<"login" | "signup">("login");
  const [dropdownOpen, setDropdownOpen] = useState(false);
  const { user, signOut, isAuthenticated } = useAuth();
  const [, setLocation] = useLocation();

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 20);
    window.addEventListener("scroll", onScroll);
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const openLogin = () => { setAuthMode("login"); setAuthOpen(true); };
  const openSignup = () => { setAuthMode("signup"); setAuthOpen(true); };

  const displayName = user?.user_metadata?.full_name || user?.email?.split("@")[0] || "User";
  const initials = displayName.split(" ").map((w: string) => w[0]).join("").toUpperCase().slice(0, 2);

  return (
    <>
      <motion.header
        initial={{ y: -80, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ duration: 0.7, ease: [0.16, 1, 0.3, 1] }}
        className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
          scrolled
            ? "bg-white/95 backdrop-blur-md shadow-[0_2px_20px_rgba(42,79,136,0.08)] border-b border-[#2A4F88]/10"
            : "bg-white/80 backdrop-blur-sm"
        }`}
      >
        <div className="container mx-auto px-6 h-18 flex items-center justify-between" style={{ height: "72px" }}>
          <a href="#" className="flex items-center gap-3 group" onClick={(e) => { e.preventDefault(); setLocation("/"); }}>
            <img src={logoSvg} alt="Halyoon Logo" className="w-10 h-10 flex-shrink-0 object-contain" />
            <div>
              <span className="font-bold text-xl tracking-widest leading-none block" style={{ color: "#2A4F88", letterSpacing: "0.12em" }}>HALYOON</span>
              <span className="text-[9px] uppercase tracking-[0.2em] font-medium leading-none block" style={{ color: "#00FFD4" }}>Growth Engine</span>
            </div>
          </a>

          <nav className="hidden md:flex items-center gap-8">
            {["Platform", "Use Cases", "Features", "How It Works", "Contact"].map((item) => (
              <a
                key={item}
                href={`#${item.toLowerCase().replace(/\s+/g, "-")}`}
                className="text-sm font-medium transition-colors duration-200"
                style={{ color: "#2A4F88" }}
                onMouseEnter={(e) => (e.currentTarget.style.color = "#00FFD4")}
                onMouseLeave={(e) => (e.currentTarget.style.color = "#2A4F88")}
              >
                {item}
              </a>
            ))}
          </nav>

          <div className="flex items-center gap-3">
            {isAuthenticated ? (
              <div className="relative">
                <button
                  onClick={() => setDropdownOpen(!dropdownOpen)}
                  className="flex items-center gap-2.5 px-3 py-2 border border-gray-200 bg-white hover:border-[#2A4F88]/30 transition-all"
                  style={{ borderRadius: "2px" }}
                >
                  <div className="w-6 h-6 flex items-center justify-center text-[10px] font-bold" style={{ background: "linear-gradient(135deg, #00FFD4, #41E9CD)", color: "#1a3360", borderRadius: "2px" }}>
                    {initials}
                  </div>
                  <span className="text-sm font-medium hidden sm:block" style={{ color: "#2A4F88" }}>{displayName}</span>
                  <ChevronDown className="w-3.5 h-3.5 text-gray-400" />
                </button>
                {dropdownOpen && (
                  <>
                    <div className="fixed inset-0 z-40" onClick={() => setDropdownOpen(false)} />
                    <div className="absolute right-0 top-full mt-1.5 w-44 bg-white border border-gray-200 shadow-lg z-50 py-1" style={{ borderRadius: "2px" }}>
                      <button
                        onClick={() => { setDropdownOpen(false); setLocation("/dashboard"); }}
                        className="w-full flex items-center gap-2.5 px-3 py-2.5 text-sm font-medium hover:bg-gray-50 transition-colors"
                        style={{ color: "#2A4F88" }}
                      >
                        <LayoutDashboard className="w-4 h-4" />
                        Dashboard
                      </button>
                      <div className="my-1 border-t border-gray-100" />
                      <button
                        onClick={() => { setDropdownOpen(false); signOut(); }}
                        className="w-full flex items-center gap-2.5 px-3 py-2.5 text-sm font-medium text-gray-500 hover:bg-gray-50 hover:text-red-600 transition-colors"
                      >
                        <LogOut className="w-4 h-4" />
                        Sign out
                      </button>
                    </div>
                  </>
                )}
              </div>
            ) : (
              <>
                <button
                  onClick={openLogin}
                  className="hidden sm:inline-flex items-center px-4 py-2 text-sm font-semibold border-2 transition-all duration-200"
                  style={{ color: "#2A4F88", borderColor: "#2A4F88", borderRadius: "50px" }}
                  onMouseEnter={(e) => { (e.currentTarget as HTMLElement).style.background = "#2A4F88"; (e.currentTarget as HTMLElement).style.color = "#fff"; }}
                  onMouseLeave={(e) => { (e.currentTarget as HTMLElement).style.background = "transparent"; (e.currentTarget as HTMLElement).style.color = "#2A4F88"; }}
                >
                  Sign in
                </button>
                <button
                  onClick={openSignup}
                  className="inline-flex items-center px-5 py-2 text-sm font-bold transition-all duration-200 hover:opacity-90"
                  style={{ background: "linear-gradient(135deg, #00FFD4, #41E9CD)", color: "#1a3360", borderRadius: "2px" }}
                >
                  Get Started
                </button>
              </>
            )}
          </div>
        </div>
      </motion.header>

      <AuthModal isOpen={authOpen} onClose={() => setAuthOpen(false)} defaultMode={authMode} />
    </>
  );
}

"use client";
import { motion } from "motion/react";
import { ShimmerButton } from "@/components/ui/shimmer-button";
import { ShoppingBag, Menu } from "lucide-react";
import { useState } from "react";

export function Navbar() {
  const [open, setOpen] = useState(false);

  return (
    <motion.nav
      initial={{ opacity: 0, y: -20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5 }}
      className="fixed top-0 left-0 right-0 z-50 bg-[#0d0a06]/80 backdrop-blur-xl border-b border-white/5"
    >
      <div className="container mx-auto px-6 h-16 flex items-center justify-between">
        <div className="flex items-center gap-2">
          <div className="w-8 h-8 rounded-lg bg-gradient-to-br from-amber-400 to-orange-500 flex items-center justify-center">
            <span className="text-sm font-black text-white">N</span>
          </div>
          <span className="text-white font-black text-lg tracking-tight">
            Nutri<span className="text-amber-400">Sel</span>
          </span>
        </div>

        <div className="hidden md:flex items-center gap-8">
          {["Productos", "Nosotros", "Nutrición", "Blog"].map((item) => (
            <a
              key={item}
              href="#"
              className="text-white/60 hover:text-white text-sm font-medium transition-colors"
            >
              {item}
            </a>
          ))}
        </div>

        <div className="flex items-center gap-3">
          <button className="text-white/60 hover:text-white relative p-2">
            <ShoppingBag className="h-5 w-5" />
            <span className="absolute top-1 right-1 w-2 h-2 bg-amber-400 rounded-full" />
          </button>
          <ShimmerButton
            background="rgba(245,158,11,0.9)"
            shimmerColor="#fff8e1"
            className="hidden md:flex text-sm font-semibold px-4 py-2"
          >
            Comprar ahora
          </ShimmerButton>
          <button
            onClick={() => setOpen(!open)}
            className="md:hidden text-white/60 hover:text-white p-2"
          >
            <Menu className="h-5 w-5" />
          </button>
        </div>
      </div>

      {open && (
        <motion.div
          initial={{ opacity: 0, height: 0 }}
          animate={{ opacity: 1, height: "auto" }}
          className="md:hidden border-t border-white/5 bg-[#0d0a06] px-6 py-4 space-y-4"
        >
          {["Productos", "Nosotros", "Nutrición", "Blog"].map((item) => (
            <a
              key={item}
              href="#"
              className="block text-white/60 hover:text-white text-sm font-medium transition-colors"
            >
              {item}
            </a>
          ))}
        </motion.div>
      )}
    </motion.nav>
  );
}

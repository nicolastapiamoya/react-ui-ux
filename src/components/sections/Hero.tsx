"use client";
import { motion } from "motion/react";
import { useEffect, useState } from "react";
import { AnimatedGradientText } from "@/components/ui/animated-gradient-text";
import { ShimmerButton } from "@/components/ui/shimmer-button";
import { ChevronRight, Star } from "lucide-react";

// Pre-computed particle data to avoid SSR/client mismatch
const PARTICLES = Array.from({ length: 20 }, (_, i) => {
  // Deterministic pseudo-random using index
  const seed = (i * 2654435761) >>> 0;
  const left = ((seed & 0xffff) / 0xffff) * 100;
  const top = (((seed >> 16) & 0xffff) / 0xffff) * 100;
  const duration = 3 + (((seed * 1664525 + 1013904223) >>> 0) & 0xff) / 85;
  const delay = (((seed * 22695477 + 1) >>> 0) & 0xff) / 85;
  return { left, top, duration, delay };
});

export function Hero() {
  const [mounted, setMounted] = useState(false);
  useEffect(() => setMounted(true), []);

  return (
    <section className="relative min-h-screen flex items-center justify-center overflow-hidden bg-[#0d0a06]">
      {/* Radial glow background */}
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_80%_50%_at_50%_-20%,rgba(245,158,11,0.15),transparent)]" />

      {/* Floating particles — only rendered client-side to avoid hydration mismatch */}
      {mounted && (
        <div className="absolute inset-0 overflow-hidden pointer-events-none">
          {PARTICLES.map((p, i) => (
            <motion.div
              key={i}
              className="absolute w-1 h-1 rounded-full bg-amber-400/40"
              style={{ left: `${p.left}%`, top: `${p.top}%` }}
              animate={{ y: [0, -30, 0], opacity: [0.2, 0.8, 0.2], scale: [1, 1.5, 1] }}
              transition={{ duration: p.duration, repeat: Infinity, delay: p.delay }}
            />
          ))}
        </div>
      )}

      <div className="relative z-10 container mx-auto px-6 text-center">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="flex justify-center mb-6"
        >
          <AnimatedGradientText>
            <Star className="mr-2 h-4 w-4 text-amber-400" />
            <span className="text-amber-800 dark:text-amber-200 font-semibold">
              Naturaleza en su estado puro
            </span>
            <ChevronRight className="ml-1 h-4 w-4 text-amber-400" />
          </AnimatedGradientText>
        </motion.div>

        <motion.h1
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 0.1 }}
          className="text-5xl md:text-7xl lg:text-8xl font-black text-white mb-6 leading-none tracking-tight"
        >
          <span className="block">Frutos</span>
          <span className="block bg-gradient-to-r from-amber-400 via-orange-400 to-yellow-300 bg-clip-text text-transparent">
            Selectos
          </span>
          <span className="block text-white/80 text-4xl md:text-5xl font-light mt-2">
            de la Tierra
          </span>
        </motion.h1>

        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 0.2 }}
          className="text-white/60 text-lg md:text-xl max-w-2xl mx-auto mb-10 leading-relaxed"
        >
          Almendras, nueces, pistachos y más — seleccionados en su punto justo
          de madurez para ofrecerte el sabor más auténtico de la naturaleza.
        </motion.p>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 0.3 }}
          className="flex flex-col sm:flex-row items-center justify-center gap-4"
        >
          <ShimmerButton
            background="rgba(245,158,11,0.9)"
            shimmerColor="#fff8e1"
            className="text-base px-8 py-4 font-bold"
          >
            Explorar Productos
          </ShimmerButton>
          <button className="text-white/70 hover:text-white font-medium flex items-center gap-2 transition-colors">
            Ver nuestra historia
            <ChevronRight className="h-4 w-4" />
          </button>
        </motion.div>

        {/* Hero image grid */}
        <motion.div
          initial={{ opacity: 0, y: 60 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.9, delay: 0.5 }}
          className="mt-20 relative"
        >
          <div className="grid grid-cols-3 gap-3 max-w-4xl mx-auto">
            <div className="col-span-1 space-y-3">
              <div className="h-48 rounded-2xl overflow-hidden">
                <img
                  src="https://images.unsplash.com/photo-1621939514649-280e2ee25f60?w=400&h=300&fit=crop"
                  alt="Almendras"
                  className="w-full h-full object-cover hover:scale-105 transition-transform duration-500"
                />
              </div>
              <div className="h-32 rounded-2xl overflow-hidden">
                <img
                  src="https://images.unsplash.com/photo-1563635547-db5f9c9c81d8?w=400&h=200&fit=crop"
                  alt="Pistachos"
                  className="w-full h-full object-cover hover:scale-105 transition-transform duration-500"
                />
              </div>
            </div>
            <div className="col-span-1 pt-8">
              <div className="h-80 rounded-2xl overflow-hidden">
                <img
                  src="https://images.unsplash.com/photo-1606923829579-0cb981a83e2e?w=400&h=500&fit=crop"
                  alt="Mix de frutos secos"
                  className="w-full h-full object-cover hover:scale-105 transition-transform duration-500"
                />
              </div>
            </div>
            <div className="col-span-1 space-y-3">
              <div className="h-32 rounded-2xl overflow-hidden">
                <img
                  src="https://images.unsplash.com/photo-1558618666-fcd25c85cd64?w=400&h=200&fit=crop"
                  alt="Nueces"
                  className="w-full h-full object-cover hover:scale-105 transition-transform duration-500"
                />
              </div>
              <div className="h-48 rounded-2xl overflow-hidden">
                <img
                  src="https://images.unsplash.com/photo-1576673497210-6a8ab0e5d5d7?w=400&h=300&fit=crop"
                  alt="Anacardos"
                  className="w-full h-full object-cover hover:scale-105 transition-transform duration-500"
                />
              </div>
            </div>
          </div>
          {/* Gradient overlay bottom */}
          <div className="absolute bottom-0 left-0 right-0 h-32 bg-gradient-to-t from-[#0d0a06] to-transparent pointer-events-none" />
        </motion.div>
      </div>
    </section>
  );
}

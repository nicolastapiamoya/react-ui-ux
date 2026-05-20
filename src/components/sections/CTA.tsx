"use client";
import { motion } from "motion/react";
import { ShimmerButton } from "@/components/ui/shimmer-button";
import { BorderBeam } from "@/components/ui/border-beam";
import { Mail, ArrowRight } from "lucide-react";

export function CTA() {
  return (
    <section className="py-24 bg-[#080604]">
      <div className="container mx-auto px-6">
        <motion.div
          initial={{ opacity: 0, scale: 0.95 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true }}
          className="relative max-w-4xl mx-auto rounded-3xl overflow-hidden bg-gradient-to-br from-amber-500/10 via-orange-500/5 to-amber-900/10 border border-amber-500/20 p-12 text-center"
        >
          <BorderBeam colorFrom="#f59e0b" colorTo="#f97316" duration={8} size={300} />

          <div className="absolute inset-0 bg-[radial-gradient(ellipse_60%_60%_at_50%_50%,rgba(245,158,11,0.08),transparent)] pointer-events-none" />

          <div className="relative z-10">
            <div className="mb-6">
              <img
                src="https://images.unsplash.com/photo-1623428187969-5da2dcea5ebf?w=120&h=120&fit=crop"
                alt="Frutos secos premium"
                className="w-24 h-24 rounded-full object-cover mx-auto border-4 border-amber-400/30 shadow-[0_0_40px_rgba(245,158,11,0.3)]"
              />
            </div>
            <h2 className="text-4xl md:text-5xl font-black text-white mb-4">
              Primera compra con{" "}
              <span className="bg-gradient-to-r from-amber-400 to-orange-400 bg-clip-text text-transparent">
                15% de descuento
              </span>
            </h2>
            <p className="text-white/60 text-lg max-w-xl mx-auto mb-8">
              Únete a más de 50.000 amantes de los frutos secos y recibe
              ofertas exclusivas, novedades y recetas directamente en tu correo.
            </p>

            <div className="flex flex-col sm:flex-row gap-3 max-w-md mx-auto mb-6">
              <div className="relative flex-1">
                <Mail className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-white/30" />
                <input
                  type="email"
                  placeholder="tu@email.com"
                  className="w-full bg-white/5 border border-white/10 rounded-xl pl-10 pr-4 py-3 text-white placeholder-white/30 focus:outline-none focus:border-amber-500/50 transition-colors"
                />
              </div>
              <ShimmerButton
                background="rgba(245,158,11,1)"
                shimmerColor="#fff8e1"
                className="font-bold whitespace-nowrap px-6 py-3"
              >
                Quiero mi descuento
                <ArrowRight className="ml-2 h-4 w-4" />
              </ShimmerButton>
            </div>

            <p className="text-white/30 text-xs">
              Sin spam. Solo lo mejor. Cancela cuando quieras.
            </p>
          </div>
        </motion.div>
      </div>
    </section>
  );
}

"use client";
import { motion } from "motion/react";
import { Star } from "lucide-react";
import { MagicCard } from "@/components/ui/magic-card";

const testimonials = [
  {
    name: "María González",
    role: "Nutricionista",
    avatar: "https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=80&h=80&fit=crop",
    content:
      "Los mejores frutos secos que he probado en años. La calidad se nota desde el primer momento. Los recomiendo a todos mis pacientes.",
    stars: 5,
  },
  {
    name: "Carlos Ruiz",
    role: "Atleta Profesional",
    avatar: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=80&h=80&fit=crop",
    content:
      "Son mi fuente de energía antes de entrenar. El mix energético es simplemente increíble. Frescos, naturales y deliciosos.",
    stars: 5,
  },
  {
    name: "Laura Martínez",
    role: "Chef & Foodblogger",
    avatar: "https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=80&h=80&fit=crop",
    content:
      "La calidad es excepcional. Las nueces y pistachos tienen un sabor auténtico que marca la diferencia en mis recetas gourmet.",
    stars: 5,
  },
  {
    name: "David Sánchez",
    role: "Empresario",
    avatar: "https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=80&h=80&fit=crop",
    content:
      "Llevo 2 años siendo cliente y jamás me han fallado. El envío llega siempre perfecto y el producto siempre está en su punto.",
    stars: 5,
  },
];

export function Testimonials() {
  return (
    <section className="py-24 bg-[#0d0a06]">
      <div className="container mx-auto px-6">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <span className="text-amber-400 text-sm font-semibold tracking-widest uppercase mb-4 block">
            Testimonios
          </span>
          <h2 className="text-4xl md:text-5xl font-black text-white mb-4">
            Lo que dicen{" "}
            <span className="bg-gradient-to-r from-amber-400 to-orange-400 bg-clip-text text-transparent">
              nuestros clientes
            </span>
          </h2>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-5 max-w-4xl mx-auto">
          {testimonials.map((t, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.1 }}
            >
              <MagicCard
                className="rounded-2xl p-6 h-full bg-white/[0.03]"
                gradientColor="#d97706"
                gradientOpacity={0.06}
                gradientFrom="#f59e0b"
                gradientTo="#f97316"
              >
                <div className="flex gap-1 mb-4">
                  {[...Array(t.stars)].map((_, si) => (
                    <Star key={si} className="h-4 w-4 fill-amber-400 text-amber-400" />
                  ))}
                </div>
                <p className="text-white/70 leading-relaxed mb-6">"{t.content}"</p>
                <div className="flex items-center gap-3">
                  <img
                    src={t.avatar}
                    alt={t.name}
                    className="w-10 h-10 rounded-full object-cover border-2 border-amber-400/30"
                  />
                  <div>
                    <p className="text-white font-semibold text-sm">{t.name}</p>
                    <p className="text-white/40 text-xs">{t.role}</p>
                  </div>
                </div>
              </MagicCard>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}

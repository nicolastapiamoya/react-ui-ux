"use client";
import { motion } from "motion/react";
import { MagicCard } from "@/components/ui/magic-card";
import { BorderBeam } from "@/components/ui/border-beam";
import { Leaf, Shield, Truck, Award, Heart, Zap } from "lucide-react";

const features = [
  {
    icon: <Leaf className="h-6 w-6" />,
    title: "100% Natural",
    description:
      "Sin conservantes, sin aditivos. Pura naturaleza en cada bocado.",
    color: "text-green-400",
    bg: "bg-green-400/10",
  },
  {
    icon: <Shield className="h-6 w-6" />,
    title: "Calidad Certificada",
    description:
      "Certificación orgánica internacional. Tu salud es nuestra prioridad.",
    color: "text-blue-400",
    bg: "bg-blue-400/10",
  },
  {
    icon: <Truck className="h-6 w-6" />,
    title: "Envío Express",
    description:
      "Entrega en 24-48h con packaging ecológico para conservar la frescura.",
    color: "text-amber-400",
    bg: "bg-amber-400/10",
  },
  {
    icon: <Award className="h-6 w-6" />,
    title: "Origen Selectivo",
    description:
      "Cada producto trazado desde su origen. Transparencia total en la cadena.",
    color: "text-purple-400",
    bg: "bg-purple-400/10",
  },
  {
    icon: <Heart className="h-6 w-6" />,
    title: "Nutrición Premium",
    description:
      "Ricos en Omega-3, proteínas y antioxidantes. El snack perfecto.",
    color: "text-rose-400",
    bg: "bg-rose-400/10",
  },
  {
    icon: <Zap className="h-6 w-6" />,
    title: "Energía Natural",
    description:
      "Combustible perfecto para deportistas y profesionales activos.",
    color: "text-yellow-400",
    bg: "bg-yellow-400/10",
  },
];

export function Features() {
  return (
    <section className="py-24 bg-[#080604]">
      <div className="container mx-auto px-6">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <span className="text-amber-400 text-sm font-semibold tracking-widest uppercase mb-4 block">
            Por qué elegirnos
          </span>
          <h2 className="text-4xl md:text-5xl font-black text-white mb-4">
            La diferencia{" "}
            <span className="bg-gradient-to-r from-amber-400 to-orange-400 bg-clip-text text-transparent">
              NutriSel
            </span>
          </h2>
          <p className="text-white/50 text-lg max-w-xl mx-auto">
            Cada detalle pensado para darte la mejor experiencia, del campo a tu mesa.
          </p>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
          {features.map((f, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.1 }}
            >
              <MagicCard
                className="relative h-full rounded-2xl p-6 cursor-default bg-white/[0.03]"
                gradientColor="#d97706"
                gradientOpacity={0.06}
                gradientFrom="#f59e0b"
                gradientTo="#f97316"
              >
                <div className={`inline-flex p-3 rounded-xl ${f.bg} ${f.color} mb-4`}>
                  {f.icon}
                </div>
                <h3 className="text-white font-bold text-xl mb-2">{f.title}</h3>
                <p className="text-white/50 leading-relaxed">{f.description}</p>
                <BorderBeam
                  colorFrom="#f59e0b"
                  colorTo="#f97316"
                  duration={12}
                  delay={i * 2}
                />
              </MagicCard>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}

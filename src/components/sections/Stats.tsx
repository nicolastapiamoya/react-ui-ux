"use client";
import { motion } from "motion/react";
import { NumberTicker } from "@/components/ui/number-ticker";

const stats = [
  { value: 50000, suffix: "+", label: "Clientes satisfechos" },
  { value: 98, suffix: "%", label: "Satisfacción garantizada" },
  { value: 30, suffix: "+", label: "Variedades de frutos secos" },
  { value: 15, suffix: "", label: "Países de origen" },
];

export function Stats() {
  return (
    <section className="py-20 bg-[#0d0a06] border-y border-white/5">
      <div className="container mx-auto px-6">
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-8">
          {stats.map((s, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, scale: 0.9 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.1 }}
              className="text-center"
            >
              <div className="text-5xl md:text-6xl font-black text-white mb-2">
                <NumberTicker
                  value={s.value}
                  className="text-amber-400"
                />
                <span className="text-amber-400">{s.suffix}</span>
              </div>
              <p className="text-white/50 text-sm font-medium">{s.label}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}

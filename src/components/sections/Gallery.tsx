"use client";
import { motion } from "motion/react";
import { ShimmerButton } from "@/components/ui/shimmer-button";

const gallery = [
  {
    img: "https://images.unsplash.com/photo-1623428187969-5da2dcea5ebf?w=600&h=400&fit=crop",
    title: "Mix Gourmet",
    span: "col-span-2 row-span-2",
  },
  {
    img: "https://images.unsplash.com/photo-1615485290382-441e4d049cb5?w=300&h=200&fit=crop",
    title: "Almendras",
    span: "col-span-1",
  },
  {
    img: "https://images.unsplash.com/photo-1607305387299-a3d9611cd469?w=300&h=200&fit=crop",
    title: "Nueces",
    span: "col-span-1",
  },
  {
    img: "https://images.unsplash.com/photo-1509358271058-acd22cc93898?w=300&h=400&fit=crop",
    title: "Pistachos",
    span: "col-span-1 row-span-2",
  },
  {
    img: "https://images.unsplash.com/photo-1556679343-c7306c1976bc?w=300&h=200&fit=crop",
    title: "Selección Premium",
    span: "col-span-1",
  },
];

export function Gallery() {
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
            Galería
          </span>
          <h2 className="text-4xl md:text-5xl font-black text-white mb-4">
            La belleza de lo{" "}
            <span className="bg-gradient-to-r from-amber-400 to-orange-400 bg-clip-text text-transparent">
              natural
            </span>
          </h2>
        </motion.div>

        <div className="grid grid-cols-2 md:grid-cols-4 gap-3 max-w-5xl mx-auto" style={{ gridAutoRows: "200px" }}>
          {gallery.map((item, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, scale: 0.95 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.1 }}
              className={`${item.span} relative rounded-2xl overflow-hidden group cursor-pointer`}
            >
              <img
                src={item.img}
                alt={item.title}
                className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-end p-4">
                <span className="text-white font-semibold">{item.title}</span>
              </div>
            </motion.div>
          ))}
        </div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mt-12"
        >
          <ShimmerButton
            background="rgba(245,158,11,0.15)"
            shimmerColor="#f59e0b"
            className="border-amber-500/30 text-amber-400 text-base px-8 py-4"
          >
            Ver catálogo completo
          </ShimmerButton>
        </motion.div>
      </div>
    </section>
  );
}

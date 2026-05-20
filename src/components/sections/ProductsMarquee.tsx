"use client";
import { Marquee } from "@/components/ui/marquee";
import { motion } from "motion/react";

const products = [
  {
    name: "Almendras Naturales",
    origin: "California",
    emoji: "🌰",
    img: "https://images.unsplash.com/photo-1621939514649-280e2ee25f60?w=300&h=200&fit=crop",
    price: "$8.99",
    tag: "Más vendido",
  },
  {
    name: "Nueces de Castilla",
    origin: "Francia",
    emoji: "🥜",
    img: "https://images.unsplash.com/photo-1558618666-fcd25c85cd64?w=300&h=200&fit=crop",
    price: "$11.99",
    tag: "Premium",
  },
  {
    name: "Pistachos Tostados",
    origin: "Irán",
    emoji: "🌿",
    img: "https://images.unsplash.com/photo-1563635547-db5f9c9c81d8?w=300&h=200&fit=crop",
    price: "$13.99",
    tag: "Orgánico",
  },
  {
    name: "Anacardos Enteros",
    origin: "India",
    emoji: "✨",
    img: "https://images.unsplash.com/photo-1576673497210-6a8ab0e5d5d7?w=300&h=200&fit=crop",
    price: "$10.99",
    tag: "Raw",
  },
  {
    name: "Mix Energético",
    origin: "Varios",
    emoji: "⚡",
    img: "https://images.unsplash.com/photo-1606923829579-0cb981a83e2e?w=300&h=200&fit=crop",
    price: "$14.99",
    tag: "Popular",
  },
  {
    name: "Avellanas Tostadas",
    origin: "Turquía",
    emoji: "🍫",
    img: "https://images.unsplash.com/photo-1587049352851-8d4e89133924?w=300&h=200&fit=crop",
    price: "$9.99",
    tag: "Nuevo",
  },
  {
    name: "Macadamias",
    origin: "Hawái",
    emoji: "🌺",
    img: "https://images.unsplash.com/photo-1598965675045-45c5e72c7d05?w=300&h=200&fit=crop",
    price: "$17.99",
    tag: "Gourmet",
  },
  {
    name: "Pecanas Confitadas",
    origin: "Texas",
    emoji: "🍯",
    img: "https://images.unsplash.com/photo-1617196034183-421b4040ed20?w=300&h=200&fit=crop",
    price: "$12.99",
    tag: "Edición especial",
  },
];

function ProductCard({ product }: { product: typeof products[0] }) {
  return (
    <div className="relative mx-3 w-72 flex-shrink-0 rounded-2xl bg-white/5 border border-white/10 overflow-hidden group hover:border-amber-500/30 transition-all duration-300 hover:shadow-[0_0_30px_rgba(245,158,11,0.1)]">
      <div className="h-40 overflow-hidden">
        <img
          src={product.img}
          alt={product.name}
          className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
        />
      </div>
      <div className="p-4">
        <div className="flex items-start justify-between mb-1">
          <span className="text-xs font-semibold text-amber-400 bg-amber-400/10 px-2 py-0.5 rounded-full">
            {product.tag}
          </span>
          <span className="text-amber-300 font-bold">{product.price}</span>
        </div>
        <h3 className="text-white font-semibold mt-2">{product.name}</h3>
        <p className="text-white/40 text-sm">Origen: {product.origin}</p>
      </div>
    </div>
  );
}

export function ProductsMarquee() {
  return (
    <section className="py-24 bg-[#0d0a06] overflow-hidden">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        className="container mx-auto px-6 text-center mb-12"
      >
        <h2 className="text-4xl md:text-5xl font-black text-white mb-4">
          Nuestra{" "}
          <span className="bg-gradient-to-r from-amber-400 to-orange-400 bg-clip-text text-transparent">
            Colección
          </span>
        </h2>
        <p className="text-white/50 text-lg max-w-xl mx-auto">
          Selección premium de los mejores frutos secos del mundo,
          directamente a tu mesa.
        </p>
      </motion.div>

      <Marquee pauseOnHover className="[--duration:30s]">
        {products.map((p, i) => (
          <ProductCard key={i} product={p} />
        ))}
      </Marquee>
      <Marquee reverse pauseOnHover className="[--duration:30s] mt-4">
        {[...products].reverse().map((p, i) => (
          <ProductCard key={i} product={p} />
        ))}
      </Marquee>
    </section>
  );
}

"use client";
import { useEffect, useRef } from "react";
import { motion, useMotionValue, useTransform, useSpring, animate } from "motion/react";
import { ShimmerButton } from "@/components/ui/shimmer-button";
import { Particles } from "@/components/ui/particles";
import { ArrowRight, ChevronDown } from "lucide-react";

// Duración total del intro en segundos
const DURATION = 11;
const SP = { stiffness: 52, damping: 20 } as const;
const ALMOND_IMG =
  "https://images.unsplash.com/photo-1623428187969-5da2dcea5ebf?w=700&h=700&fit=crop";

const CATALOG = [
  { name: "Almendras",   tag: "California", price: "$8.99",  img: "https://images.unsplash.com/photo-1621939514649-280e2ee25f60?w=400&h=400&fit=crop" },
  { name: "Nueces",      tag: "Francia",    price: "$11.99", img: "https://images.unsplash.com/photo-1558618666-fcd25c85cd64?w=400&h=400&fit=crop" },
  { name: "Pistachos",   tag: "Irán",       price: "$13.99", img: "https://images.unsplash.com/photo-1563635547-db5f9c9c81d8?w=400&h=400&fit=crop" },
  { name: "Mix Premium", tag: "Varios",     price: "$14.99", img: "https://images.unsplash.com/photo-1606923829579-0cb981a83e2e?w=400&h=400&fit=crop" },
  { name: "Anacardos",   tag: "India",      price: "$10.99", img: "https://images.unsplash.com/photo-1576673497210-6a8ab0e5d5d7?w=400&h=400&fit=crop" },
  { name: "Avellanas",   tag: "Turquía",    price: "$9.99",  img: "https://images.unsplash.com/photo-1587049352851-8d4e89133924?w=400&h=400&fit=crop" },
];

// ─── timing del intro (en fracción 0-1 de DURATION) ────────────────────────
// 0.00-0.24 → almendra aparece       (0 – 2.6 s)
// 0.15-0.54 → texto de marca         (1.6 – 5.9 s)
// 0.36-0.48 → línea de crack         (4.0 – 5.3 s)
// 0.43-0.76 → split top/bottom       (4.7 – 8.4 s)
// 0.55-0.82 → catálogo aparece       (6.0 – 9.0 s)
// 0.74-0.95 → CTAs                   (8.1 – 10.4 s)
// 0.90-1.00 → "scroll" hint          (9.9 – 11 s)

export function CinematicHero() {
  const progress = useMotionValue(0);
  const sectionRef = useRef<HTMLElement>(null);

  // ── Arrancar animación al montar ──────────────────────────────────
  useEffect(() => {
    const timer = setTimeout(() => {
      const controls = animate(progress, 1, {
        duration: DURATION,
        ease: "linear",
      });
      return controls.stop;
    }, 400);
    return () => clearTimeout(timer);
  }, [progress]);

  // ── Almendra: aparición ───────────────────────────────────────────
  const rawScale    = useTransform(progress, [0, 0.24], [0.4, 1]);
  const almondScale = useSpring(rawScale, SP);
  const almondOp    = useTransform(progress, [0, 0.13], [0, 1]);
  const glowOp      = useTransform(progress, [0, 0.18, 0.43, 0.70], [0, 1, 1, 0]);

  // ── Texto de marca ────────────────────────────────────────────────
  const brandOp  = useTransform(progress, [0.15, 0.26, 0.44, 0.54], [0, 1, 1, 0]);
  const rawBY    = useTransform(progress, [0.15, 0.26, 0.44, 0.54], [28, 0, 0, -28]);
  const brandY   = useSpring(rawBY, SP);
  const subOp    = useTransform(progress, [0.22, 0.32, 0.44, 0.54], [0, 1, 1, 0]);

  // ── Crack line ────────────────────────────────────────────────────
  const crackOp  = useTransform(progress, [0.36, 0.42, 0.62, 0.70], [0, 1, 1, 0]);
  const rawCSX   = useTransform(progress, [0.36, 0.46], [0, 1]);
  const crackSX  = useSpring(rawCSX, SP);

  // ── Split ─────────────────────────────────────────────────────────
  const rawTopY  = useTransform(progress, [0.43, 0.76], [0, -680]);
  const topY     = useSpring(rawTopY, SP);
  const topOp    = useTransform(progress, [0.43, 0.72, 0.80], [1, 0.9, 0]);

  const rawBotY  = useTransform(progress, [0.43, 0.76], [0, 680]);
  const botY     = useSpring(rawBotY, SP);
  const botOp    = useTransform(progress, [0.43, 0.72, 0.80], [1, 0.9, 0]);

  // ── Destello ──────────────────────────────────────────────────────
  const burstOp  = useTransform(progress, [0.40, 0.46, 0.57], [0, 1, 0]);
  const rawBSc   = useTransform(progress, [0.40, 0.52], [0.3, 2.8]);
  const burstSc  = useSpring(rawBSc, SP);

  // ── Catálogo ──────────────────────────────────────────────────────
  const catOp    = useTransform(progress, [0.55, 0.76], [0, 1]);
  const rawCatSc = useTransform(progress, [0.55, 0.82], [0.86, 1]);
  const catSc    = useSpring(rawCatSc, SP);
  const rawCatY  = useTransform(progress, [0.55, 0.82], [44, 0]);
  const catY     = useSpring(rawCatY, SP);
  const ctaOp    = useTransform(progress, [0.74, 0.90], [0, 1]);

  // ── Scroll hint al final ──────────────────────────────────────────
  const hintOp   = useTransform(progress, [0.90, 1.00], [0, 1]);

  // ── Skip intro ───────────────────────────────────────────────────
  function skipIntro() {
    animate(progress, 1, { duration: 0.6, ease: "easeOut" });
  }

  return (
    <section
      ref={sectionRef}
      className="relative h-screen w-full flex items-center justify-center overflow-hidden bg-[#0d0a06]"
    >
      {/* Fondo sólido */}
      <div className="absolute inset-0 bg-[#0d0a06]" />

      {/* Glow ambiental */}
      <motion.div className="pointer-events-none absolute inset-0" style={{ opacity: glowOp }}>
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_52%_52%_at_50%_50%,rgba(245,158,11,0.22),transparent)]" />
      </motion.div>

      {/* Viñeta */}
      <div className="pointer-events-none absolute inset-0 z-10 bg-[radial-gradient(ellipse_72%_72%_at_50%_50%,transparent_34%,#0d0a06_100%)]" />

      {/* Particles Magic UI */}
      <Particles
        className="absolute inset-0 z-[5]"
        quantity={60}
        color="#f59e0b"
        size={0.5}
        staticity={30}
        ease={50}
      />

      {/* Film grain */}
      <div
        className="pointer-events-none absolute inset-0 z-10 opacity-[0.038]"
        style={{
          backgroundImage: `url("data:image/svg+xml,%3Csvg viewBox='0 0 200 200' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='n'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.75' numOctaves='4' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23n)'/%3E%3C/svg%3E")`,
          backgroundSize: "150px",
        }}
      />

      {/* ── ALMENDRA ──────────────────────────────────────────────── */}
      <motion.div
        className="absolute z-20"
        style={{ scale: almondScale, opacity: almondOp }}
      >
        {/* Halo exterior */}
        <motion.div
          className="absolute -inset-16 rounded-full blur-3xl bg-amber-500/20 pointer-events-none"
          style={{ opacity: glowOp }}
        />

        {/* Contenedor de las dos mitades — sin overflow:hidden */}
        <div className="relative" style={{ width: 340, height: 340 }}>

          {/* MITAD SUPERIOR */}
          <motion.div
            className="absolute inset-0"
            style={{
              clipPath: "polygon(0% 0%, 100% 0%, 100% 50%, 0% 50%)",
              y: topY,
              opacity: topOp,
            }}
          >
            <img
              src={ALMOND_IMG}
              alt="almendra top"
              className="w-full h-full object-cover"
              style={{
                borderRadius: "50%",
                filter: "brightness(0.80) contrast(1.15) saturate(1.25)",
              }}
            />
          </motion.div>

          {/* MITAD INFERIOR */}
          <motion.div
            className="absolute inset-0"
            style={{
              clipPath: "polygon(0% 50%, 100% 50%, 100% 100%, 0% 100%)",
              y: botY,
              opacity: botOp,
            }}
          >
            <img
              src={ALMOND_IMG}
              alt="almendra bottom"
              className="w-full h-full object-cover"
              style={{
                borderRadius: "50%",
                filter: "brightness(0.80) contrast(1.15) saturate(1.25)",
              }}
            />
          </motion.div>

          {/* Línea de crack */}
          <motion.div
            className="absolute left-0 right-0 z-30 pointer-events-none"
            style={{ top: "50%", opacity: crackOp }}
          >
            <motion.div
              className="h-[2px] w-full origin-center"
              style={{
                scaleX: crackSX,
                background:
                  "linear-gradient(90deg,transparent 0%,#fbbf24 25%,#ffffff 50%,#fbbf24 75%,transparent 100%)",
                boxShadow:
                  "0 0 14px 4px rgba(251,191,36,0.9),0 0 40px 8px rgba(251,191,36,0.3)",
              }}
            />
          </motion.div>

          {/* Destello */}
          <motion.div
            className="absolute inset-0 z-30 flex items-center justify-center pointer-events-none"
            style={{ opacity: burstOp }}
          >
            <motion.div
              className="w-32 h-32 rounded-full bg-amber-100/55 blur-2xl"
              style={{ scale: burstSc }}
            />
          </motion.div>
        </div>
      </motion.div>

      {/* ── TEXTO DE MARCA ────────────────────────────────────────── */}
      <motion.div
        className="absolute z-30 text-center pointer-events-none select-none"
        style={{ opacity: brandOp, y: brandY }}
      >
        <p className="text-amber-400/70 text-xs md:text-sm font-semibold tracking-[0.38em] uppercase mb-3">
          Frutos Secos Artesanales
        </p>
        <h1 className="text-7xl md:text-9xl font-black text-white leading-none tracking-tight">
          Nutri<span className="text-amber-400">Sel</span>
        </h1>
        <motion.p
          className="text-white/45 text-base md:text-xl mt-4 font-light tracking-wide"
          style={{ opacity: subOp }}
        >
          La naturaleza, en su estado más puro
        </motion.p>
      </motion.div>

      {/* ── CATÁLOGO ──────────────────────────────────────────────── */}
      <motion.div
        className="absolute inset-0 flex flex-col items-center justify-center z-15 px-4 md:px-8 pt-16"
        style={{ opacity: catOp, scale: catSc, y: catY }}
      >
        <div className="text-center mb-6">
          <p className="text-amber-400 text-[10px] md:text-xs font-semibold tracking-[0.35em] uppercase mb-2">
            Nuestra Colección
          </p>
          <h2 className="text-3xl md:text-5xl font-black text-white">
            Selección{" "}
            <span className="bg-gradient-to-r from-amber-400 to-orange-400 bg-clip-text text-transparent">
              Premium
            </span>
          </h2>
        </div>

        <div className="grid grid-cols-3 md:grid-cols-6 gap-2 md:gap-3 w-full max-w-3xl">
          {CATALOG.map((p, i) => (
            <motion.div
              key={i}
              className="group relative rounded-xl overflow-hidden cursor-pointer aspect-square shadow-lg"
              initial={{ opacity: 0, scale: 0.8, y: 20 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              transition={{ delay: i * 0.07, duration: 0.45, ease: "easeOut" }}
              whileHover={{ scale: 1.07, zIndex: 10 }}
            >
              <img
                src={p.img}
                alt={p.name}
                className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/10 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex flex-col justify-end p-2">
                <p className="text-white text-[11px] font-bold leading-tight">{p.name}</p>
                <p className="text-amber-400 text-[11px] font-semibold">{p.price}</p>
              </div>
              <div className="absolute top-1.5 left-1.5">
                <span className="text-[8px] font-semibold text-amber-200 bg-black/55 backdrop-blur-sm px-1.5 py-0.5 rounded-full">
                  {p.tag}
                </span>
              </div>
            </motion.div>
          ))}
        </div>

        <motion.div
          className="flex flex-col sm:flex-row items-center gap-4 mt-7"
          style={{ opacity: ctaOp }}
        >
          <ShimmerButton
            background="rgba(245,158,11,0.95)"
            shimmerColor="#fff8e1"
            className="text-sm md:text-base font-bold px-8 py-4"
          >
            Ver catálogo completo
            <ArrowRight className="ml-2 h-4 w-4" />
          </ShimmerButton>
          <button className="text-white/55 hover:text-white text-sm font-medium transition-colors">
            Conocer más →
          </button>
        </motion.div>
      </motion.div>

      {/* ── SCROLL HINT (aparece al final) ────────────────────────── */}
      <motion.div
        className="absolute bottom-10 left-1/2 -translate-x-1/2 z-50 flex flex-col items-center gap-2"
        style={{ opacity: hintOp }}
      >
        <span className="text-white/35 text-[10px] tracking-[0.35em] uppercase">
          Explorar
        </span>
        <motion.div
          animate={{ y: [0, 8, 0] }}
          transition={{ duration: 1.5, repeat: Infinity, ease: "easeInOut" }}
        >
          <ChevronDown className="h-5 w-5 text-amber-400/60" />
        </motion.div>
      </motion.div>

      {/* ── SKIP INTRO ────────────────────────────────────────────── */}
      <motion.button
        onClick={skipIntro}
        className="absolute top-20 right-6 z-50 text-white/25 hover:text-white/60 text-xs tracking-widest uppercase transition-colors flex items-center gap-1.5"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1.5 }}
      >
        Skip
        <span className="text-[10px] opacity-60">▶▶</span>
      </motion.button>
    </section>
  );
}

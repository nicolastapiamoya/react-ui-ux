"use client";
import { motion } from "motion/react";
import { Share2, MessageCircle, Globe, Play } from "lucide-react";

export function Footer() {
  return (
    <footer className="bg-[#080604] border-t border-white/5 py-16">
      <div className="container mx-auto px-6">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-12 mb-12">
          <div className="col-span-1 md:col-span-2">
            <div className="flex items-center gap-2 mb-4">
              <div className="w-8 h-8 rounded-lg bg-gradient-to-br from-amber-400 to-orange-500 flex items-center justify-center">
                <span className="text-sm font-black text-white">N</span>
              </div>
              <span className="text-white font-black text-xl tracking-tight">
                Nutri<span className="text-amber-400">Sel</span>
              </span>
            </div>
            <p className="text-white/40 text-sm leading-relaxed max-w-sm">
              Llevamos la mejor selección de frutos secos del mundo directamente
              a tu mesa. Calidad premium, origen certificado, sabor auténtico.
            </p>
            <div className="flex gap-4 mt-6">
              {[Share2, MessageCircle, Globe, Play].map((Icon, i) => (
                <a
                  key={i}
                  href="#"
                  className="w-9 h-9 rounded-xl bg-white/5 border border-white/10 flex items-center justify-center text-white/40 hover:text-amber-400 hover:border-amber-400/30 transition-all"
                >
                  <Icon className="h-4 w-4" />
                </a>
              ))}
            </div>
          </div>

          <div>
            <h4 className="text-white font-semibold mb-4">Productos</h4>
            <ul className="space-y-2">
              {["Almendras", "Nueces", "Pistachos", "Anacardos", "Mix Premium", "Avellanas"].map((item) => (
                <li key={item}>
                  <a href="#" className="text-white/40 hover:text-white text-sm transition-colors">
                    {item}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h4 className="text-white font-semibold mb-4">Empresa</h4>
            <ul className="space-y-2">
              {["Sobre nosotros", "Sostenibilidad", "Blog", "Prensa", "Contacto", "Trabaja con nosotros"].map((item) => (
                <li key={item}>
                  <a href="#" className="text-white/40 hover:text-white text-sm transition-colors">
                    {item}
                  </a>
                </li>
              ))}
            </ul>
          </div>
        </div>

        <div className="border-t border-white/5 pt-8 flex flex-col md:flex-row items-center justify-between gap-4">
          <p className="text-white/30 text-sm">
            © 2025 NutriSel. Todos los derechos reservados.
          </p>
          <div className="flex gap-6">
            {["Privacidad", "Términos", "Cookies"].map((item) => (
              <a key={item} href="#" className="text-white/30 hover:text-white/60 text-sm transition-colors">
                {item}
              </a>
            ))}
          </div>
        </div>
      </div>
    </footer>
  );
}

import { motion } from "framer-motion";
import { Users } from "lucide-react";
import { LogoMark } from "./Logo";

export const Credits = () => (
  <section id="chi-siamo" data-testid="credits-section" className="relative py-24 sm:py-32 overflow-hidden border-t border-white/10">
    <div className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 w-[700px] h-[700px] rounded-full bg-rose-600/10 blur-[140px]" />
    <div className="relative mx-auto max-w-7xl px-5 sm:px-8 text-center">
      <motion.div initial={{ opacity: 0, scale: 0.8 }} whileInView={{ opacity: 1, scale: 1 }} viewport={{ once: true, amount: 0.15 }} transition={{ duration: 0.9 }}
        className="mx-auto w-20 h-20 rounded-full border border-rose-500/40 bg-rose-500/10 grid place-items-center">
        <Users className="w-8 h-8 text-rose-400" />
      </motion.div>
      <p className="mt-8 font-mono-d text-xs uppercase tracking-[0.3em] text-rose-400">Un progetto ideato e realizzato da</p>
      <h2 className="mt-6 font-serif-d leading-[0.95] tracking-tight text-5xl sm:text-7xl lg:text-8xl" data-testid="credits-group-name">
        <motion.span className="block overflow-hidden pb-2" initial="hidden" whileInView="show" viewport={{ once: true, amount: 0.1 }}>
          <motion.span className="block text-zinc-100" variants={{ hidden: { y: "100%" }, show: { y: "0%" } }} transition={{ duration: 1.1, ease: [0.22, 1, 0.36, 1] }}>
            gruppo <span className="italic text-rose-500">Rinascita</span> Donna
          </motion.span>
        </motion.span>
      </h2>
      <motion.div initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true, amount: 0.15 }} transition={{ duration: 0.8, delay: 0.3 }}
        className="mt-8 inline-flex items-center gap-3 rounded-full border border-white/15 bg-white/[0.04] px-6 py-3" data-testid="credits-class">
        <LogoMark className="w-6 h-6 text-zinc-200" />
        <span className="font-mono-d text-sm tracking-[0.2em] text-zinc-100">4G TALETE</span>
      </motion.div>
      <p className="mt-8 mx-auto max-w-xl text-zinc-300 leading-relaxed">Perché riconoscere i segnali è il primo passo per uscirne. E nessuna dovrebbe farlo da sola.</p>
    </div>
  </section>
);

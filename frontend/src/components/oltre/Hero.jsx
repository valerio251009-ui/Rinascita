import { useRef } from "react";
import { motion, useScroll, useTransform } from "framer-motion";
import { ArrowDownRight, MessageCircleHeart, ShieldCheck } from "lucide-react";
import { scrollToId } from "./Logo";

const LINES = [
  { t: "Non è amore", c: "text-zinc-100" },
  { t: "se ti fa sentire", c: "italic text-zinc-300" },
  { t: "piccola.", c: "text-rose-500" },
];
const ease = [0.22, 1, 0.36, 1];

const HeroImage = ({ y, scale, rotate }) => (
  <motion.div style={{ y, rotate }} className="relative w-full h-full">
    <motion.div
      initial={{ clipPath: "inset(100% 0% 0% 0% round 999px 999px 24px 24px)" }}
      animate={{ clipPath: "inset(0% 0% 0% 0% round 999px 999px 24px 24px)" }}
      transition={{ duration: 1.6, delay: 0.5, ease }}
      className="absolute inset-0 overflow-hidden"
    >
      <motion.img style={{ scale }} src="/img/hero.jpg" alt="Ritratto di donna con sguardo determinato"
        className="w-full h-full object-cover grayscale contrast-125" />
      <div className="absolute inset-0 bg-gradient-to-t from-zinc-950 via-zinc-950/10 to-rose-900/20 mix-blend-multiply" />
    </motion.div>
  </motion.div>
);

export const Hero = () => {
  const ref = useRef(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start start", "end start"] });
  const y = useTransform(scrollYProgress, [0, 1], [0, 140]);
  const scale = useTransform(scrollYProgress, [0, 1], [1.05, 1.25]);
  const rotate = useTransform(scrollYProgress, [0, 1], [0, -3]);
  const textY = useTransform(scrollYProgress, [0, 1], [0, -80]);

  return (
    <section id="top" ref={ref} data-testid="hero-section" className="relative min-h-[100svh] overflow-hidden pt-28 pb-16">
      <div className="absolute -top-40 -left-40 w-[600px] h-[600px] rounded-full bg-rose-600/10 blur-[120px]" />
      <div className="relative mx-auto max-w-7xl px-5 sm:px-8 grid lg:grid-cols-12 gap-10 items-center">
        <motion.div style={{ y: textY }} className="lg:col-span-7 relative z-10">
          <motion.div initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.3, duration: 0.8 }}
            className="inline-flex items-center gap-2 rounded-full border border-rose-500/30 bg-rose-500/10 px-3 py-1.5 font-mono-d text-xs text-rose-200"
            data-testid="hero-status-pill">
            <span className="relative flex h-2 w-2"><span className="absolute inset-0 rounded-full bg-rose-400 pulse-ring" /><span className="relative h-2 w-2 rounded-full bg-rose-400" /></span>
            1522 · antiviolenza · gratuito h24
          </motion.div>
          <h1 className="mt-8 font-serif-d font-medium leading-[0.95] tracking-tight text-[3.3rem] sm:text-7xl lg:text-[6.6rem]" data-testid="hero-title">
            {LINES.map((l, i) => (
              <span key={l.t} className="block overflow-hidden pb-2">
                <motion.span className={`block ${l.c}`} initial={{ y: "110%" }} animate={{ y: "0%" }}
                  transition={{ duration: 1.2, delay: 0.35 + i * 0.16, ease }}>{l.t}</motion.span>
              </span>
            ))}
          </h1>
          <motion.p initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 1.1, duration: 0.9 }}
            className="mt-8 max-w-xl text-base md:text-lg text-zinc-300 leading-relaxed">
            Il controllo non arriva mai tutto insieme. Arriva a piccoli passi, travestito da attenzione.
            Impara a riconoscere i campanelli d'allarme di una relazione tossica — e scopri che una via d'uscita esiste.
          </motion.p>
          <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 1.3, duration: 0.9 }}
            className="mt-10 flex flex-wrap gap-3">
            <button data-testid="hero-cta-signs" onClick={() => scrollToId("segnali")}
              className="group flex items-center gap-3 rounded-full bg-zinc-100 text-zinc-950 px-6 py-4 font-semibold hover:bg-white transition-colors">
              Riconosci i segnali
              <ArrowDownRight className="w-5 h-5 group-hover:rotate-[-45deg] transition-transform duration-300" />
            </button>
            <button data-testid="hero-cta-chat" onClick={() => scrollToId("voce")}
              className="flex items-center gap-3 rounded-full border border-white/15 px-6 py-4 text-zinc-100 hover:border-rose-400/60 hover:bg-rose-500/10 transition-colors">
              <MessageCircleHeart className="w-5 h-5 text-rose-400" /> Parla in anonimo
            </button>
          </motion.div>
          <motion.button initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 1.6, duration: 0.9 }}
            onClick={() => scrollToId("chi-siamo")} data-testid="hero-credits"
            className="mt-10 flex items-center gap-3 text-left group">
            <span className="h-px w-10 bg-rose-500" />
            <span className="text-sm text-zinc-300">Un progetto del <strong className="text-zinc-100 font-semibold group-hover:text-rose-300 transition-colors">gruppo Rinascita Donna - 4G Talete</strong></span>
          </motion.button>
        </motion.div>

        <div className="lg:col-span-5 relative h-[440px] sm:h-[560px] lg:h-[680px]">
          <HeroImage y={y} scale={scale} rotate={rotate} />
          <motion.div initial={{ opacity: 0, x: 30 }} animate={{ opacity: 1, x: 0 }} transition={{ delay: 1.6, duration: 0.9, ease }}
            className="absolute -left-2 sm:-left-10 bottom-10 max-w-[260px] rounded-2xl border border-white/10 bg-zinc-950/80 backdrop-blur-xl p-4">
            <ShieldCheck className="w-5 h-5 text-rose-400" />
            <p className="mt-2 font-serif-d text-xl leading-tight text-zinc-100">1 donna su 3 ha subito violenza nella vita.</p>
            <p className="mt-1 font-mono-d text-xs text-zinc-400">Fonte: ISTAT</p>
          </motion.div>
          <motion.svg initial={{ rotate: 0 }} animate={{ rotate: 360 }} transition={{ duration: 30, repeat: Infinity, ease: "linear" }}
            viewBox="0 0 200 200" className="absolute -top-6 right-0 sm:-right-6 w-28 h-28 sm:w-36 sm:h-36" aria-hidden="true">
            <defs><path id="circ" d="M100,100 m-80,0 a80,80 0 1,1 160,0 a80,80 0 1,1 -160,0" /></defs>
            <text className="font-mono-d" fontSize="15" fill="#f4f4f5" letterSpacing="5">
              <textPath href="#circ">NON SEI SOLA · NON È COLPA TUA · </textPath>
            </text>
            <circle cx="100" cy="100" r="8" fill="#f43f5e" />
          </motion.svg>
        </div>
      </div>
    </section>
  );
};

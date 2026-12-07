import { useEffect, useState } from "react";
import { motion } from "framer-motion";
import { CYCLE } from "./data";
import { Eyebrow } from "./Logo";
import { Reveal, SectionHead } from "./Reveal";

const POS = [[50, 6], [87, 50], [50, 94], [13, 50]];

const Wheel = ({ active, setActive }) => (
  <div className="relative aspect-square w-full max-w-[460px] mx-auto">
    <svg viewBox="0 0 100 100" className="absolute inset-0 w-full h-full" aria-hidden="true">
      <circle cx="50" cy="50" r="44" fill="none" stroke="rgba(255,255,255,0.1)" strokeWidth="0.4" strokeDasharray="1 1.5" />
      <motion.circle cx="50" cy="50" r="44" fill="none" stroke="#f43f5e" strokeWidth="0.8" strokeLinecap="round"
        pathLength={1} transform="rotate(-90 50 50)" animate={{ pathLength: (active + 1) / 4 }} transition={{ duration: 0.8 }} />
    </svg>
    <motion.div animate={{ rotate: active * 90 }} transition={{ duration: 1, ease: [0.22, 1, 0.36, 1] }}
      className="absolute inset-[30%] rounded-full border border-rose-500/30 bg-rose-500/5 grid place-items-center">
      <div className="w-3 h-3 rounded-full bg-rose-500 -translate-y-[300%]" />
    </motion.div>
    <div className="absolute inset-0 grid place-items-center pointer-events-none">
      <span className="font-serif-d text-6xl text-zinc-100">{CYCLE[active].n}</span>
    </div>
    {CYCLE.map((c, i) => (
      <button key={c.n} data-testid={`cycle-node-${i}`} onClick={() => setActive(i)}
        style={{ left: `${POS[i][0]}%`, top: `${POS[i][1]}%` }}
        className={`absolute -translate-x-1/2 -translate-y-1/2 rounded-full px-2.5 sm:px-4 py-2 text-[11px] sm:text-sm font-semibold border transition-colors duration-300 whitespace-nowrap ${active === i ? "bg-rose-500 border-rose-400 text-white" : "bg-zinc-950 border-white/15 text-zinc-300 hover:border-rose-400/60"}`}>
        {c.title}
      </button>
    ))}
  </div>
);

export const Cycle = () => {
  const [active, setActive] = useState(0);
  const [paused, setPaused] = useState(false);
  useEffect(() => {
    if (paused) return undefined;
    const t = setInterval(() => setActive((a) => (a + 1) % 4), 4200);
    return () => clearInterval(t);
  }, [paused]);
  const pick = (i) => { setPaused(true); setActive(i); };

  return (
    <section id="ciclo" data-testid="cycle-section" className="relative py-24 sm:py-32 bg-[#0c0c0e] border-y border-white/10 overflow-hidden">
      <div className="mx-auto max-w-7xl px-5 sm:px-8 grid lg:grid-cols-2 gap-16 items-center">
        <div>
          <SectionHead eyebrow={<Eyebrow n="02">Il ciclo della violenza</Eyebrow>}
            title={<>Perché è così difficile <span className="italic text-rose-500">andarsene?</span></>}
            text="La psicologa Lenore Walker ha descritto un ciclo che si ripete: dopo ogni esplosione arriva il pentimento, che riaccende la speranza. Riconoscere il ciclo è il primo passo per spezzarlo." />
          <Reveal delay={0.15} className="mt-10 space-y-3">
            {CYCLE.map((c, i) => (
              <button key={c.n} data-testid={`cycle-step-${i}`} onClick={() => pick(i)}
                className={`w-full text-left rounded-2xl border p-5 transition-colors duration-300 ${active === i ? "border-rose-500/50 bg-rose-500/10" : "border-white/10 hover:border-white/25"}`}>
                <div className="flex items-baseline gap-4">
                  <span className="font-mono-d text-xs text-rose-400">{c.n}</span>
                  <span className="font-serif-d text-2xl text-zinc-100">{c.title}</span>
                </div>
                <motion.div initial={false} animate={{ height: active === i ? "auto" : 0, opacity: active === i ? 1 : 0 }} className="overflow-hidden">
                  <p className="pt-3 pl-9 text-sm text-zinc-300 leading-relaxed">{c.desc}</p>
                </motion.div>
              </button>
            ))}
          </Reveal>
        </div>
        <Reveal delay={0.2}><Wheel active={active} setActive={pick} /></Reveal>
      </div>
    </section>
  );
};

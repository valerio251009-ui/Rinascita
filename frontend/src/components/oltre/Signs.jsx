import { motion } from "framer-motion";
import { AlertTriangle } from "lucide-react";
import { SIGNS, MORE_FLAGS } from "./data";
import { Eyebrow } from "./Logo";
import { Reveal, SectionHead } from "./Reveal";

const SignCard = ({ s, i }) => {
  const Icon = s.icon;
  return (
    <Reveal delay={(i % 3) * 0.08} className={`${s.span} col-span-1`}>
      <motion.article whileHover={{ y: -6 }} transition={{ type: "spring", stiffness: 300, damping: 22 }}
        data-testid={`sign-card-${s.id}`}
        className="group relative h-full min-h-[300px] overflow-hidden rounded-3xl border border-white/10 bg-[#121215] p-7 sm:p-9 flex flex-col hover:border-rose-500/40 transition-colors">
        {s.img && (
          <>
            <img src={s.img} alt="" className="absolute inset-y-0 right-0 w-1/2 h-full object-cover grayscale opacity-40 group-hover:opacity-60 group-hover:scale-105 transition-[opacity,transform] duration-700" />
            <div className="absolute inset-0 bg-gradient-to-r from-[#121215] via-[#121215]/90 to-transparent" />
          </>
        )}
        <div className="absolute -right-10 -bottom-10 w-40 h-40 rounded-full bg-rose-500/0 group-hover:bg-rose-500/15 blur-3xl transition-colors duration-700" />
        <div className="relative flex items-start justify-between">
          <div className="w-14 h-14 rounded-2xl border border-rose-500/30 bg-rose-500/10 grid place-items-center group-hover:bg-rose-500 group-hover:rotate-[-8deg] transition-[background-color,transform] duration-500">
            <Icon className="w-6 h-6 text-rose-400 group-hover:text-white transition-colors" />
          </div>
          <span className="font-mono-d text-xs uppercase tracking-[0.2em] text-zinc-400">{String(i + 1).padStart(2, "0")} · {s.tag}</span>
        </div>
        <h3 className="relative mt-8 font-serif-d text-3xl sm:text-4xl text-zinc-100">{s.title}</h3>
        <div className="relative mt-auto pt-6 space-y-4 max-w-md">
          <p className="font-serif-d italic text-xl text-zinc-200 leading-snug">{s.says}</p>
          <div className="h-px w-full bg-gradient-to-r from-rose-500/60 to-transparent origin-left scale-x-50 group-hover:scale-x-100 transition-transform duration-700" />
          <p className="text-sm text-zinc-300 leading-relaxed"><span className="text-rose-400 font-semibold">In realtà: </span>{s.means}</p>
        </div>
      </motion.article>
    </Reveal>
  );
};

export const Signs = () => (
  <section id="segnali" data-testid="signs-section" className="relative py-24 sm:py-32">
    <div className="mx-auto max-w-7xl px-5 sm:px-8">
      <div className="grid lg:grid-cols-12 gap-10 items-end">
        <div className="lg:col-span-8">
          <SectionHead eyebrow={<Eyebrow n="01">Campanelli d'allarme</Eyebrow>}
            title={<>Quello che ti dice. <span className="italic text-rose-500">Quello che significa.</span></>}
            text="Una relazione tossica raramente inizia con la violenza. Inizia con frasi che sembrano amore. Ecco i segnali da non ignorare." />
        </div>
        <Reveal className="lg:col-span-4" delay={0.2}>
          <div className="flex items-start gap-3 rounded-2xl border border-amber-400/20 bg-amber-400/5 p-5">
            <AlertTriangle className="w-5 h-5 text-amber-300 shrink-0 mt-0.5" />
            <p className="text-sm text-zinc-300">Basta <strong className="text-zinc-100">un solo segnale ripetuto nel tempo</strong> per meritare attenzione. Non serve un livido per chiamarla violenza.</p>
          </div>
        </Reveal>
      </div>
      <div className="mt-16 grid grid-cols-1 lg:grid-cols-12 gap-4 sm:gap-5">
        {SIGNS.map((s, i) => <SignCard key={s.id} s={s} i={i} />)}
      </div>
      <Reveal className="mt-16">
        <p className="font-mono-d text-xs uppercase tracking-[0.25em] text-zinc-400 mb-5">Altri segnali da riconoscere</p>
        <div className="flex flex-wrap gap-2.5" data-testid="more-flags">
          {MORE_FLAGS.map((f) => (
            <span key={f} className="rounded-full border border-white/10 bg-white/[0.03] px-4 py-2 text-sm text-zinc-200 hover:border-rose-500/50 hover:bg-rose-500/10 hover:text-white transition-colors cursor-default">
              <span className="text-rose-500 mr-2">●</span>{f}
            </span>
          ))}
        </div>
      </Reveal>
    </div>
  </section>
);

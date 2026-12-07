import { motion } from "framer-motion";
import { Phone, Siren, MapPin, MessageSquare, EyeOff, History, Smartphone, ArrowUpRight, ChefHat } from "lucide-react";
import { Eyebrow, scrollToId } from "./Logo";
import { Reveal, SectionHead } from "./Reveal";

const TIPS = [
  [History, "Cancella la cronologia", "Dopo la visita elimina cronologia e cookie, o usa la navigazione in incognito."],
  [Smartphone, "Telefono condiviso?", "Controlla le chiamate recenti e le app di localizzazione che potrebbero tracciarti."],
  [EyeOff, "Uscita rapida", "Premi ESC o il pulsante rosso: il sito si chiude e si apre una pagina neutra."],
  [ChefHat, "Modalità discreta", "Il pulsante «Modalità discreta» copre tutto con una pagina di ricette. Per tornare, tocca due volte il titolo «La Cucina di Casa»."],
];

const Big1522 = () => (
  <motion.div whileHover={{ scale: 1.01 }} className="relative lg:col-span-7 overflow-hidden rounded-[2rem] bg-rose-600 p-8 sm:p-12 min-h-[380px] flex flex-col" data-testid="helpline-1522">
    <span className="absolute -right-6 -bottom-16 font-serif-d text-[13rem] sm:text-[18rem] leading-none text-rose-500/60 select-none">1522</span>
    <p className="relative font-mono-d text-xs uppercase tracking-[0.25em] text-rose-100">Numero antiviolenza e stalking</p>
    <h3 className="relative mt-4 font-serif-d text-7xl sm:text-8xl text-white">1522</h3>
    <p className="relative mt-4 max-w-sm text-rose-50">Gratuito, attivo 24 ore su 24, anonimo e multilingue. Risponde un'operatrice specializzata.</p>
    <div className="relative mt-auto pt-8 flex flex-wrap gap-3">
      <a href="tel:1522" data-testid="emergency-call-1522" className="flex items-center gap-2 rounded-full bg-white text-rose-700 px-6 py-3 font-semibold hover:bg-rose-50 transition-colors"><Phone className="w-4 h-4" />Chiama ora</a>
      <a href="https://www.1522.eu" target="_blank" rel="noopener noreferrer" data-testid="emergency-chat-1522" className="flex items-center gap-2 rounded-full border border-white/50 text-white px-6 py-3 hover:bg-white/10 transition-colors"><MessageSquare className="w-4 h-4" />Chat 1522.eu</a>
    </div>
  </motion.div>
);

const Card112 = () => (
  <motion.a whileHover={{ y: -4 }} href="tel:112" data-testid="emergency-call-112"
    className="rounded-[2rem] border border-white/10 bg-[#121215] p-8 flex flex-col hover:border-rose-500/40 transition-colors">
    <Siren className="w-8 h-8 text-rose-400" />
    <h3 className="mt-6 font-serif-d text-6xl text-zinc-100">112</h3>
    <p className="mt-2 text-sm text-zinc-300">Numero unico di emergenza. Se sei in pericolo <strong className="text-white">adesso</strong>, chiama subito.</p>
    <span className="mt-6 inline-flex items-center gap-1 text-sm text-rose-400">Chiama il 112 <ArrowUpRight className="w-4 h-4" /></span>
  </motion.a>
);

const CardCAV = () => (
  <motion.button whileHover={{ y: -4 }} onClick={() => scrollToId("centri")} data-testid="cav-link"
    className="relative text-left overflow-hidden rounded-[2rem] border border-white/10 p-8 flex flex-col min-h-[220px] group">
    <img src="/img/resolve.jpg" alt="" className="absolute inset-0 w-full h-full object-cover grayscale opacity-30 group-hover:opacity-45 group-hover:scale-105 transition-[opacity,transform] duration-700" />
    <div className="absolute inset-0 bg-gradient-to-t from-zinc-950 to-zinc-950/40" />
    <MapPin className="relative w-8 h-8 text-rose-400" />
    <h3 className="relative mt-auto font-serif-d text-3xl text-zinc-100">Centri Antiviolenza</h3>
    <p className="relative mt-2 text-sm text-zinc-300">Cerca il centro più vicino per regione o città. Accoglienza gratuita e riservata.</p>
    <span className="relative mt-4 inline-flex items-center gap-1 text-sm text-rose-400">Cerca un centro <ArrowUpRight className="w-4 h-4" /></span>
  </motion.button>
);

export const Helplines = () => (
  <section id="aiuto" data-testid="helplines-section" className="relative py-24 sm:py-32 bg-[#0c0c0e] border-t border-white/10">
    <div className="mx-auto max-w-7xl px-5 sm:px-8">
      <SectionHead eyebrow={<Eyebrow n="06">Numeri utili</Eyebrow>}
        title={<>Chiedere aiuto <span className="italic text-rose-500">è un atto di coraggio.</span></>}
        text="Non devi essere sicura al cento per cento per chiamare. Puoi chiamare anche solo per capire, o per un'amica." />
      <Reveal delay={0.1} className="mt-14 grid lg:grid-cols-12 gap-5">
        <Big1522 />
        <div className="lg:col-span-5 grid gap-5"><Card112 /><CardCAV /></div>
      </Reveal>
      <div className="mt-16 grid md:grid-cols-2 lg:grid-cols-4 gap-5">
        {TIPS.map(([Icon, t, d], i) => (
          <Reveal key={t} delay={i * 0.1}>
            <div className="h-full rounded-2xl border border-white/10 p-6" data-testid={`safety-tip-${i}`}>
              <Icon className="w-5 h-5 text-rose-400" />
              <h4 className="mt-4 font-semibold text-zinc-100">{t}</h4>
              <p className="mt-2 text-sm text-zinc-300 leading-relaxed">{d}</p>
            </div>
          </Reveal>
        ))}
      </div>
    </div>
  </section>
);

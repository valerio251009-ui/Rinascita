import { motion } from "framer-motion";
import { Quote } from "lucide-react";
import { STORIES } from "./data";
import { Eyebrow } from "./Logo";
import { Reveal, SectionHead } from "./Reveal";
import { StoryForm } from "./StoryForm";
import { CommunityStories } from "./CommunityStories";

const StoryCard = ({ s, i }) => (
  <Reveal delay={i * 0.12} className={i === 1 ? "md:mt-20" : ""}>
    <motion.article whileHover={{ y: -8 }} transition={{ type: "spring", stiffness: 260, damping: 22 }}
      data-testid={`story-card-${i}`} className="group">
      <div className="relative aspect-[4/5] overflow-hidden rounded-t-full rounded-b-3xl border border-white/10">
        <img src={s.img} alt={s.name} className="w-full h-full object-cover grayscale contrast-110 group-hover:grayscale-0 group-hover:scale-105 transition-[filter,transform] duration-1000" />
        <div className="absolute inset-0 bg-gradient-to-t from-zinc-950 via-zinc-950/30 to-transparent" />
        <Quote className="absolute top-14 left-1/2 -translate-x-1/2 w-10 h-10 text-rose-500" />
        <div className="absolute bottom-0 p-6">
          <h3 className="font-serif-d text-2xl sm:text-3xl text-zinc-100 leading-tight">{s.title}</h3>
        </div>
      </div>
      <p className="mt-6 font-serif-d italic text-lg text-zinc-300 leading-relaxed">{s.quote}</p>
      <p className="mt-4 font-mono-d text-xs uppercase tracking-[0.2em] text-rose-400">{s.name} · {s.city}</p>
    </motion.article>
  </Reveal>
);

export const Stories = () => (
  <section id="storie" data-testid="stories-section" className="relative py-24 sm:py-32 bg-[#0c0c0e] border-y border-white/10">
    <div className="mx-auto max-w-7xl px-5 sm:px-8">
      <SectionHead eyebrow={<Eyebrow n="04">Voci di rinascita</Eyebrow>}
        title={<>Ce l'hanno fatta. <span className="italic text-rose-500">Anche tu puoi.</span></>}
        text="Storie esemplificative, ispirate a percorsi reali di uscita dalla violenza. Nomi e dettagli sono di fantasia per tutelare la riservatezza.">
        <div className="mt-8 flex flex-wrap items-center gap-4">
          <StoryForm />
          <span className="text-sm text-zinc-400">Anonima · pubblicata solo dopo revisione</span>
        </div>
      </SectionHead>
      <div className="mt-16 grid md:grid-cols-3 gap-10">
        {STORIES.map((s, i) => <StoryCard key={s.name} s={s} i={i} />)}
      </div>
      <CommunityStories />
    </div>
  </section>
);

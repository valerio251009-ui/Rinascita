import { Fragment } from "react";

const PHRASES = ["Non sei sola", "Il silenzio non protegge", "Riconoscere è rinascere", "1522 chiama gratis", "Non è gelosia, è controllo", "Meriti rispetto"];

const Row = ({ reverse, outline }) => (
  <div className="flex w-max overflow-hidden">
    <div className={`marquee-track flex shrink-0 items-center gap-10 pr-10 ${reverse ? "reverse" : ""}`}>
      {[...PHRASES, ...PHRASES].map((p, i) => (
        <Fragment key={i}>
          <span className={`font-serif-d italic text-5xl sm:text-7xl whitespace-nowrap ${outline ? "outline-text" : "text-zinc-100"}`}>{p}</span>
          <svg viewBox="0 0 24 24" className="w-6 h-6 sm:w-8 sm:h-8 shrink-0 text-rose-500" fill="currentColor" aria-hidden="true">
            <path d="M12 0l2.6 9.4L24 12l-9.4 2.6L12 24l-2.6-9.4L0 12l9.4-2.6z" />
          </svg>
        </Fragment>
      ))}
    </div>
  </div>
);

export const Marquee = () => (
  <section data-testid="editorial-marquee" className="relative py-14 border-y border-white/10 bg-[#0c0c0e] overflow-hidden space-y-4">
    <Row />
    <Row reverse outline />
  </section>
);

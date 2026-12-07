import { useEffect, useMemo, useState } from "react";
import { ItalyMap } from "./ItalyMap";
import { Search, MapPin, Phone, Mail, Globe } from "lucide-react";
import { Eyebrow } from "./Logo";
import { Reveal, SectionHead } from "./Reveal";

const API = `${process.env.REACT_APP_BACKEND_URL}/api`;
const telOf = (p) => (p.match(/\d[\d\s/.]{5,}\d/)?.[0] || "").replace(/[^\d]/g, "").slice(0, 11);

const CenterCard = ({ c, i }) => (
  <article data-testid={`centro-card-${i}`} className="group rounded-3xl border border-white/10 bg-[#121215] p-6 flex flex-col hover:border-rose-500/40 transition-colors">
    <p className="font-mono-d text-xs uppercase tracking-[0.2em] text-rose-400">{c.city} · {c.region}</p>
    <h3 className="mt-3 font-serif-d text-2xl leading-tight text-zinc-100">{c.name}</h3>
    {c.address && (
      <a href={`https://www.google.com/maps/search/${encodeURIComponent(c.address)}`} target="_blank" rel="noopener noreferrer"
        className="mt-4 flex gap-2 text-sm text-zinc-300 hover:text-white"><MapPin className="w-4 h-4 mt-0.5 shrink-0 text-rose-400" />{c.address}</a>
    )}
    <div className="mt-4 space-y-1.5">
      {(c.phones || []).map((p) => (
        <a key={p} href={`tel:${telOf(p)}`} className="flex gap-2 text-sm text-zinc-200 hover:text-rose-300"><Phone className="w-4 h-4 mt-0.5 shrink-0 text-rose-400" />{p}</a>
      ))}
    </div>
    <div className="mt-auto pt-5 flex flex-wrap gap-2">
      {c.email && <a href={`mailto:${c.email}`} className="flex items-center gap-1.5 rounded-full border border-white/10 px-3 py-1.5 text-xs text-zinc-300 hover:border-rose-400/60 hover:text-white transition-colors"><Mail className="w-3.5 h-3.5" />{c.email}</a>}
      {c.website && <a href={c.website} target="_blank" rel="noopener noreferrer" className="flex items-center gap-1.5 rounded-full border border-white/10 px-3 py-1.5 text-xs text-zinc-300 hover:border-rose-400/60 hover:text-white transition-colors"><Globe className="w-3.5 h-3.5" />Sito web</a>}
    </div>
  </article>
);

export const Centers = () => {
  const [region, setRegion] = useState("");
  const [q, setQ] = useState("");
  const [all, setAll] = useState({ regions: [], items: [] });
  const [error, setError] = useState(false);

  useEffect(() => {
    fetch(`${API}/centri`)
      .then((r) => r.json())
      .then((d) => setAll({ regions: Array.isArray(d?.regions) ? d.regions : [], items: Array.isArray(d?.items) ? d.items : [] }))
      .catch(() => setError(true));
  }, []);

  const counts = useMemo(() => all.items.reduce((a, c) => ({ ...a, [c.region]: (a[c.region] || 0) + 1 }), {}), [all.items]);
  const data = useMemo(() => {
    const ql = q.trim().toLowerCase();
    const items = all.items.filter((c) => (!region || c.region === region) && (!ql || `${c.city} ${c.address} ${c.name}`.toLowerCase().includes(ql)));
    return { regions: all.regions, items };
  }, [all, region, q]);

  return (
    <section id="centri" data-testid="centers-section" className="relative py-24 sm:py-32">
      <div className="mx-auto max-w-7xl px-5 sm:px-8">
        <SectionHead eyebrow={<Eyebrow n="07">Centri antiviolenza</Eyebrow>}
          title={<>Trova il centro <span className="italic text-rose-500">più vicino a te.</span></>}
          text="Accoglienza gratuita e riservata: colloqui, supporto psicologico e legale, case rifugio. Tocca una regione sulla mappa oppure cerca per città." />
        <div className="mt-12 grid lg:grid-cols-12 gap-8 items-start">
        <Reveal delay={0.1} className="lg:col-span-5 lg:sticky lg:top-24">
          <ItalyMap counts={counts} region={region} onSelect={setRegion} />
        </Reveal>
        <div className="lg:col-span-7">
        <Reveal delay={0.1} className="grid sm:grid-cols-12 gap-3">
          <select data-testid="centri-region-select" value={region} onChange={(e) => setRegion(e.target.value)}
            className="sm:col-span-4 rounded-full bg-zinc-900 border border-white/10 px-5 py-4 text-sm text-zinc-100 focus:outline-none focus:border-rose-500/60">
            <option value="">Tutte le regioni</option>
            {data.regions.map((r) => <option key={r} value={r}>{r}</option>)}
          </select>
          <label className="sm:col-span-8 relative">
            <Search className="absolute left-5 top-1/2 -translate-y-1/2 w-4 h-4 text-zinc-400" />
            <input data-testid="centri-search-input" value={q} onChange={(e) => setQ(e.target.value)} placeholder="Cerca una città (es. Milano, Bari, Padova)…"
              className="w-full rounded-full bg-zinc-900 border border-white/10 pl-12 pr-5 py-4 text-sm text-zinc-100 placeholder:text-zinc-500 focus:outline-none focus:border-rose-500/60" />
          </label>
        </Reveal>
        <p className="mt-6 font-mono-d text-xs text-zinc-400" data-testid="centri-count">
          {error ? "Elenco non disponibile ora: chiama il 1522, ti indirizzano al centro più vicino." : `${data.items.length} risultati`}
        </p>
        <div data-lenis-prevent className="mt-6 grid md:grid-cols-2 gap-4 lg:max-h-[760px] lg:overflow-y-auto lg:pr-2">
          {data.items.map((c, i) => <CenterCard key={`${c.name}-${i}`} c={c} i={i} />)}
        </div>
        {!error && all.items.length > 0 && data.items.length === 0 && (
          <p className="mt-4 text-sm text-zinc-300" data-testid="centri-empty">Nessun centro della rete D.i.Re in elenco per questa ricerca. Chiama il <a href="tel:1522" className="text-rose-400 underline">1522</a>: ti indicano il centro più vicino, anche fuori rete.</p>
        )}
        </div>
        </div>
        <p className="mt-10 text-xs text-zinc-400 max-w-3xl">
          Fonte: elenco dei centri della rete <a href="https://www.direcontrolaviolenza.it/i-centri-antiviolenza/" target="_blank" rel="noopener noreferrer" className="text-rose-400 underline">D.i.Re – Donne in Rete contro la violenza</a>. I contatti possono cambiare: verifica sul sito ufficiale. Per l'elenco completo nazionale (anche centri fuori rete) chiama il 1522.
        </p>
      </div>
    </section>
  );
};

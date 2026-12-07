import { useState } from "react";
import { motion } from "framer-motion";
import { REGIONS, MAP_W, MAP_H } from "./italyPaths";

const fillOf = (sel, hov, n) => {
  if (sel) return "#f43f5e";
  if (hov) return n ? "rgba(244,63,94,0.45)" : "rgba(255,255,255,0.12)";
  return n ? "rgba(244,63,94,0.14)" : "rgba(255,255,255,0.04)";
};

export const ItalyMap = ({ counts, region, onSelect }) => {
  const [hover, setHover] = useState("");
  const label = hover || region;
  const n = counts[label] || 0;

  return (
    <div className="relative rounded-[2rem] border border-white/10 bg-[#121215] p-4 sm:p-6" data-testid="italy-map">
      <div className="flex items-start justify-between gap-4 min-h-[64px]">
        <div>
          <p className="font-mono-d text-xs uppercase tracking-[0.2em] text-zinc-400">{label ? "Regione" : "Tocca una regione"}</p>
          <p className="mt-1 font-serif-d text-3xl text-zinc-100" data-testid="map-region-label">{label || "Italia"}</p>
        </div>
        <p className="text-right font-mono-d text-xs text-rose-300" data-testid="map-region-count">
          {label ? (n ? `${n} ${n === 1 ? "centro" : "centri"}` : "Chiama il 1522") : `${Object.values(counts).reduce((a, b) => a + b, 0)} centri`}
        </p>
      </div>
      <svg viewBox={`0 0 ${MAP_W} ${MAP_H}`} className="w-full h-auto max-h-[620px] mt-2" role="img" aria-label="Mappa delle regioni italiane">
        {Object.entries(REGIONS).map(([name, r]) => (
          <motion.path key={name} d={r.d} data-testid={`map-region-${name.replace(/[^a-zA-Z]/g, "").toLowerCase()}`}
            initial={false}
            animate={{ fill: fillOf(region === name, hover === name, counts[name]) }}
            transition={{ duration: 0.3 }}
            stroke={region === name ? "#fda4af" : "rgba(244,244,245,0.35)"} strokeWidth={region === name ? 1.6 : 0.7} strokeLinejoin="round"
            className="cursor-pointer outline-none"
            onMouseEnter={() => setHover(name)} onMouseLeave={() => setHover("")}
            onClick={() => onSelect(region === name ? "" : name)} />
        ))}
        {Object.entries(REGIONS).map(([name, r]) => counts[name] ? (
          <g key={`d-${name}`} className="pointer-events-none">
            <circle cx={r.cx} cy={r.cy} r={region === name ? 13 : 10} fill={region === name ? "#09090b" : "#f43f5e"} />
            <text x={r.cx} y={r.cy + 4} textAnchor="middle" fontSize="11" fontWeight="700" fill={region === name ? "#fda4af" : "#fff"} className="font-mono-d">{counts[name]}</text>
          </g>
        ) : null)}
      </svg>
      <div className="mt-2 flex flex-wrap gap-4 text-xs text-zinc-400">
        <span className="flex items-center gap-2"><span className="w-3 h-3 rounded-full bg-rose-500" />Centri D.i.Re presenti</span>
        <span className="flex items-center gap-2"><span className="w-3 h-3 rounded-sm bg-white/10 border border-white/30" />Nessun centro in elenco: chiama il 1522</span>
      </div>
    </div>
  );
};

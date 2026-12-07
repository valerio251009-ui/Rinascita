import { useEffect, useState } from "react";
import { Quote } from "lucide-react";
import { Reveal } from "./Reveal";

const API = `${process.env.REACT_APP_BACKEND_URL}/api`;

export const CommunityStories = () => {
  const [items, setItems] = useState([]);
  useEffect(() => {
    fetch(`${API}/stories`).then((r) => r.json()).then((d) => setItems(Array.isArray(d) ? d : [])).catch(() => setItems([]));
  }, []);
  if (!items.length) return null;

  return (
    <div className="mt-24" data-testid="community-stories">
      <p className="font-mono-d text-xs uppercase tracking-[0.25em] text-zinc-400">Storie inviate dalle lettrici</p>
      <div className="mt-8 columns-1 md:columns-2 lg:columns-3 gap-5 [column-fill:_balance]">
        {items.map((s, i) => (
          <Reveal key={s.id} delay={(i % 3) * 0.08} className="mb-5 break-inside-avoid">
            <article data-testid={`community-story-${i}`} className="rounded-3xl border border-white/10 bg-[#121215] p-7">
              <Quote className="w-6 h-6 text-rose-500" />
              {s.title && <h3 className="mt-4 font-serif-d text-2xl text-zinc-100">{s.title}</h3>}
              <p className="mt-3 font-serif-d italic text-lg text-zinc-300 leading-relaxed whitespace-pre-line">{s.text}</p>
              <p className="mt-5 font-mono-d text-xs uppercase tracking-[0.2em] text-rose-400">
                Anonima{s.age ? ` · ${s.age} anni` : ""}{s.city ? ` · ${s.city}` : ""}
              </p>
            </article>
          </Reveal>
        ))}
      </div>
    </div>
  );
};

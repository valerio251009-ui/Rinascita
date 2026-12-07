import { motion } from "framer-motion";
import { Phone, RotateCcw, Siren, CheckCircle2, Printer } from "lucide-react";
import { CATEGORIES, QUESTIONS, LEVELS, STEPS, levelOf } from "./quizData";
import { scrollToId } from "./Logo";

const COLORS = { verde: "text-emerald-400 border-emerald-400/40", giallo: "text-amber-300 border-amber-300/40", arancio: "text-orange-400 border-orange-400/40", rosso: "text-rose-400 border-rose-400/50" };

const catScores = (answers) => Object.keys(CATEGORIES).map((c) => {
  const idx = QUESTIONS.map((q, i) => (q.c === c ? i : -1)).filter((i) => i >= 0);
  const s = idx.reduce((a, i) => a + (answers[i] || 0), 0);
  return { c, s, max: idx.length * 2 };
});

const CatBar = ({ c, s, max, i }) => (
  <div data-testid={`quiz-cat-${c}`}>
    <div className="flex justify-between text-sm"><span className="text-zinc-200">{CATEGORIES[c].label}</span><span className="font-mono-d text-xs text-zinc-400">{s}/{max}</span></div>
    <div className="mt-2 h-2 rounded-full bg-white/5 overflow-hidden">
      <motion.div initial={{ width: 0 }} animate={{ width: `${(s / max) * 100}%` }} transition={{ duration: 0.9, delay: 0.2 + i * 0.08 }}
        className={`h-full rounded-full ${c === "rischio" ? "bg-rose-500" : "bg-rose-400/70"}`} />
    </div>
  </div>
);

export const QuizResult = ({ answers, onReset }) => {
  const cats = catScores(answers);
  const total = cats.reduce((a, x) => a + x.s, 0);
  const danger = cats.find((x) => x.c === "rischio").s > 0;
  const level = levelOf(total, QUESTIONS.length * 2, danger);
  const L = LEVELS[level];
  const flagged = QUESTIONS.filter((_, i) => answers[i] > 0);
  const tips = cats.filter((x) => x.s > 0).sort((a, b) => b.s / b.max - a.s / a.max);

  return (
    <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} data-testid="quiz-result" className="space-y-10">
      {danger && (
        <div className="flex gap-4 rounded-2xl bg-rose-600 p-5 text-white" data-testid="quiz-danger-alert">
          <Siren className="w-6 h-6 shrink-0" />
          <div><p className="font-semibold">Hai indicato segnali di pericolo elevato.</p><p className="text-sm text-rose-50 mt-1">Se sei in pericolo adesso chiama il <a href="tel:112" className="underline font-semibold">112</a>. Per un piano di sicurezza, chiama il <a href="tel:1522" className="underline font-semibold">1522</a>.</p></div>
        </div>
      )}
      <div>
        <span className={`inline-block rounded-full border px-3 py-1 font-mono-d text-xs uppercase tracking-widest ${COLORS[level]}`} data-testid="quiz-result-level">Livello {level}</span>
        <h3 className="mt-5 font-serif-d text-4xl sm:text-5xl text-zinc-100">{L.title}</h3>
        <p className="mt-4 text-zinc-300 leading-relaxed">{L.text}</p>
      </div>
      <div className="space-y-4">
        <p className="font-mono-d text-xs uppercase tracking-[0.2em] text-zinc-400">Il tuo profilo per area</p>
        {cats.map((x, i) => <CatBar key={x.c} {...x} i={i} />)}
      </div>
      {flagged.length > 0 && (
        <div>
          <p className="font-mono-d text-xs uppercase tracking-[0.2em] text-zinc-400">Segnali che hai riconosciuto ({flagged.length})</p>
          <ul className="mt-4 space-y-2" data-testid="quiz-flagged-list">
            {flagged.map((q) => <li key={q.q} className="flex gap-3 text-sm text-zinc-300"><span className="text-rose-500 mt-0.5">●</span>{q.q}</li>)}
          </ul>
        </div>
      )}
      {tips.length > 0 && (
        <div className="grid gap-3">
          <p className="font-mono-d text-xs uppercase tracking-[0.2em] text-zinc-400">Cosa puoi fare, area per area</p>
          {tips.map((x) => (
            <div key={x.c} className="rounded-2xl border border-white/10 p-4">
              <p className="font-semibold text-zinc-100 text-sm">{CATEGORIES[x.c].label}</p>
              <p className="mt-1 text-sm text-zinc-300 leading-relaxed">{CATEGORIES[x.c].advice}</p>
            </div>
          ))}
        </div>
      )}
      <div>
        <p className="font-mono-d text-xs uppercase tracking-[0.2em] text-zinc-400">Primi passi per la tua sicurezza</p>
        <ul className="mt-4 space-y-2">{STEPS.map((s) => <li key={s} className="flex gap-3 text-sm text-zinc-300"><CheckCircle2 className="w-4 h-4 text-rose-400 shrink-0 mt-0.5" />{s}</li>)}</ul>
      </div>
      <p className="text-xs text-zinc-400">Questo test è uno strumento di orientamento, non una diagnosi. Solo tu conosci davvero la tua situazione: fidati di ciò che senti.</p>
      <div className="flex flex-wrap gap-3">
        <a href="tel:1522" data-testid="quiz-call-1522" className="flex items-center gap-2 rounded-full bg-rose-500 hover:bg-rose-600 px-6 py-3 font-semibold text-white transition-colors"><Phone className="w-4 h-4" />Chiama il 1522</a>
        <button data-testid="quiz-go-centri" onClick={() => scrollToId("centri")} className="rounded-full border border-white/15 px-6 py-3 text-zinc-100 hover:bg-white/5 transition-colors">Trova un centro</button>
        <button data-testid="quiz-go-chat" onClick={() => scrollToId("voce")} className="rounded-full border border-white/15 px-6 py-3 text-zinc-100 hover:bg-white/5 transition-colors">Parlane con Voce</button>
        <button data-testid="quiz-print" onClick={() => window.print()} className="flex items-center gap-2 rounded-full px-4 py-3 text-zinc-400 hover:text-white transition-colors"><Printer className="w-4 h-4" />Stampa</button>
        <button data-testid="quiz-reset" onClick={onReset} className="flex items-center gap-2 rounded-full px-4 py-3 text-zinc-400 hover:text-white transition-colors"><RotateCcw className="w-4 h-4" />Rifai il test</button>
      </div>
    </motion.div>
  );
};

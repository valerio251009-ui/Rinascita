import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Lock, ArrowLeft, Play } from "lucide-react";
import { QUESTIONS, ANSWERS, CATEGORIES } from "./quizData";
import { QuizResult } from "./QuizResult";
import { Eyebrow } from "./Logo";
import { Reveal, SectionHead } from "./Reveal";

const Intro = ({ onStart }) => (
  <div data-testid="quiz-intro">
    <p className="font-mono-d text-xs uppercase tracking-[0.25em] text-zinc-400">{QUESTIONS.length} domande · circa 4 minuti</p>
    <h3 className="mt-5 font-serif-d text-3xl sm:text-4xl text-zinc-100 leading-tight">Esploreremo sei aree della tua relazione.</h3>
    <div className="mt-8 grid sm:grid-cols-2 gap-2">
      {Object.values(CATEGORIES).map((c, i) => (
        <div key={c.label} className="flex items-center gap-3 rounded-xl border border-white/10 px-4 py-3 text-sm text-zinc-200">
          <span className="font-mono-d text-xs text-rose-400">{String(i + 1).padStart(2, "0")}</span>{c.label}
        </div>
      ))}
    </div>
    <button data-testid="quiz-start" onClick={onStart} className="mt-10 flex items-center gap-2 rounded-full bg-rose-500 hover:bg-rose-600 px-7 py-4 font-semibold text-white transition-colors">
      <Play className="w-4 h-4" /> Inizia il test
    </button>
  </div>
);

const Question = ({ step, answers, onAnswer, onBack }) => {
  const q = QUESTIONS[step];
  return (
    <motion.div key={step} initial={{ opacity: 0, x: 40 }} animate={{ opacity: 1, x: 0 }} transition={{ duration: 0.4 }}>
      <div className="flex items-center justify-between">
        <p className="font-mono-d text-xs uppercase tracking-[0.2em] text-zinc-400">{step + 1} / {QUESTIONS.length}</p>
        <span className="rounded-full border border-rose-500/30 bg-rose-500/10 px-3 py-1 font-mono-d text-[11px] uppercase tracking-wider text-rose-300" data-testid="quiz-category">{CATEGORIES[q.c].label}</span>
      </div>
      <h3 className="mt-6 font-serif-d text-3xl sm:text-4xl leading-tight text-zinc-100" data-testid="quiz-question">{q.q}</h3>
      {q.hint && <p className="mt-3 text-sm text-zinc-400">{q.hint}</p>}
      <div className="mt-10 grid sm:grid-cols-3 gap-3">
        {ANSWERS.map(([label, v]) => (
          <button key={label} data-testid={`quiz-answer-${v}`} onClick={() => onAnswer(v)}
            className={`rounded-2xl border py-5 text-lg text-zinc-100 active:scale-95 transition-[background-color,border-color,transform] ${answers[step] === v ? "border-rose-500 bg-rose-500/20" : "border-white/10 hover:border-rose-500/60 hover:bg-rose-500/10"}`}>
            {label}
          </button>
        ))}
      </div>
      {step > 0 && (
        <button data-testid="quiz-back" onClick={onBack} className="mt-6 flex items-center gap-2 text-sm text-zinc-400 hover:text-white transition-colors"><ArrowLeft className="w-4 h-4" />Domanda precedente</button>
      )}
    </motion.div>
  );
};

export const SelfTest = () => {
  const [step, setStep] = useState(-1);
  const [answers, setAnswers] = useState([]);
  const done = step >= QUESTIONS.length;
  const answer = (v) => { const a = [...answers]; a[step] = v; setAnswers(a); setStep(step + 1); };
  const reset = () => { setAnswers([]); setStep(-1); };

  return (
    <section id="test" data-testid="quiz-section" className="relative py-24 sm:py-32">
      <div className="mx-auto max-w-7xl px-5 sm:px-8 grid lg:grid-cols-12 gap-12 items-start">
        <div className="lg:col-span-5 lg:sticky lg:top-28">
          <SectionHead eyebrow={<Eyebrow n="03">Test di autovalutazione</Eyebrow>}
            title={<>Fermati un momento. <span className="italic text-rose-500">Ascoltati.</span></>}
            text="Un percorso guidato tra controllo, violenza psicologica, economica, digitale, fisica e segnali di pericolo. Alla fine riceverai un profilo per area e consigli concreti." />
          <Reveal delay={0.15} className="mt-8 flex items-center gap-3 text-sm text-zinc-400">
            <Lock className="w-4 h-4 text-rose-400 shrink-0" /> Le risposte restano sul tuo dispositivo: non salviamo nulla.
          </Reveal>
        </div>
        <Reveal delay={0.1} className="lg:col-span-7">
          <div className="relative rounded-[2rem] border border-white/10 bg-[#121215] p-7 sm:p-12 min-h-[440px] overflow-hidden">
            <div className="absolute top-0 left-0 h-1 bg-rose-500 transition-[width] duration-500" style={{ width: `${(Math.max(0, Math.min(step, QUESTIONS.length)) / QUESTIONS.length) * 100}%` }} data-testid="quiz-progress" />
            {step < 0 && <Intro onStart={() => setStep(0)} />}
            {done && <QuizResult answers={answers} onReset={reset} />}
            {step >= 0 && !done && (
              <AnimatePresence initial={false}>
                <Question step={step} answers={answers} onAnswer={answer} onBack={() => setStep(step - 1)} />
              </AnimatePresence>
            )}
          </div>
        </Reveal>
      </div>
    </section>
  );
};

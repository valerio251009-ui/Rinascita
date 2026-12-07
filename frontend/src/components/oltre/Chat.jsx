import { useEffect, useRef, useState } from "react";
import { motion } from "framer-motion";
import { Send, Trash2, ShieldCheck } from "lucide-react";
import { CHIPS } from "./data";
import { Eyebrow, LogoMark } from "./Logo";
import { Reveal, SectionHead } from "./Reveal";

const API = `${process.env.REACT_APP_BACKEND_URL}/api`;
const WELCOME = { role: "assistant", content: "Ciao, sono Voce. Qui puoi raccontarmi quello che stai vivendo, senza nome e senza giudizio. Come ti senti oggi?" };

const getSession = () => {
  let id = sessionStorage.getItem("oltre_sid");
  if (!id) { id = crypto.randomUUID(); sessionStorage.setItem("oltre_sid", id); }
  return id;
};

const Bubble = ({ m, i }) => (
  <motion.div initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} data-testid={`chat-message-${i}`}
    className={`max-w-[85%] rounded-2xl px-4 py-3 text-sm leading-relaxed whitespace-pre-wrap ${m.role === "user" ? "ml-auto bg-rose-500 text-white rounded-br-md" : "bg-white/[0.06] text-zinc-200 rounded-bl-md border border-white/10"}`}>
    {m.content || <span className="inline-flex gap-1">{[0, 1, 2].map((d) => <span key={d} className="w-1.5 h-1.5 rounded-full bg-zinc-400 animate-bounce" style={{ animationDelay: `${d * 0.15}s` }} />)}</span>}
  </motion.div>
);

const streamChat = async (text, onDelta) => {
  const res = await fetch(`${API}/chat`, { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify({ session_id: getSession(), message: text }) });
  if (!res.ok || !res.body) throw new Error("bad");
  const reader = res.body.getReader();
  const dec = new TextDecoder();
  let buf = "";
  for (;;) {
    const { value, done } = await reader.read();
    if (done) break;
    buf += dec.decode(value, { stream: true });
    const parts = buf.split("\n\n"); buf = parts.pop();
    parts.forEach((p) => {
      const d = p.replace(/^data: /, "");
      if (d === "[DONE]") return;
      try { const j = JSON.parse(d); onDelta(j.delta ?? j.error ?? ""); } catch (e) { /* skip */ }
    });
  }
};

export const Chat = () => {
  const [msgs, setMsgs] = useState([WELCOME]);
  const [input, setInput] = useState("");
  const [busy, setBusy] = useState(false);
  const box = useRef(null);
  useEffect(() => { if (box.current) box.current.scrollTop = box.current.scrollHeight; }, [msgs]);

  const send = async (text) => {
    const t = text.trim();
    if (!t || busy) return;
    setInput(""); setBusy(true);
    setMsgs((m) => [...m, { role: "user", content: t }, { role: "assistant", content: "" }]);
    const append = (d) => setMsgs((m) => { const c = [...m]; c[c.length - 1] = { ...c[c.length - 1], content: c[c.length - 1].content + d }; return c; });
    try { await streamChat(t, append); }
    catch (e) { append("Non riesco a rispondere ora. Se sei in pericolo chiama il 112, oppure il 1522 (gratuito, h24)."); }
    setBusy(false);
  };

  const clear = async () => {
    try { await fetch(`${API}/chat/${getSession()}`, { method: "DELETE" }); } catch (e) { /* ignore */ }
    sessionStorage.removeItem("oltre_sid");
    setMsgs([WELCOME]);
  };

  return (
    <section id="voce" data-testid="chat-section" className="relative py-24 sm:py-32 overflow-hidden">
      <div className="absolute right-0 top-1/3 w-[500px] h-[500px] rounded-full bg-rose-600/10 blur-[120px]" />
      <div className="relative mx-auto max-w-7xl px-5 sm:px-8 grid lg:grid-cols-12 gap-12 items-start">
        <div className="lg:col-span-5">
          <SectionHead eyebrow={<Eyebrow n="05">Spazio d'ascolto anonimo</Eyebrow>}
            title={<>Parla con <span className="italic text-rose-500">Voce.</span></>}
            text="Un'assistente basata su intelligenza artificiale che ti ascolta, ti aiuta a dare un nome a ciò che vivi e ti orienta verso l'aiuto giusto. Non sostituisce un'operatrice: per quello c'è il 1522." />
          <Reveal delay={0.15} className="mt-8 flex items-start gap-3 rounded-2xl border border-white/10 bg-white/[0.03] p-5 text-sm text-zinc-300">
            <ShieldCheck className="w-5 h-5 text-rose-400 shrink-0" />
            Nessuna registrazione, nessun nome. Con «Cancella» elimini subito l'intera conversazione.
          </Reveal>
        </div>
        <Reveal delay={0.1} className="lg:col-span-7">
          <div className="rounded-[2rem] border border-white/10 bg-[#121215]/90 backdrop-blur-xl overflow-hidden">
            <div className="flex items-center justify-between px-5 py-4 border-b border-white/10">
              <div className="flex items-center gap-3"><LogoMark className="w-8 h-8 text-zinc-200" /><div><p className="font-semibold text-zinc-100">Voce</p><p className="text-xs text-emerald-400">● in ascolto</p></div></div>
              <button data-testid="chat-clear-button" onClick={clear} className="flex items-center gap-2 rounded-full border border-white/10 px-3 py-1.5 text-xs text-zinc-300 hover:text-white hover:border-rose-400/50 transition-colors"><Trash2 className="w-3.5 h-3.5" />Cancella</button>
            </div>
            <div ref={box} data-lenis-prevent data-testid="chat-messages" className="h-[400px] overflow-y-auto p-5 space-y-3">
              {msgs.map((m, i) => <Bubble key={i} m={m} i={i} />)}
            </div>
            <div className="px-5 pb-3 flex gap-2 overflow-x-auto" data-lenis-prevent>
              {CHIPS.map((c, i) => (
                <button key={c} data-testid={`chat-chip-${i}`} onClick={() => send(c)} disabled={busy}
                  className="shrink-0 rounded-full border border-white/10 px-3 py-1.5 text-xs text-zinc-300 hover:border-rose-400/60 hover:text-white transition-colors disabled:opacity-50">{c}</button>
              ))}
            </div>
            <form onSubmit={(e) => { e.preventDefault(); send(input); }} className="flex gap-2 p-4 border-t border-white/10">
              <input data-testid="chat-input" value={input} onChange={(e) => setInput(e.target.value)} placeholder="Scrivi qui, in totale anonimato…" maxLength={2000}
                className="flex-1 rounded-full bg-zinc-900 border border-white/10 px-5 py-3 text-sm text-zinc-100 placeholder:text-zinc-500 focus:outline-none focus:border-rose-500/60" />
              <button data-testid="chat-send-button" type="submit" disabled={busy || !input.trim()} aria-label="Invia"
                className="w-12 h-12 rounded-full bg-rose-500 hover:bg-rose-600 grid place-items-center text-white disabled:opacity-40 transition-colors"><Send className="w-4 h-4" /></button>
            </form>
          </div>
        </Reveal>
      </div>
    </section>
  );
};

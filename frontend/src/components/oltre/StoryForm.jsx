import { useState } from "react";
import { PenLine, CheckCircle2 } from "lucide-react";
import { toast } from "sonner";
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogDescription, DialogTrigger } from "../ui/dialog";

const API = `${process.env.REACT_APP_BACKEND_URL}/api`;
const field = "w-full rounded-2xl bg-zinc-900 border border-white/10 px-4 py-3 text-sm text-zinc-100 placeholder:text-zinc-500 focus:outline-none focus:border-rose-500/60";
const EMPTY = { title: "", text: "", age: "", city: "" };

export const StoryForm = () => {
  const [open, setOpen] = useState(false);
  const [f, setF] = useState(EMPTY);
  const [consent, setConsent] = useState(false);
  const [busy, setBusy] = useState(false);
  const [sent, setSent] = useState(false);
  const set = (k) => (e) => setF({ ...f, [k]: e.target.value });

  const submit = async (e) => {
    e.preventDefault();
    if (f.text.trim().length < 40) { toast.error("Racconta almeno qualche riga (minimo 40 caratteri)."); return; }
    setBusy(true);
    try {
      const r = await fetch(`${API}/stories`, { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify(f) });
      if (!r.ok) throw new Error();
      setSent(true); setF(EMPTY); setConsent(false);
    } catch (err) { toast.error("Invio non riuscito. Riprova tra poco."); }
    setBusy(false);
  };

  return (
    <Dialog open={open} onOpenChange={(o) => { setOpen(o); if (!o) setSent(false); }}>
      <DialogTrigger asChild>
        <button data-testid="story-share-button" className="flex items-center gap-2 rounded-full bg-zinc-100 text-zinc-950 px-6 py-4 font-semibold hover:bg-white transition-colors">
          <PenLine className="w-4 h-4" /> Condividi la tua storia
        </button>
      </DialogTrigger>
      <DialogContent data-lenis-prevent className="bg-[#121215] border-white/10 text-zinc-100 max-w-lg max-h-[90vh] overflow-y-auto rounded-3xl">
        {sent ? (
          <div className="py-8 text-center" data-testid="story-sent-confirmation">
            <CheckCircle2 className="w-12 h-12 text-rose-400 mx-auto" />
            <h3 className="mt-4 font-serif-d text-3xl">Grazie per la tua voce.</h3>
            <p className="mt-3 text-sm text-zinc-300">La tua storia verrà letta dalla redazione e pubblicata solo dopo l'approvazione, in forma anonima.</p>
          </div>
        ) : (
          <>
            <DialogHeader>
              <DialogTitle className="font-serif-d text-3xl font-normal">La tua storia di rinascita</DialogTitle>
              <DialogDescription className="text-zinc-300">Anonima: non chiediamo nome né email. Evita nomi, indirizzi o dettagli che possano identificare te o altre persone.</DialogDescription>
            </DialogHeader>
            <form onSubmit={submit} className="mt-2 space-y-3" data-testid="story-form">
              <input data-testid="story-title-input" value={f.title} onChange={set("title")} maxLength={120} placeholder="Un titolo (facoltativo)" className={field} />
              <textarea data-testid="story-text-input" value={f.text} onChange={set("text")} maxLength={3000} rows={7} required placeholder="Racconta quello che hai vissuto e come ne sei uscita…" className={field} />
              <div className="grid grid-cols-2 gap-3">
                <input data-testid="story-age-input" value={f.age} onChange={set("age")} maxLength={20} placeholder="Età (facoltativa)" className={field} />
                <input data-testid="story-city-input" value={f.city} onChange={set("city")} maxLength={60} placeholder="Regione (facoltativa)" className={field} />
              </div>
              <label className="flex items-start gap-3 text-xs text-zinc-300 cursor-pointer">
                <input type="checkbox" data-testid="story-consent-checkbox" checked={consent} onChange={(e) => setConsent(e.target.checked)} className="mt-0.5 accent-rose-500" />
                Acconsento alla pubblicazione anonima del mio racconto, anche con piccole modifiche per tutelare la riservatezza.
              </label>
              <button data-testid="story-submit-button" type="submit" disabled={busy || !consent}
                className="w-full rounded-full bg-rose-500 hover:bg-rose-600 py-3.5 font-semibold text-white disabled:opacity-40 transition-colors">
                {busy ? "Invio…" : "Invia in forma anonima"}
              </button>
            </form>
          </>
        )}
      </DialogContent>
    </Dialog>
  );
};

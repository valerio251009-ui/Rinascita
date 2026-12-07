import { useCallback, useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { Check, X, Undo2, LogOut } from "lucide-react";
import { toast } from "sonner";
import { LogoMark } from "../components/oltre/Logo";

const API = `${process.env.REACT_APP_BACKEND_URL}/api`;
const opts = (method = "GET", body) => ({ method, credentials: "include", headers: { "Content-Type": "application/json" }, body: body ? JSON.stringify(body) : undefined });
const errText = (d) => (typeof d === "string" ? d : Array.isArray(d) ? d.map((e) => e?.msg).join(" ") : "Errore. Riprova.");
const TABS = [["pending", "Da approvare"], ["approved", "Pubblicate"], ["rejected", "Rifiutate"]];
const field = "w-full rounded-full bg-zinc-900 border border-white/10 px-5 py-3.5 text-sm text-zinc-100 focus:outline-none focus:border-rose-500/60";

const Login = ({ onDone }) => {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [err, setErr] = useState("");
  const submit = async (e) => {
    e.preventDefault(); setErr("");
    const r = await fetch(`${API}/auth/login`, opts("POST", { email, password }));
    const d = await r.json().catch(() => ({}));
    if (r.ok) onDone(d); else setErr(errText(d?.detail));
  };
  return (
    <form onSubmit={submit} data-testid="admin-login-form" className="mx-auto max-w-sm mt-24 space-y-3">
      <h1 className="font-serif-d text-4xl text-zinc-100">Area redazione</h1>
      <p className="text-sm text-zinc-400 pb-3">Accesso riservato per moderare le storie.</p>
      <input data-testid="admin-email-input" type="email" value={email} onChange={(e) => setEmail(e.target.value)} placeholder="Email" className={field} required />
      <input data-testid="admin-password-input" type="password" value={password} onChange={(e) => setPassword(e.target.value)} placeholder="Password" className={field} required />
      {err && <p data-testid="admin-login-error" className="text-sm text-rose-400">{err}</p>}
      <button data-testid="admin-login-submit" className="w-full rounded-full bg-rose-500 hover:bg-rose-600 py-3.5 font-semibold text-white transition-colors">Accedi</button>
    </form>
  );
};

const Row = ({ s, tab, act }) => (
  <article data-testid={`admin-story-${s.id}`} className="rounded-3xl border border-white/10 bg-[#121215] p-6">
    <div className="flex flex-wrap items-start justify-between gap-3">
      <div>
        <p className="font-mono-d text-xs text-zinc-400">{new Date(s.created_at).toLocaleString("it-IT")}{s.age ? ` · ${s.age} anni` : ""}{s.city ? ` · ${s.city}` : ""}</p>
        {s.title && <h3 className="mt-2 font-serif-d text-2xl text-zinc-100">{s.title}</h3>}
      </div>
      <div className="flex gap-2">
        {tab !== "approved" && <button data-testid={`admin-approve-${s.id}`} onClick={() => act(s.id, "approved")} className="flex items-center gap-1.5 rounded-full bg-emerald-500/15 border border-emerald-400/40 px-4 py-2 text-sm text-emerald-300 hover:bg-emerald-500/25"><Check className="w-4 h-4" />Approva</button>}
        {tab !== "rejected" && <button data-testid={`admin-reject-${s.id}`} onClick={() => act(s.id, "rejected")} className="flex items-center gap-1.5 rounded-full border border-white/15 px-4 py-2 text-sm text-zinc-300 hover:border-rose-400/60"><X className="w-4 h-4" />{tab === "approved" ? "Ritira" : "Rifiuta"}</button>}
        {tab === "rejected" && <button data-testid={`admin-restore-${s.id}`} onClick={() => act(s.id, "pending")} className="flex items-center gap-1.5 rounded-full border border-white/15 px-4 py-2 text-sm text-zinc-300"><Undo2 className="w-4 h-4" />Ripristina</button>}
      </div>
    </div>
    <p className="mt-4 text-sm text-zinc-300 leading-relaxed whitespace-pre-line">{s.text}</p>
  </article>
);

export default function Admin() {
  const [user, setUser] = useState(null);
  const [tab, setTab] = useState("pending");
  const [items, setItems] = useState([]);

  useEffect(() => {
    fetch(`${API}/auth/me`, opts()).then((r) => (r.ok ? r.json() : false)).then(setUser).catch(() => setUser(false));
  }, []);

  const load = useCallback(async () => {
    const r = await fetch(`${API}/admin/stories?status=${tab}`, opts());
    if (r.status === 401) { setUser(false); return; }
    const d = await r.json().catch(() => []);
    setItems(Array.isArray(d) ? d : []);
  }, [tab]);

  useEffect(() => { if (user) load(); }, [user, load]);

  const act = async (id, status) => {
    const r = await fetch(`${API}/admin/stories/${id}`, opts("PATCH", { status }));
    if (r.ok) { toast.success(status === "approved" ? "Storia pubblicata" : "Aggiornata"); load(); } else toast.error("Operazione non riuscita");
  };
  const logout = async () => { await fetch(`${API}/auth/logout`, opts("POST")); setUser(false); };

  return (
    <div className="min-h-screen px-5 sm:px-8 py-8" data-testid="admin-page">
      <div className="mx-auto max-w-4xl">
        <div className="flex items-center justify-between">
          <Link to="/" data-testid="admin-home-link" className="flex items-center gap-2 text-zinc-100"><LogoMark className="w-8 h-8" /><span className="font-serif-d text-2xl tracking-[0.18em]">OLTRE</span></Link>
          {user && <button data-testid="admin-logout-button" onClick={logout} className="flex items-center gap-2 text-sm text-zinc-400 hover:text-white"><LogOut className="w-4 h-4" />Esci</button>}
        </div>
        {user === null && <p className="mt-24 text-zinc-400">Caricamento…</p>}
        {user === false && <Login onDone={setUser} />}
        {user && (
          <>
            <h1 className="mt-14 font-serif-d text-5xl text-zinc-100">Storie inviate</h1>
            <div className="mt-8 flex gap-2 flex-wrap">
              {TABS.map(([k, l]) => (
                <button key={k} data-testid={`admin-tab-${k}`} onClick={() => setTab(k)}
                  className={`rounded-full px-5 py-2 text-sm border transition-colors ${tab === k ? "bg-rose-500 border-rose-400 text-white" : "border-white/15 text-zinc-300 hover:border-white/30"}`}>{l}</button>
              ))}
            </div>
            <div className="mt-8 space-y-4">
              {items.length === 0 && <p className="text-zinc-400" data-testid="admin-empty">Nessuna storia in questa sezione.</p>}
              {items.map((s) => <Row key={s.id} s={s} tab={tab} act={act} />)}
            </div>
          </>
        )}
      </div>
    </div>
  );
}

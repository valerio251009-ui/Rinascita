import { useEffect } from "react";
import { LogOut, EyeOff } from "lucide-react";
import { useDiscreet } from "./discreet";

export const quickExit = () => {
  try { sessionStorage.clear(); } catch (e) { /* ignore */ }
  window.location.replace("https://www.google.com/search?q=ricette+facili");
};

export const QuickExit = () => {
  const { setOn } = useDiscreet();
  useEffect(() => {
    const onKey = (e) => { if (e.key === "Escape") quickExit(); };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, []);

  return (
    <div className="fixed bottom-5 right-5 sm:bottom-8 sm:right-8 z-50 flex flex-col items-end gap-2">
    <button
      data-testid="discreet-mode-button"
      onClick={() => setOn(true)}
      title="Copre il sito con una pagina di ricette. Per tornare: tocca due volte «La Cucina di Casa»"
      className="flex items-center gap-2 rounded-full bg-zinc-900/90 backdrop-blur-xl hover:bg-zinc-800 text-zinc-100 font-mono-d text-xs uppercase tracking-widest px-4 py-3 border border-white/15 hover:scale-105 active:scale-95 transition-transform"
    >
      <EyeOff className="w-4 h-4" /> Modalità discreta
    </button>
    <button
      data-testid="quick-exit-button"
      onClick={quickExit}
      className="flex items-center gap-2 rounded-full bg-rose-600 hover:bg-rose-700 text-white font-mono-d text-xs uppercase tracking-widest px-4 py-3 shadow-[0_10px_40px_-10px_rgba(244,63,94,0.8)] border border-rose-300/40 hover:scale-105 active:scale-95 transition-transform"
    >
      <span className="relative flex h-2 w-2">
        <span className="absolute inset-0 rounded-full bg-white pulse-ring" />
        <span className="relative h-2 w-2 rounded-full bg-white" />
      </span>
      <LogOut className="w-4 h-4" />
      Uscita rapida <span className="hidden sm:inline text-rose-100">(ESC)</span>
    </button>
    </div>
  );
};

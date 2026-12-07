import { LogoMark } from "./Logo";

export const Footer = () => (
  <footer data-testid="footer" className="relative pt-24 pb-32 overflow-hidden">
    <div className="mx-auto max-w-7xl px-5 sm:px-8">
      <p className="font-serif-d text-[22vw] lg:text-[16rem] leading-none tracking-tight outline-text select-none" aria-hidden="true">OLTRE</p>
      <div className="mt-10 grid md:grid-cols-3 gap-8 border-t border-white/10 pt-10 text-sm text-zinc-400">
        <div className="flex items-center gap-3 text-zinc-200"><LogoMark className="w-8 h-8" /><span>Riconosci l'ombra. Ritrova la tua voce.</span></div>
        <p><span className="block text-zinc-100 font-semibold mb-1" data-testid="footer-credits">Realizzato dal gruppo Rinascita Donna - 4G Talete</span>Sito informativo. Non sostituisce il supporto di professioniste, centri antiviolenza o forze dell'ordine.</p>
        <p className="md:text-right">Emergenza: <a href="tel:112" className="text-rose-400" data-testid="footer-112">112</a> · Antiviolenza: <a href="tel:1522" className="text-rose-400" data-testid="footer-1522">1522</a><br />© 2026 OLTRE</p>
      </div>
    </div>
  </footer>
);

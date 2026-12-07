import { useState } from "react";
import { motion } from "framer-motion";
import { Menu, X, Phone } from "lucide-react";
import { LogoMark, scrollToId } from "./Logo";

const LINKS = [
  ["segnali", "Campanelli"],
  ["ciclo", "Il ciclo"],
  ["test", "Test"],
  ["storie", "Storie"],
  ["voce", "Parla con Voce"],
  ["aiuto", "Numeri utili"],
  ["centri", "Centri"],
];

export const Nav = () => {
  const [open, setOpen] = useState(false);
  const go = (id) => { setOpen(false); scrollToId(id); };
  return (
    <motion.header
      initial={{ y: -40, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ duration: 0.9, delay: 0.2, ease: [0.22, 1, 0.36, 1] }}
      className="fixed top-0 inset-x-0 z-40 px-4 sm:px-8 pt-4"
    >
      <nav className="mx-auto max-w-7xl flex items-center justify-between rounded-full border border-white/10 bg-zinc-950/80 backdrop-blur-xl pl-4 pr-2 py-2">
        <button data-testid="nav-logo" onClick={() => go("top")} className="flex items-center gap-2 text-zinc-100">
          <LogoMark className="w-8 h-8" />
          <span className="font-serif-d text-2xl tracking-[0.18em]">OLTRE</span>
        </button>
        <div className="hidden lg:flex items-center gap-7">
          {LINKS.map(([id, label]) => (
            <button key={id} data-testid={`nav-link-${id}`} onClick={() => go(id)}
              className="text-sm text-zinc-300 hover:text-white transition-colors relative group">
              {label}
              <span className="absolute -bottom-1 left-0 h-px w-0 bg-rose-500 group-hover:w-full transition-[width] duration-300" />
            </button>
          ))}
        </div>
        <div className="flex items-center gap-2">
          <a href="tel:1522" data-testid="nav-call-1522"
            className="flex items-center gap-2 rounded-full bg-rose-500 hover:bg-rose-600 text-white text-sm font-semibold px-4 py-2 transition-colors">
            <Phone className="w-4 h-4" /> 1522
          </a>
          <button data-testid="nav-menu-toggle" onClick={() => setOpen(!open)} className="lg:hidden p-2 text-zinc-200" aria-label="Menu">
            {open ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>
        </div>
      </nav>
      {open && (
        <motion.div initial={{ opacity: 0, y: -10 }} animate={{ opacity: 1, y: 0 }}
          className="lg:hidden mx-auto max-w-7xl mt-2 rounded-3xl border border-white/10 bg-zinc-950/95 backdrop-blur-xl p-4 grid gap-1"
          data-testid="nav-mobile-menu">
          {LINKS.map(([id, label]) => (
            <button key={id} data-testid={`nav-mobile-link-${id}`} onClick={() => go(id)}
              className="text-left font-serif-d text-2xl text-zinc-100 py-2 px-2 rounded-xl hover:bg-white/5">{label}</button>
          ))}
        </motion.div>
      )}
    </motion.header>
  );
};

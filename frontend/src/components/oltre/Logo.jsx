export const LogoMark = ({ className = "w-9 h-9" }) => (
  <svg viewBox="0 0 40 40" fill="none" className={className} aria-hidden="true">
    <circle cx="20" cy="20" r="17" stroke="currentColor" strokeWidth="1.3" strokeDasharray="3 2.2" />
    <path d="M12 28C12 28 15.5 13 28 12C24 17 20.8 22.5 20 28" stroke="#f43f5e" strokeWidth="2.4" strokeLinecap="round" />
    <circle cx="20" cy="20" r="2" fill="#f43f5e" />
  </svg>
);

export const scrollToId = (id) => {
  const el = document.getElementById(id);
  if (!el) return;
  if (window.__lenis) window.__lenis.scrollTo(el, { offset: -70 });
  else el.scrollIntoView({ behavior: "smooth" });
};

export const Eyebrow = ({ children, n }) => (
  <div className="flex items-center gap-3 font-mono-d text-xs uppercase tracking-[0.25em] text-rose-400">
    {n && <span className="text-zinc-400">{n}</span>}
    <span className="h-px w-10 bg-rose-500/60" />
    <span>{children}</span>
  </div>
);

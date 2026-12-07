import { createContext, useContext, useEffect, useRef, useState } from "react";

const Ctx = createContext({ on: false, setOn: () => {} });
export const useDiscreet = () => useContext(Ctx);

const FAKE_ICON = "data:image/svg+xml," + encodeURIComponent("<svg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 40 40'><rect width='40' height='40' rx='10' fill='#c2410c'/><circle cx='20' cy='22' r='10' fill='#fff7ed'/><path d='M12 12h16' stroke='#fff7ed' stroke-width='3' stroke-linecap='round'/></svg>");

const swapHead = (on) => {
  const link = document.querySelector("link[rel='icon']");
  if (!window.__oltreHead) window.__oltreHead = { title: document.title, icon: link?.href };
  document.title = on ? "Ricette facili di tutti i giorni – La Cucina di Casa" : window.__oltreHead.title;
  if (link) link.href = on ? FAKE_ICON : window.__oltreHead.icon;
};

export const DiscreetProvider = ({ children }) => {
  const [on, setOn] = useState(false);
  useEffect(() => {
    swapHead(on);
    document.body.style.overflow = on ? "hidden" : "";
    if (window.__lenis) { if (on) window.__lenis.stop(); else window.__lenis.start(); }
  }, [on]);
  return <Ctx.Provider value={{ on, setOn }}>{children}</Ctx.Provider>;
};

export const useDoubleTap = (fn) => {
  const last = useRef(0);
  return () => {
    const now = Date.now();
    if (now - last.current < 450) { last.current = 0; fn(); } else last.current = now;
  };
};

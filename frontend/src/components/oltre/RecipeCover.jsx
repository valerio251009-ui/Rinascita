import { Clock, Users, ChefHat, Search, Heart } from "lucide-react";
import { useDiscreet, useDoubleTap } from "./discreet";

const RECIPES = [
  { img: "/img/r-pasta.jpg", tag: "Primi", title: "Spaghetti al pomodoro fresco e basilico", time: "25 min", serves: 4,
    ingr: ["320 g di spaghetti", "600 g di pomodorini maturi", "1 spicchio d'aglio", "Basilico fresco", "Olio extravergine, sale"],
    steps: "Scalda l'olio con l'aglio, aggiungi i pomodorini tagliati a metà e cuoci 10 minuti. Scola la pasta al dente, saltala nel sugo e finisci con basilico e un filo d'olio a crudo." },
  { img: "/img/r-risotto.jpg", tag: "Primi", title: "Risotto cremoso ai funghi", time: "35 min", serves: 4,
    ingr: ["320 g di riso Carnaroli", "300 g di funghi misti", "1 scalogno", "1 l di brodo vegetale", "Burro e parmigiano"],
    steps: "Rosola lo scalogno, aggiungi i funghi e poi il riso. Tosta, sfuma e porta a cottura con il brodo caldo, un mestolo alla volta. Manteca a fuoco spento con burro e parmigiano." },
  { img: "/img/r-torta.jpg", tag: "Dolci", title: "Torta di mele della nonna", time: "60 min", serves: 8,
    ingr: ["3 mele", "200 g di farina", "150 g di zucchero", "3 uova", "100 g di burro fuso", "1 bustina di lievito"],
    steps: "Monta uova e zucchero, unisci burro, farina e lievito. Versa in uno stampo, copri con le mele a fette e cuoci a 180° per circa 45 minuti." },
];

const Card = ({ r, i }) => (
  <article className="rounded-3xl bg-white shadow-sm overflow-hidden border border-orange-100" data-testid={`recipe-card-${i}`}>
    <img src={r.img} alt={r.title} className="w-full aspect-[4/3] object-cover" />
    <div className="p-6">
      <span className="text-xs font-semibold uppercase tracking-widest text-orange-700">{r.tag}</span>
      <h3 className="mt-2 text-2xl font-serif-d font-semibold text-stone-900 leading-tight">{r.title}</h3>
      <div className="mt-3 flex gap-4 text-sm text-stone-600">
        <span className="flex items-center gap-1"><Clock className="w-4 h-4" />{r.time}</span>
        <span className="flex items-center gap-1"><Users className="w-4 h-4" />{r.serves} persone</span>
      </div>
      <ul className="mt-4 space-y-1 text-sm text-stone-700 list-disc pl-5">{r.ingr.map((x) => <li key={x}>{x}</li>)}</ul>
      <p className="mt-4 text-sm text-stone-700 leading-relaxed">{r.steps}</p>
    </div>
  </article>
);

export const RecipeCover = () => {
  const { on, setOn } = useDiscreet();
  const back = useDoubleTap(() => setOn(false));
  if (!on) return null;

  return (
    <div data-testid="discreet-cover" data-lenis-prevent className="fixed inset-0 z-[100] overflow-y-auto bg-[#fffaf3] text-stone-900" style={{ fontFamily: "'Plus Jakarta Sans', sans-serif" }}>
      <header className="sticky top-0 bg-[#fffaf3]/95 backdrop-blur border-b border-orange-100">
        <div className="mx-auto max-w-6xl px-5 py-4 flex items-center justify-between">
          <button onClick={back} data-testid="discreet-exit-logo" className="flex items-center gap-2 select-none" aria-label="La Cucina di Casa">
            <ChefHat className="w-7 h-7 text-orange-700" />
            <span className="font-serif-d text-2xl font-semibold">La Cucina di Casa</span>
          </button>
          <nav className="hidden md:flex gap-6 text-sm text-stone-700"><span>Primi</span><span>Secondi</span><span>Dolci</span><span>Menu della settimana</span></nav>
          <Search className="w-5 h-5 text-stone-600" />
        </div>
      </header>
      <main className="mx-auto max-w-6xl px-5 py-10">
        <div className="grid md:grid-cols-2 gap-8 items-center">
          <div>
            <p className="text-sm font-semibold uppercase tracking-widest text-orange-700">Ricette di oggi</p>
            <h1 className="mt-3 font-serif-d text-4xl sm:text-5xl lg:text-6xl font-semibold leading-tight">Cucina semplice, sapori di casa.</h1>
            <p className="mt-4 text-stone-700">Idee veloci per pranzo e cena, con ingredienti che hai già in dispensa.</p>
          </div>
          <img src="/img/r-pasta2.jpg" alt="Piatto di pasta" className="w-full aspect-[4/3] object-cover rounded-3xl" />
        </div>
        <div className="mt-14 grid md:grid-cols-3 gap-6">{RECIPES.map((r, i) => <Card key={r.title} r={r} i={i} />)}</div>
        <footer className="mt-16 pb-10 flex items-center justify-center gap-2 text-sm text-stone-500"><Heart className="w-4 h-4" />La Cucina di Casa · ricette di famiglia</footer>
      </main>
    </div>
  );
};

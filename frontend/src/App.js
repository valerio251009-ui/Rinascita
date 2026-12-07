import { useEffect } from "react";
import Lenis from "lenis";
import { BrowserRouter, Routes, Route } from "react-router-dom";
import "@/App.css";
import { Toaster } from "@/components/ui/sonner";
import { Nav } from "@/components/oltre/Nav";
import { Hero } from "@/components/oltre/Hero";
import { Marquee } from "@/components/oltre/Marquee";
import { Signs } from "@/components/oltre/Signs";
import { Cycle } from "@/components/oltre/Cycle";
import { SelfTest } from "@/components/oltre/SelfTest";
import { Credits } from "@/components/oltre/Credits";
import { Stories } from "@/components/oltre/Stories";
import { Chat } from "@/components/oltre/Chat";
import { Helplines } from "@/components/oltre/Helplines";
import { Centers } from "@/components/oltre/Centers";
import { Footer } from "@/components/oltre/Footer";
import { QuickExit } from "@/components/oltre/QuickExit";
import Admin from "@/pages/Admin";
import { DiscreetProvider } from "@/components/oltre/discreet";
import { RecipeCover } from "@/components/oltre/RecipeCover";

const Home = () => (
  <>
    <Nav />
    <main>
      <Hero />
      <Marquee />
      <Signs />
      <Cycle />
      <SelfTest />
      <Stories />
      <Chat />
      <Helplines />
      <Centers />
      <Credits />
    </main>
    <Footer />
  </>
);

function App() {
  useEffect(() => {
    const lenis = new Lenis({ duration: 1.2, smoothWheel: true });
    window.__lenis = lenis;
    let id;
    const raf = (t) => { lenis.raf(t); id = requestAnimationFrame(raf); };
    id = requestAnimationFrame(raf);
    return () => { cancelAnimationFrame(id); lenis.destroy(); };
  }, []);

  return (
    <DiscreetProvider>
    <div className="App grain" data-testid="app-root">
      <BrowserRouter>
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/admin" element={<Admin />} />
        </Routes>
      </BrowserRouter>
      <QuickExit />
      <Toaster theme="dark" position="top-center" />
      <RecipeCover />
    </div>
    </DiscreetProvider>
  );
}

export default App;

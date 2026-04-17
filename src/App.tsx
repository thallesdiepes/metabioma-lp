import { useEffect } from "react";
import { PreSaveHeader } from "./components/marketing/PreSaveHeader";
import { Hero } from "./components/marketing/Hero";
import { Features } from "./components/marketing/Features";
import { PreSaveForm } from "./components/marketing/PreSaveForm";

const App = () => {
  // Use a dark background specifically for this landing page to maintain the premium marketing feel
  useEffect(() => {
    document.body.style.backgroundColor = "#000000";
    document.body.style.color = "#ffffff";
    // Also, hide the main overflow if we want a seamless dark mode look, but tailwind manages most of this.

    return () => {
      // Revert body styling when unmounting in case the app needs a different look elsewhere
      document.body.style.backgroundColor = "";
      document.body.style.color = "";
    };
  }, []);

  return (
    <main className="min-h-screen bg-black w-full overflow-hidden text-white font-sans selection:bg-emerald-500/30">
      <PreSaveHeader />
      <Hero />
      <Features />
      <PreSaveForm />
      
      <footer className="py-8 text-center text-zinc-600 text-sm border-t border-white/5 relative z-10">
        <p>&copy; {new Date().getFullYear()} Metabioma. Todos os direitos reservados.</p>
      </footer>
    </main>
  );
};

export default App;

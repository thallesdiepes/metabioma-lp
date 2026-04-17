import { useEffect } from "react";
import { Toaster } from "sonner";
import { PreSaveHeader } from "./components/marketing/PreSaveHeader";
import { Hero } from "./components/marketing/Hero";
import { WhatIs } from "./components/marketing/WhatIs";
import { ExamTypes } from "./components/marketing/ExamTypes";
import { HowItWorks } from "./components/marketing/HowItWorks";
import { Features } from "./components/marketing/Features";
import { PreSaveForm } from "./components/marketing/PreSaveForm";

const App = () => {
  useEffect(() => {
    document.body.style.backgroundColor = "#050505";
    document.body.style.color = "#ffffff";

    return () => {
      document.body.style.backgroundColor = "";
      document.body.style.color = "";
    };
  }, []);

  return (
    <>
      <Toaster
        position="top-right"
        toastOptions={{
          style: {
            background: "#18181b",
            border: "1px solid rgba(255,255,255,0.1)",
            color: "#fff",
          },
        }}
      />
      <main className="min-h-screen bg-[#050505] w-full overflow-hidden text-white font-['Inter',sans-serif]">
        <PreSaveHeader />
        <Hero />
        <WhatIs />
        <ExamTypes />
        <HowItWorks />
        <Features />
        <PreSaveForm />

        <footer className="py-10 text-center border-t border-white/5 relative z-10">
          <div className="max-w-6xl mx-auto px-6">
            <div className="flex flex-col md:flex-row items-center justify-between gap-4">
              <div className="flex items-center gap-2.5">
                <div className="w-8 h-8 rounded-lg bg-gradient-to-tr from-emerald-400 to-teal-600 flex items-center justify-center shadow-[0_0_15px_rgba(52,211,153,0.3)]">
                  <span className="text-white font-bold text-xs tracking-tighter">
                    MB
                  </span>
                </div>
                <span className="text-white font-semibold text-lg tracking-tight">
                  Metabioma
                </span>
              </div>
              <p className="text-zinc-600 text-sm">
                &copy; {new Date().getFullYear()} Metabioma. Todos os direitos
                reservados.
              </p>
              <div className="flex items-center gap-6">
                <a
                  href="#"
                  className="text-zinc-500 hover:text-zinc-300 text-sm transition-colors"
                >
                  Termos de Uso
                </a>
                <a
                  href="#"
                  className="text-zinc-500 hover:text-zinc-300 text-sm transition-colors"
                >
                  Privacidade
                </a>
              </div>
            </div>
          </div>
        </footer>
      </main>
    </>
  );
};

export default App;

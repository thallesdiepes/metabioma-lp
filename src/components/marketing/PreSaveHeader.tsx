import { motion } from "framer-motion";

export const PreSaveHeader = () => {
  return (
    <motion.header
      initial={{ y: -100, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
      className="fixed top-0 left-0 right-0 z-50 flex items-center justify-between px-6 py-4 md:px-12 backdrop-blur-xl bg-black/60 border-b border-white/5"
    >
      <div className="flex items-center gap-2.5">
        <div className="w-9 h-9 rounded-xl bg-gradient-to-tr from-emerald-400 to-teal-600 flex items-center justify-center shadow-[0_0_20px_rgba(52,211,153,0.4)]">
          <span className="text-white font-bold text-sm tracking-tighter">
            MB
          </span>
        </div>
        <span className="text-white font-semibold text-xl tracking-tight">
          Metabioma
        </span>
      </div>

      {/* Navigation links (desktop) */}
      <nav className="hidden md:flex items-center gap-8">
        <a
          href="#o-que-e"
          className="text-sm text-zinc-400 hover:text-white transition-colors duration-200"
        >
          O que é
        </a>
        <a
          href="#exames"
          className="text-sm text-zinc-400 hover:text-white transition-colors duration-200"
        >
          Exames
        </a>
        <a
          href="#como-funciona"
          className="text-sm text-zinc-400 hover:text-white transition-colors duration-200"
        >
          Como funciona
        </a>
        <a
          href="#funcionalidades"
          className="text-sm text-zinc-400 hover:text-white transition-colors duration-200"
        >
          Funcionalidades
        </a>
        <a
          href="#presave-form"
          className="text-sm font-medium px-5 py-2 rounded-full bg-emerald-500/15 text-emerald-400 border border-emerald-500/25 hover:bg-emerald-500/25 transition-all duration-200"
        >
          Acesso Antecipado
        </a>
      </nav>

      {/* Mobile CTA */}
      <a
        href="#presave-form"
        className="md:hidden text-sm font-medium px-4 py-2 rounded-full bg-emerald-500/15 text-emerald-400 border border-emerald-500/25"
      >
        Acesso
      </a>
    </motion.header>
  );
};

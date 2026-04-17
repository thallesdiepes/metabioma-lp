import { motion } from "framer-motion";

export const PreSaveHeader = () => {
  return (
    <motion.header 
      initial={{ y: -100, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
      className="fixed top-0 left-0 right-0 z-50 flex items-center justify-between px-6 py-4 md:px-12 backdrop-blur-md bg-black/40 border-b border-white/5"
    >
      <div className="flex items-center gap-2">
        <div className="w-8 h-8 rounded-full bg-gradient-to-tr from-emerald-400 to-teal-600 flex items-center justify-center shadow-[0_0_15px_rgba(52,211,153,0.5)]">
          <span className="text-white font-bold text-sm tracking-tighter">MB</span>
        </div>
        <span className="text-white font-semibold text-xl tracking-tight">Metabioma</span>
      </div>
      <div>
        <a href="#presave-form" className="text-sm font-medium text-zinc-300 hover:text-white transition-colors duration-200 cursor-pointer hidden md:block">
          Garantir Acesso Antecipado
        </a>
      </div>
    </motion.header>
  );
};

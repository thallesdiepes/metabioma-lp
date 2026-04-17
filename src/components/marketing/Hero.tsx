import { motion } from "framer-motion";
import { ArrowRight, Sparkles, Dna, Brain } from "lucide-react";

export const Hero = () => {
  return (
    <section
      id="hero"
      className="relative min-h-screen flex flex-col items-center justify-center overflow-hidden pt-24 pb-16 px-6"
    >
      {/* Ambient Background */}
      <div className="absolute inset-0 pointer-events-none">
        <div className="absolute top-1/3 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[800px] bg-emerald-500/10 rounded-full blur-[180px]" />
        <div className="absolute top-1/4 right-0 w-[500px] h-[500px] bg-cyan-500/8 rounded-full blur-[140px]" />
        <div className="absolute bottom-0 left-0 w-[400px] h-[400px] bg-indigo-500/6 rounded-full blur-[120px]" />
      </div>

      {/* Grid pattern overlay */}
      <div
        className="absolute inset-0 opacity-[0.03] pointer-events-none"
        style={{
          backgroundImage: `linear-gradient(rgba(255,255,255,0.1) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,0.1) 1px, transparent 1px)`,
          backgroundSize: "60px 60px",
        }}
      />

      {/* Floating decorative elements */}
      <motion.div
        className="absolute top-32 left-[15%] hidden lg:block"
        animate={{ y: [-10, 10, -10], rotate: [0, 5, 0] }}
        transition={{ duration: 6, repeat: Infinity, ease: "easeInOut" }}
      >
        <div className="w-12 h-12 rounded-2xl bg-emerald-500/10 border border-emerald-500/20 flex items-center justify-center text-emerald-400/60">
          <Dna className="w-6 h-6" />
        </div>
      </motion.div>
      <motion.div
        className="absolute top-48 right-[12%] hidden lg:block"
        animate={{ y: [10, -10, 10], rotate: [0, -5, 0] }}
        transition={{ duration: 7, repeat: Infinity, ease: "easeInOut" }}
      >
        <div className="w-12 h-12 rounded-2xl bg-cyan-500/10 border border-cyan-500/20 flex items-center justify-center text-cyan-400/60">
          <Brain className="w-6 h-6" />
        </div>
      </motion.div>

      <div className="relative z-10 max-w-5xl mx-auto text-center flex flex-col items-center">
        {/* Badge */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.1 }}
          className="inline-flex items-center gap-2 px-4 py-2 rounded-full border border-emerald-500/30 bg-emerald-500/10 text-emerald-300 text-sm font-medium mb-8"
        >
          <Sparkles className="w-4 h-4" />
          <span>Inteligência Artificial para Nutrição de Precisão</span>
        </motion.div>

        {/* Headline */}
        <motion.h1
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.2 }}
          className="text-4xl sm:text-5xl md:text-7xl font-bold text-white tracking-tight leading-[1.08] mb-6"
        >
          O copiloto que analisa <br className="hidden md:block" />
          exames complexos em{" "}
          <span className="gradient-text">segundos.</span>
        </motion.h1>

        {/* Subtitle */}
        <motion.p
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.3 }}
          className="text-lg md:text-xl text-zinc-400 mb-6 max-w-3xl leading-relaxed"
        >
          A Metabioma é uma plataforma de IA que lê e interpreta exames como{" "}
          <span className="text-zinc-200 font-medium">
            SIBO, Metabolômica, Microbioma, Lipidômica e Nutrigenético
          </span>{" "}
          — e te entrega resumos claros, condutas recomendadas e explicações prontas para o paciente.
        </motion.p>

        {/* Sub-value */}
        <motion.p
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.35 }}
          className="text-base text-zinc-500 mb-10 max-w-2xl"
        >
          Qualquer médico ou nutricionista agora pode oferecer nutrição de precisão, sem horas de estudo para cada laudo.
        </motion.p>

        {/* CTA */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.4 }}
          className="flex flex-col sm:flex-row gap-4 w-full sm:w-auto"
        >
          <a href="#presave-form">
            <button className="w-full sm:w-auto cursor-pointer px-8 py-4 rounded-full bg-gradient-to-r from-emerald-500 to-teal-500 text-white font-semibold text-lg hover:opacity-90 transition-all duration-300 flex items-center justify-center gap-2 group shadow-[0_0_40px_rgba(16,185,129,0.3)] hover:shadow-[0_0_60px_rgba(16,185,129,0.4)]">
              Quero Acesso Antecipado
              <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
            </button>
          </a>
          <a href="#como-funciona">
            <button className="w-full sm:w-auto cursor-pointer px-8 py-4 rounded-full bg-white/5 border border-white/10 text-white font-semibold text-lg hover:bg-white/10 transition-all duration-300">
              Ver como funciona
            </button>
          </a>
        </motion.div>

        {/* Stats row */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.6 }}
          className="flex flex-wrap justify-center gap-8 md:gap-16 mt-16 pt-10 border-t border-white/5 w-full max-w-2xl"
        >
          <div className="text-center">
            <p className="text-3xl md:text-4xl font-bold gradient-text">+8</p>
            <p className="text-zinc-500 text-sm mt-1">tipos de exames</p>
          </div>
          <div className="text-center">
            <p className="text-3xl md:text-4xl font-bold gradient-text">&lt;30s</p>
            <p className="text-zinc-500 text-sm mt-1">para analisar</p>
          </div>
          <div className="text-center">
            <p className="text-3xl md:text-4xl font-bold gradient-text">100%</p>
            <p className="text-zinc-500 text-sm mt-1">baseado em ciência</p>
          </div>
        </motion.div>
      </div>
    </section>
  );
};

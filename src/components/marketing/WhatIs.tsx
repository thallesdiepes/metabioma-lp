import { motion } from "framer-motion";
import { Bot, FileSearch, Microscope } from "lucide-react";

export const WhatIs = () => {
  return (
    <section id="o-que-e" className="py-24 px-6 md:px-12 relative z-10">
      <div className="max-w-6xl mx-auto">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
          {/* Text side */}
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
          >
            <span className="text-emerald-400 text-sm font-semibold tracking-widest uppercase mb-4 block">
              O que é a Metabioma?
            </span>
            <h2 className="text-3xl md:text-5xl font-bold text-white mb-6 tracking-tight leading-tight">
              Seu assistente pessoal{" "}
              <span className="gradient-text">para análises clínicas</span>
            </h2>
            <p className="text-zinc-400 text-lg leading-relaxed mb-6">
              A Metabioma é uma plataforma inteligente que funciona como um{" "}
              <span className="text-white font-medium">copiloto exclusivo</span>{" "}
              para médicos e nutricionistas. Ela usa inteligência artificial para ler, interpretar e cruzar exames complexos que antes exigiam horas de estudo especializado.
            </p>
            <p className="text-zinc-400 text-lg leading-relaxed mb-8">
              O objetivo é simples:{" "}
              <span className="text-white font-medium">
                libertar você da carga burocrática
              </span>{" "}
              — como ler dezenas de páginas de laudos ou gastar horas digitando relatórios — para que você foque 100% no que importa:{" "}
              <span className="text-emerald-400 font-medium">
                o cuidado com o paciente.
              </span>
            </p>

            <div className="flex flex-col gap-4">
              <div className="flex items-start gap-3">
                <div className="w-6 h-6 rounded-full bg-emerald-500/20 border border-emerald-500/30 flex items-center justify-center flex-shrink-0 mt-0.5">
                  <div className="w-2 h-2 rounded-full bg-emerald-400" />
                </div>
                <p className="text-zinc-300 text-base">
                  <span className="text-white font-medium">Para médicos:</span>{" "}
                  Cruze dados de exames de sangue, genéticos e consultas anteriores para entender a raiz dos problemas.
                </p>
              </div>
              <div className="flex items-start gap-3">
                <div className="w-6 h-6 rounded-full bg-teal-500/20 border border-teal-500/30 flex items-center justify-center flex-shrink-0 mt-0.5">
                  <div className="w-2 h-2 rounded-full bg-teal-400" />
                </div>
                <p className="text-zinc-300 text-base">
                  <span className="text-white font-medium">Para nutricionistas:</span>{" "}
                  Interprete exames de Microbioma, SIBO e Metabolômica em segundos, mesmo sem especialização nessas áreas.
                </p>
              </div>
            </div>
          </motion.div>

          {/* Visual side - Abstract dashboard representation */}
          <motion.div
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="relative"
          >
            <div className="relative">
              {/* Main card */}
              <div className="glass-card rounded-3xl p-8 glow-emerald">
                {/* Mock header */}
                <div className="flex items-center gap-3 mb-6 pb-4 border-b border-white/5">
                  <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-emerald-400 to-teal-500 flex items-center justify-center">
                    <Bot className="w-5 h-5 text-white" />
                  </div>
                  <div>
                    <p className="text-white font-semibold text-sm">Metabioma IA</p>
                    <p className="text-zinc-500 text-xs">Análise concluída</p>
                  </div>
                  <div className="ml-auto px-3 py-1 rounded-full bg-emerald-500/20 text-emerald-400 text-xs font-medium">
                    ● Online
                  </div>
                </div>

                {/* Mock analysis result */}
                <div className="space-y-4">
                  <div className="p-4 rounded-2xl bg-white/[0.03] border border-white/5">
                    <div className="flex items-center gap-2 mb-2">
                      <FileSearch className="w-4 h-4 text-emerald-400" />
                      <span className="text-xs text-emerald-400 font-medium">RESUMO DO EXAME</span>
                    </div>
                    <p className="text-zinc-300 text-sm leading-relaxed">
                      Disbiose moderada com predomínio de Firmicutes. Deficiência de Akkermansia e redução significativa de Butirato...
                    </p>
                  </div>

                  <div className="p-4 rounded-2xl bg-white/[0.03] border border-white/5">
                    <div className="flex items-center gap-2 mb-2">
                      <Microscope className="w-4 h-4 text-cyan-400" />
                      <span className="text-xs text-cyan-400 font-medium">CONDUTAS RECOMENDADAS</span>
                    </div>
                    <div className="space-y-2">
                      <div className="flex items-center gap-2">
                        <div className="w-1.5 h-1.5 rounded-full bg-cyan-400" />
                        <p className="text-zinc-300 text-sm">Suplementação de probióticos específicos</p>
                      </div>
                      <div className="flex items-center gap-2">
                        <div className="w-1.5 h-1.5 rounded-full bg-cyan-400" />
                        <p className="text-zinc-300 text-sm">Dieta rica em fibras prebióticas</p>
                      </div>
                      <div className="flex items-center gap-2">
                        <div className="w-1.5 h-1.5 rounded-full bg-cyan-400" />
                        <p className="text-zinc-300 text-sm">Reavaliação em 90 dias</p>
                      </div>
                    </div>
                  </div>
                </div>
              </div>

              {/* Floating accent card */}
              <motion.div
                className="absolute -bottom-6 -right-6 hidden md:block"
                animate={{ y: [-5, 5, -5] }}
                transition={{ duration: 4, repeat: Infinity, ease: "easeInOut" }}
              >
                <div className="glass-card rounded-2xl p-4 glow-cyan">
                  <div className="flex items-center gap-3">
                    <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-cyan-400 to-blue-500 flex items-center justify-center text-white text-lg font-bold">
                      IA
                    </div>
                    <div>
                      <p className="text-white text-sm font-medium">Análise 98% precisa</p>
                      <p className="text-zinc-500 text-xs">Baseada em literatura científica</p>
                    </div>
                  </div>
                </div>
              </motion.div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
};

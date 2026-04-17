import { motion } from "framer-motion";
import { BrainCircuit, LineChart, FileText } from "lucide-react";

export const Features = () => {
  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.2,
      },
    },
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 30 },
    visible: { opacity: 1, y: 0, transition: { duration: 0.6 } },
  };

  return (
    <section className="py-24 px-6 md:px-12 bg-black/50 border-y border-white/5 relative z-10">
      <div className="max-w-6xl mx-auto">
        <div className="text-center mb-16">
          <h2 className="text-3xl md:text-5xl font-bold text-white mb-4">
            Por que usar a Metabioma?
          </h2>
          <p className="text-zinc-400 text-lg md:text-xl max-w-2xl mx-auto">
            Criada para otimizar sua rotina clínica e garantir resultados mais precisos.
          </p>
        </div>

        <motion.div 
          className="grid grid-cols-1 md:grid-cols-3 gap-8"
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-100px" }}
        >
          <motion.div variants={itemVariants} className="p-8 rounded-3xl bg-white/5 border border-white/10 hover:bg-white/[0.07] transition-colors relative overflow-hidden group">
            <div className="absolute top-0 right-0 w-32 h-32 bg-emerald-500/10 rounded-full blur-[50px] group-hover:bg-emerald-500/20 transition-colors" />
            <div className="w-14 h-14 rounded-2xl bg-emerald-500/20 border border-emerald-500/30 flex items-center justify-center mb-6 text-emerald-400">
              <BrainCircuit className="w-7 h-7" />
            </div>
            <h3 className="text-2xl font-semibold text-white mb-3 tracking-tight">IA Avançada</h3>
            <p className="text-zinc-400 leading-relaxed">
              Algoritmos de última geração projetados para cruzar dados clínicos com a mais alta literatura médica.
            </p>
          </motion.div>

          <motion.div variants={itemVariants} className="p-8 rounded-3xl bg-white/5 border border-white/10 hover:bg-white/[0.07] transition-colors relative overflow-hidden group">
            <div className="absolute top-0 right-0 w-32 h-32 bg-teal-500/10 rounded-full blur-[50px] group-hover:bg-teal-500/20 transition-colors" />
            <div className="w-14 h-14 rounded-2xl bg-teal-500/20 border border-teal-500/30 flex items-center justify-center mb-6 text-teal-400">
              <LineChart className="w-7 h-7" />
            </div>
            <h3 className="text-2xl font-semibold text-white mb-3 tracking-tight">Menos Achismos</h3>
            <p className="text-zinc-400 leading-relaxed">
              Visualize gráficos de tendências, marque os marcadores cruciais e pare de depender apenas da intuição.
            </p>
          </motion.div>

          <motion.div variants={itemVariants} className="p-8 rounded-3xl bg-white/5 border border-white/10 hover:bg-white/[0.07] transition-colors relative overflow-hidden group">
            <div className="absolute top-0 right-0 w-32 h-32 bg-cyan-500/10 rounded-full blur-[50px] group-hover:bg-cyan-500/20 transition-colors" />
            <div className="w-14 h-14 rounded-2xl bg-cyan-500/20 border border-cyan-500/30 flex items-center justify-center mb-6 text-cyan-400">
              <FileText className="w-7 h-7" />
            </div>
            <h3 className="text-2xl font-semibold text-white mb-3 tracking-tight">Prontuários em 1-Click</h3>
            <p className="text-zinc-400 leading-relaxed">
              Chega de perder tempo digitando. A inteligência artificial gera laudos elegantes e consistentes quase que imediatamente.
            </p>
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
};

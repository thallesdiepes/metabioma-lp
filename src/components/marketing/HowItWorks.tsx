import { motion } from "framer-motion";
import { Upload, BrainCircuit, FileCheck, MessageCircle } from "lucide-react";

const steps = [
  {
    number: "01",
    icon: Upload,
    title: "Envie o exame",
    description:
      "Faça upload da foto ou PDF de qualquer exame: sangue, microbioma, SIBO, nutrigenético e muitos outros. A plataforma aceita qualquer formato.",
    color: "emerald",
  },
  {
    number: "02",
    icon: BrainCircuit,
    title: "A IA analisa tudo",
    description:
      "Em segundos, a inteligência artificial lê o laudo, identifica os valores alterados, cruza com o histórico do paciente e compara com a literatura científica.",
    color: "teal",
  },
  {
    number: "03",
    icon: FileCheck,
    title: "Receba o resultado completo",
    description:
      "Você recebe um resumo clínico detalhado, com os pontos críticos destacados, condutas recomendadas, próximos passos e um plano de ação personalizado.",
    color: "cyan",
  },
  {
    number: "04",
    icon: MessageCircle,
    title: "Explique ao paciente",
    description:
      "Use o relatório visual e simplificado para explicar facilmente ao paciente o que cada resultado significa e quais são os próximos passos do tratamento.",
    color: "indigo",
  },
];

const colorMap: Record<string, { bg: string; border: string; text: string; line: string }> = {
  emerald: { bg: "bg-emerald-500/15", border: "border-emerald-500/30", text: "text-emerald-400", line: "from-emerald-500" },
  teal: { bg: "bg-teal-500/15", border: "border-teal-500/30", text: "text-teal-400", line: "from-teal-500" },
  cyan: { bg: "bg-cyan-500/15", border: "border-cyan-500/30", text: "text-cyan-400", line: "from-cyan-500" },
  indigo: { bg: "bg-indigo-500/15", border: "border-indigo-500/30", text: "text-indigo-400", line: "from-indigo-500" },
};

export const HowItWorks = () => {
  return (
    <section
      id="como-funciona"
      className="py-24 px-6 md:px-12 relative z-10 border-t border-white/5"
    >
      <div className="absolute top-0 right-0 w-[500px] h-[500px] bg-teal-500/5 rounded-full blur-[180px] pointer-events-none" />

      <div className="max-w-6xl mx-auto relative">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
          className="text-center mb-20"
        >
          <span className="text-emerald-400 text-sm font-semibold tracking-widest uppercase mb-4 block">
            Como Funciona
          </span>
          <h2 className="text-3xl md:text-5xl font-bold text-white mb-4 tracking-tight">
            Da foto do exame ao plano de ação
          </h2>
          <p className="text-zinc-400 text-lg md:text-xl max-w-2xl mx-auto">
            Em 4 passos simples, transforme laudos complexos em clareza para você e seu paciente.
          </p>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8 relative">
          {/* Connecting line (desktop only) */}
          <div className="hidden lg:block absolute top-16 left-[12%] right-[12%] h-[2px] bg-gradient-to-r from-emerald-500/30 via-cyan-500/30 to-indigo-500/30" />

          {steps.map((step, index) => {
            const colors = colorMap[step.color];
            const Icon = step.icon;
            return (
              <motion.div
                key={step.number}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
                className="relative flex flex-col items-center text-center"
              >
                {/* Step number + icon */}
                <div className="relative mb-6">
                  <div
                    className={`w-16 h-16 rounded-2xl ${colors.bg} border ${colors.border} flex items-center justify-center ${colors.text} relative z-10`}
                  >
                    <Icon className="w-7 h-7" />
                  </div>
                  <span
                    className={`absolute -top-2 -right-2 w-7 h-7 rounded-full bg-zinc-900 border ${colors.border} flex items-center justify-center text-xs font-bold ${colors.text} z-20`}
                  >
                    {step.number}
                  </span>
                </div>

                <h3 className="text-xl font-semibold text-white mb-3">
                  {step.title}
                </h3>
                <p className="text-zinc-400 text-sm leading-relaxed max-w-xs">
                  {step.description}
                </p>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
};

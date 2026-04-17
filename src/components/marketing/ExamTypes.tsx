import { motion } from "framer-motion";
import {
  TestTube2,
  Dna,
  Droplets,
  FlaskConical,
  Microscope,
  HeartPulse,
  Scan,
  Activity,
} from "lucide-react";

const exams = [
  {
    name: "Microbioma",
    description: "Análise completa da flora intestinal, diversidade bacteriana e disbiose",
    icon: Microscope,
    color: "emerald",
  },
  {
    name: "SIBO",
    description: "Supercrescimento bacteriano no intestino delgado com interpretação detalhada",
    icon: FlaskConical,
    color: "teal",
  },
  {
    name: "Metabolômica",
    description: "Perfil metabólico completo — ácidos orgânicos, aminoácidos e metabólitos",
    icon: Activity,
    color: "cyan",
  },
  {
    name: "Nutrigenético",
    description: "Mapa genético para nutrição personalizada: intolerâncias, metabolismo e riscos",
    icon: Dna,
    color: "indigo",
  },
  {
    name: "Lipidômica",
    description: "Perfil completo de ácidos graxos, omega-3/6, inflamação celular",
    icon: Droplets,
    color: "purple",
  },
  {
    name: "Exames de Sangue",
    description: "Hemogramas, hormônios, vitaminas, minerais — tudo interpretado de forma integrada",
    icon: HeartPulse,
    color: "rose",
  },
  {
    name: "Bioimpedância",
    description: "Composição corporal detalhada com análise de massa magra, gordura e hidratação",
    icon: Scan,
    color: "amber",
  },
  {
    name: "Coprológico",
    description: "Exame parasitológico e funcional de fezes com análise digestiva completa",
    icon: TestTube2,
    color: "lime",
  },
];

const colorMap: Record<string, { bg: string; border: string; text: string; glow: string }> = {
  emerald: {
    bg: "bg-emerald-500/10",
    border: "border-emerald-500/20",
    text: "text-emerald-400",
    glow: "group-hover:shadow-[0_0_30px_rgba(16,185,129,0.15)]",
  },
  teal: {
    bg: "bg-teal-500/10",
    border: "border-teal-500/20",
    text: "text-teal-400",
    glow: "group-hover:shadow-[0_0_30px_rgba(20,184,166,0.15)]",
  },
  cyan: {
    bg: "bg-cyan-500/10",
    border: "border-cyan-500/20",
    text: "text-cyan-400",
    glow: "group-hover:shadow-[0_0_30px_rgba(6,182,212,0.15)]",
  },
  indigo: {
    bg: "bg-indigo-500/10",
    border: "border-indigo-500/20",
    text: "text-indigo-400",
    glow: "group-hover:shadow-[0_0_30px_rgba(99,102,241,0.15)]",
  },
  purple: {
    bg: "bg-purple-500/10",
    border: "border-purple-500/20",
    text: "text-purple-400",
    glow: "group-hover:shadow-[0_0_30px_rgba(168,85,247,0.15)]",
  },
  rose: {
    bg: "bg-rose-500/10",
    border: "border-rose-500/20",
    text: "text-rose-400",
    glow: "group-hover:shadow-[0_0_30px_rgba(244,63,94,0.15)]",
  },
  amber: {
    bg: "bg-amber-500/10",
    border: "border-amber-500/20",
    text: "text-amber-400",
    glow: "group-hover:shadow-[0_0_30px_rgba(245,158,11,0.15)]",
  },
  lime: {
    bg: "bg-lime-500/10",
    border: "border-lime-500/20",
    text: "text-lime-400",
    glow: "group-hover:shadow-[0_0_30px_rgba(132,204,22,0.15)]",
  },
};

export const ExamTypes = () => {
  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: { staggerChildren: 0.08 },
    },
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 20, scale: 0.95 },
    visible: { opacity: 1, y: 0, scale: 1, transition: { duration: 0.4 } },
  };

  return (
    <section
      id="exames"
      className="py-24 px-6 md:px-12 relative z-10 border-t border-white/5"
    >
      {/* Background accent */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] bg-emerald-500/5 rounded-full blur-[200px] pointer-events-none" />

      <div className="max-w-6xl mx-auto relative">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
          className="text-center mb-16"
        >
          <span className="text-emerald-400 text-sm font-semibold tracking-widest uppercase mb-4 block">
            Exames Suportados
          </span>
          <h2 className="text-3xl md:text-5xl font-bold text-white mb-4 tracking-tight">
            Analise qualquer exame complexo
          </h2>
          <p className="text-zinc-400 text-lg md:text-xl max-w-2xl mx-auto">
            Basta enviar a foto ou o PDF. A IA lê, interpreta e destaca os pontos críticos em segundos.
          </p>
        </motion.div>

        <motion.div
          className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4"
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-50px" }}
        >
          {exams.map((exam) => {
            const colors = colorMap[exam.color];
            const Icon = exam.icon;
            return (
              <motion.div
                key={exam.name}
                variants={itemVariants}
                className={`group p-6 rounded-2xl glass-card glass-card-hover transition-all duration-300 cursor-default ${colors.glow}`}
              >
                <div
                  className={`w-12 h-12 rounded-xl ${colors.bg} border ${colors.border} flex items-center justify-center mb-4 ${colors.text}`}
                >
                  <Icon className="w-6 h-6" />
                </div>
                <h3 className="text-lg font-semibold text-white mb-2">
                  {exam.name}
                </h3>
                <p className="text-zinc-500 text-sm leading-relaxed">
                  {exam.description}
                </p>
              </motion.div>
            );
          })}
        </motion.div>
      </div>
    </section>
  );
};

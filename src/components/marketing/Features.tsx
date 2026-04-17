import { motion } from "framer-motion";
import {
  FileText,
  Mic,
  MessageSquareText,
  TrendingUp,
  BrainCircuit,
} from "lucide-react";

const features = [
  {
    icon: FileText,
    label: "Super Resumo",
    title: "Prontuário Inteligente",
    description:
      "Antes do paciente entrar, a plataforma já leu todos os exames passados, o histórico e as consultas anteriores. Em segundos, gera um resumo executivo completo — tudo mastigado e organizado na tela, sem folhear dezenas de páginas.",
    highlight: "Tudo pronto antes da consulta começar",
    color: "emerald",
  },
  {
    icon: BrainCircuit,
    label: "Análise IA",
    title: "Leitura e Análise Automática de Exames",
    description:
      "Envie fotos ou PDFs dos exames e a IA lê os resultados, destaca os pontos críticos, e te permite escolher o nível de detalhe: desde um resumo rápido até uma análise clínica extremamente detalhada com referências científicas.",
    highlight: "Horas de análise compactadas em segundos",
    color: "teal",
  },
  {
    icon: Mic,
    label: "Transcrição",
    title: "Consultas sem Digitação",
    description:
      "Ative a gravação e apenas converse com o paciente. Sem ficar de cabeça baixa anotando. A plataforma escuta, transcreve, organiza os sintomas discutidos e monta o plano de ação automaticamente no final da consulta.",
    highlight: "Olhe para o paciente, não para a tela",
    color: "cyan",
  },
  {
    icon: MessageSquareText,
    label: "Assistente",
    title: "Cruzamento Inteligente de Dados",
    description:
      "Um chat onde você faz perguntas complexas sobre o paciente. O superpoder: cruzar simultaneamente exame de sangue, exame genético e o que o paciente relatou — encontrando causas-raiz e conexões invisíveis entre os dados.",
    highlight: "Conecte pontos que nenhum humano conseguiria sozinho",
    color: "indigo",
  },
  {
    icon: TrendingUp,
    label: "Evolução",
    title: "Gráficos de Evolução do Paciente",
    description:
      "Transforma números e tabelas em gráficos visuais bonitos e intuitivos. Acompanhe a evolução real do tratamento e mostre ao paciente seus resultados ganhando forma ao longo do tempo, aumentando engajamento e confiança.",
    highlight: "Resultados visíveis, tratamento valorizado",
    color: "purple",
  },
];

const colorMap: Record<
  string,
  { bg: string; border: string; text: string; highlight: string }
> = {
  emerald: {
    bg: "bg-emerald-500/10",
    border: "border-emerald-500/20",
    text: "text-emerald-400",
    highlight: "bg-emerald-500/10 text-emerald-300 border-emerald-500/20",
  },
  teal: {
    bg: "bg-teal-500/10",
    border: "border-teal-500/20",
    text: "text-teal-400",
    highlight: "bg-teal-500/10 text-teal-300 border-teal-500/20",
  },
  cyan: {
    bg: "bg-cyan-500/10",
    border: "border-cyan-500/20",
    text: "text-cyan-400",
    highlight: "bg-cyan-500/10 text-cyan-300 border-cyan-500/20",
  },
  indigo: {
    bg: "bg-indigo-500/10",
    border: "border-indigo-500/20",
    text: "text-indigo-400",
    highlight: "bg-indigo-500/10 text-indigo-300 border-indigo-500/20",
  },
  purple: {
    bg: "bg-purple-500/10",
    border: "border-purple-500/20",
    text: "text-purple-400",
    highlight: "bg-purple-500/10 text-purple-300 border-purple-500/20",
  },
};

export const Features = () => {
  return (
    <section
      id="funcionalidades"
      className="py-24 px-6 md:px-12 relative z-10 border-t border-white/5"
    >
      <div className="absolute bottom-0 left-0 w-[500px] h-[500px] bg-indigo-500/5 rounded-full blur-[180px] pointer-events-none" />

      <div className="max-w-6xl mx-auto relative">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
          className="text-center mb-20"
        >
          <span className="text-emerald-400 text-sm font-semibold tracking-widest uppercase mb-4 block">
            Funcionalidades
          </span>
          <h2 className="text-3xl md:text-5xl font-bold text-white mb-4 tracking-tight">
            Tudo que você precisa, em um só lugar
          </h2>
          <p className="text-zinc-400 text-lg md:text-xl max-w-2xl mx-auto">
            Cada ferramenta foi projetada para economizar tempo, aumentar a
            precisão e elevar a experiência do paciente.
          </p>
        </motion.div>

        <div className="space-y-6">
          {features.map((feature, index) => {
            const colors = colorMap[feature.color];
            const Icon = feature.icon;
            const isEven = index % 2 === 0;

            return (
              <motion.div
                key={feature.label}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: index * 0.05 }}
                className="glass-card glass-card-hover rounded-3xl p-8 md:p-10 transition-all duration-300"
              >
                <div
                  className={`flex flex-col ${
                    isEven ? "md:flex-row" : "md:flex-row-reverse"
                  } gap-8 items-start md:items-center`}
                >
                  {/* Icon + Label side */}
                  <div className="flex-shrink-0 flex flex-col items-start md:items-center gap-3">
                    <div
                      className={`w-16 h-16 rounded-2xl ${colors.bg} border ${colors.border} flex items-center justify-center ${colors.text}`}
                    >
                      <Icon className="w-8 h-8" />
                    </div>
                    <span
                      className={`text-xs font-semibold tracking-wider uppercase ${colors.text}`}
                    >
                      {feature.label}
                    </span>
                  </div>

                  {/* Content side */}
                  <div className="flex-1">
                    <h3 className="text-2xl md:text-3xl font-bold text-white mb-3 tracking-tight">
                      {feature.title}
                    </h3>
                    <p className="text-zinc-400 text-base md:text-lg leading-relaxed mb-4">
                      {feature.description}
                    </p>
                    <div
                      className={`inline-flex items-center gap-2 px-4 py-2 rounded-full border text-sm font-medium ${colors.highlight}`}
                    >
                      <div
                        className={`w-2 h-2 rounded-full ${colors.text
                          .replace("text-", "bg-")
                          .replace("400", "400")}`}
                      />
                      {feature.highlight}
                    </div>
                  </div>
                </div>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
};

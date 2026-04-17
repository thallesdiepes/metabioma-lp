import { useState } from "react";
import { useForm } from "react-hook-form";
import { z } from "zod";
import { zodResolver } from "@hookform/resolvers/zod";
import { motion } from "framer-motion";
import { Loader2, Shield, Zap, Clock } from "lucide-react";
import { toast } from "sonner";

const formSchema = z.object({
  name: z.string().min(2, "Nome é obrigatório"),
  email: z.string().email("E-mail inválido"),
  profession: z.string().min(1, "Selecione uma especialidade"),
});

type FormValues = z.infer<typeof formSchema>;

export const PreSaveForm = () => {
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isSuccess, setIsSuccess] = useState(false);

  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm<FormValues>({
    resolver: zodResolver(formSchema),
  });

  const onSubmit = async (data: FormValues) => {
    setIsSubmitting(true);
    try {
      const response = await fetch(
        "https://n8n.srv1039535.hstgr.cloud/webhook/metabioma-lo",
        {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({
            name: data.name,
            email: data.email,
            profession: data.profession,
            source: "landing-page",
            timestamp: new Date().toISOString(),
          }),
        }
      );

      if (!response.ok) {
        throw new Error("Erro ao enviar");
      }

      toast.success("Inscrição confirmada!", {
        description:
          "Você entrou para a lista VIP e receberá as novidades em breve.",
      });
      setIsSuccess(true);
    } catch (error) {
      console.error("Webhook error:", error);
      toast.error("Erro ao enviar", {
        description:
          "Tente novamente em alguns instantes. Se o problema persistir, entre em contato.",
      });
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <section
      id="presave-form"
      className="py-24 px-6 md:px-12 relative z-10 border-t border-white/5"
    >
      {/* Background glow */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] bg-emerald-500/8 rounded-full blur-[200px] pointer-events-none" />

      <div className="max-w-5xl mx-auto relative">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
          {/* Benefit side */}
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
          >
            <span className="text-emerald-400 text-sm font-semibold tracking-widest uppercase mb-4 block">
              Acesso Antecipado
            </span>
            <h2 className="text-3xl md:text-4xl font-bold text-white mb-6 tracking-tight leading-tight">
              Seja um dos primeiros a usar o{" "}
              <span className="gradient-text">futuro da nutrição clínica</span>
            </h2>
            <p className="text-zinc-400 text-lg leading-relaxed mb-8">
              Cadastre-se para garantir acesso antecipado à plataforma e
              transforme a forma como você analisa, interpreta e conduz o
              tratamento dos seus pacientes.
            </p>

            <div className="space-y-4">
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-xl bg-emerald-500/10 border border-emerald-500/20 flex items-center justify-center text-emerald-400">
                  <Zap className="w-5 h-5" />
                </div>
                <div>
                  <p className="text-white font-medium text-sm">
                    Acesso prioritário
                  </p>
                  <p className="text-zinc-500 text-sm">
                    Entre antes da lista de espera
                  </p>
                </div>
              </div>
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-xl bg-teal-500/10 border border-teal-500/20 flex items-center justify-center text-teal-400">
                  <Clock className="w-5 h-5" />
                </div>
                <div>
                  <p className="text-white font-medium text-sm">
                    Condições exclusivas
                  </p>
                  <p className="text-zinc-500 text-sm">
                    Preço especial para early adopters
                  </p>
                </div>
              </div>
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-xl bg-cyan-500/10 border border-cyan-500/20 flex items-center justify-center text-cyan-400">
                  <Shield className="w-5 h-5" />
                </div>
                <div>
                  <p className="text-white font-medium text-sm">
                    Sem compromisso
                  </p>
                  <p className="text-zinc-500 text-sm">
                    Cadastro gratuito, cancele quando quiser
                  </p>
                </div>
              </div>
            </div>
          </motion.div>

          {/* Form side */}
          <motion.div
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.1 }}
          >
            <div className="glass-card rounded-3xl p-8 md:p-10 glow-emerald">
              {isSuccess ? (
                <div className="text-center py-8">
                  <div className="w-20 h-20 bg-emerald-500/20 text-emerald-400 rounded-full flex items-center justify-center mx-auto mb-6 text-4xl border border-emerald-500/30">
                    ✓
                  </div>
                  <h3 className="text-3xl font-bold text-white mb-4 tracking-tight">
                    Você está na lista!
                  </h3>
                  <p className="text-zinc-400 text-lg mb-8">
                    Fique de olho no seu e-mail. Entraremos em contato assim que
                    o acesso for liberado.
                  </p>
                  <button
                    onClick={() => setIsSuccess(false)}
                    className="text-zinc-500 hover:text-white transition-colors cursor-pointer"
                  >
                    Voltar
                  </button>
                </div>
              ) : (
                <>
                  <div className="text-center mb-8">
                    <h3 className="text-2xl font-bold text-white mb-2">
                      Garanta seu acesso
                    </h3>
                    <p className="text-zinc-500 text-sm">
                      Preencha seus dados e entre para a lista de early adopters
                    </p>
                  </div>

                  <form
                    onSubmit={handleSubmit(onSubmit)}
                    className="space-y-5"
                  >
                    <div>
                      <label
                        htmlFor="name"
                        className="block text-sm font-medium text-zinc-400 mb-2"
                      >
                        Nome Completo
                      </label>
                      <input
                        {...register("name")}
                        id="name"
                        type="text"
                        className="w-full bg-white/[0.03] border border-white/10 rounded-xl px-4 py-3.5 text-white placeholder:text-zinc-600 focus:outline-none focus:ring-2 focus:ring-emerald-500/50 focus:border-transparent transition-all"
                        placeholder="Dr. João Silva"
                      />
                      {errors.name && (
                        <p className="mt-2 text-sm text-red-400">
                          {errors.name.message}
                        </p>
                      )}
                    </div>

                    <div>
                      <label
                        htmlFor="email"
                        className="block text-sm font-medium text-zinc-400 mb-2"
                      >
                        E-mail Profissional
                      </label>
                      <input
                        {...register("email")}
                        id="email"
                        type="email"
                        className="w-full bg-white/[0.03] border border-white/10 rounded-xl px-4 py-3.5 text-white placeholder:text-zinc-600 focus:outline-none focus:ring-2 focus:ring-emerald-500/50 focus:border-transparent transition-all"
                        placeholder="joao@clinica.com.br"
                      />
                      {errors.email && (
                        <p className="mt-2 text-sm text-red-400">
                          {errors.email.message}
                        </p>
                      )}
                    </div>

                    <div>
                      <label
                        htmlFor="profession"
                        className="block text-sm font-medium text-zinc-400 mb-2"
                      >
                        Profissão
                      </label>
                      <div className="relative">
                        <select
                          {...register("profession")}
                          id="profession"
                          className="w-full bg-white/[0.03] border border-white/10 rounded-xl px-4 py-3.5 text-white focus:outline-none focus:ring-2 focus:ring-emerald-500/50 focus:border-transparent appearance-none transition-all"
                        >
                          <option value="" className="text-zinc-600 bg-zinc-900">
                            Selecione...
                          </option>
                          <option value="doctor" className="bg-zinc-900">
                            Médico(a)
                          </option>
                          <option value="nutritionist" className="bg-zinc-900">
                            Nutricionista
                          </option>
                          <option value="other" className="bg-zinc-900">
                            Outro profissional de saúde
                          </option>
                        </select>
                        <div className="pointer-events-none absolute inset-y-0 right-0 flex items-center px-4 text-zinc-500">
                          <svg
                            className="fill-current h-4 w-4"
                            xmlns="http://www.w3.org/2000/svg"
                            viewBox="0 0 20 20"
                          >
                            <path d="M9.293 12.95l.707.707L15.657 8l-1.414-1.414L10 10.828 5.757 6.586 4.343 8z" />
                          </svg>
                        </div>
                      </div>
                      {errors.profession && (
                        <p className="mt-2 text-sm text-red-400">
                          {errors.profession.message}
                        </p>
                      )}
                    </div>

                    <div className="pt-2">
                      <button
                        type="submit"
                        disabled={isSubmitting}
                        className="w-full cursor-pointer relative group overflow-hidden rounded-xl bg-gradient-to-r from-emerald-500 to-teal-500 px-6 py-4 text-white font-bold text-lg shadow-[0_0_30px_rgba(16,185,129,0.3)] hover:shadow-[0_0_50px_rgba(16,185,129,0.4)] transition-all flex items-center justify-center disabled:opacity-60"
                      >
                        <span className="relative z-10 flex items-center gap-2">
                          {isSubmitting ? (
                            <>
                              <Loader2 className="w-5 h-5 animate-spin" />
                              Processando...
                            </>
                          ) : (
                            "Garantir Meu Acesso"
                          )}
                        </span>
                      </button>
                    </div>

                    <p className="text-center text-zinc-600 text-xs">
                      Ao se cadastrar, você concorda com nossos termos de uso e
                      política de privacidade.
                    </p>
                  </form>
                </>
              )}
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
};

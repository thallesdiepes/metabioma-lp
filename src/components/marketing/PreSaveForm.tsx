import { useState } from "react";
import { useForm } from "react-hook-form";
import { z } from "zod";
import { zodResolver } from "@hookform/resolvers/zod";
import { motion } from "framer-motion";
import { Loader2 } from "lucide-react";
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
    // Simulating API call
    await new Promise((resolve) => setTimeout(resolve, 1500));
    console.log("Lead captured:", data);
    
    toast.success("Inscrição confirmada!", {
      description: "Você entrou para a lista VIP e receberá as novidades em breve.",
    });
    
    setIsSubmitting(false);
    setIsSuccess(true);
  };

  return (
    <section id="presave-form" className="py-24 px-6 md:px-12 relative z-10">
      <div className="max-w-xl mx-auto relative">
        <div className="absolute inset-0 bg-gradient-to-r from-emerald-500/20 to-teal-500/20 blur-[80px] -z-10 rounded-[40px]" />
        
        <motion.div 
          initial={{ opacity: 0, scale: 0.95 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
          className="bg-zinc-900/80 backdrop-blur-xl border border-white/10 p-8 md:p-12 rounded-[2rem] shadow-2xl"
        >
          {isSuccess ? (
            <div className="text-center py-12">
              <div className="w-20 h-20 bg-emerald-500/20 text-emerald-400 rounded-full flex items-center justify-center mx-auto mb-6 text-4xl">
                ✓
              </div>
              <h3 className="text-3xl font-bold text-white mb-4 tracking-tight">Você está na lista VIP!</h3>
              <p className="text-zinc-400 text-lg mb-8">
                Fique de olho no seu e-mail. Entraremos em contato assim que o acesso for liberado para os primeiros usuários.
              </p>
              <button 
                onClick={() => setIsSuccess(false)}
                className="text-zinc-500 hover:text-white transition-colors"
              >
                Voltar
              </button>
            </div>
          ) : (
            <>
              <div className="text-center mb-10">
                <h2 className="text-3xl font-bold text-white mb-3">Garanta seu acesso antecipado</h2>
                <p className="text-zinc-400">Preencha seus dados para ser um dos primeiros a experimentar a Metabioma no lançamento oficial.</p>
              </div>

              <form onSubmit={handleSubmit(onSubmit)} className="space-y-6">
                <div>
                  <label htmlFor="name" className="block text-sm font-medium text-zinc-300 mb-2">Nome Completo</label>
                  <input
                    {...register("name")}
                    id="name"
                    type="text"
                    className="w-full bg-black/50 border border-white/10 rounded-xl px-4 py-3 text-white placeholder:text-zinc-600 focus:outline-none focus:ring-2 focus:ring-emerald-500/50 transition-all"
                    placeholder="Dr. João Silva"
                  />
                  {errors.name && <p className="mt-2 text-sm text-red-500">{errors.name.message}</p>}
                </div>

                <div>
                  <label htmlFor="email" className="block text-sm font-medium text-zinc-300 mb-2">E-mail Profissional</label>
                  <input
                    {...register("email")}
                    id="email"
                    type="email"
                    className="w-full bg-black/50 border border-white/10 rounded-xl px-4 py-3 text-white placeholder:text-zinc-600 focus:outline-none focus:ring-2 focus:ring-emerald-500/50 transition-all"
                    placeholder="joao@clinica.com.br"
                  />
                  {errors.email && <p className="mt-2 text-sm text-red-500">{errors.email.message}</p>}
                </div>

                <div>
                  <label htmlFor="profession" className="block text-sm font-medium text-zinc-300 mb-2">Profissão</label>
                  <div className="relative">
                    <select
                      {...register("profession")}
                      id="profession"
                      className="w-full bg-black/50 border border-white/10 rounded-xl px-4 py-3 text-white focus:outline-none focus:ring-2 focus:ring-emerald-500/50 appearance-none transition-all"
                    >
                      <option value="" className="text-zinc-600 bg-zinc-900">Selecione...</option>
                      <option value="doctor" className="bg-zinc-900">Médico(a)</option>
                      <option value="nutritionist" className="bg-zinc-900">Nutricionista</option>
                      <option value="other" className="bg-zinc-900">Outro profissional de saúde</option>
                    </select>
                    <div className="pointer-events-none absolute inset-y-0 right-0 flex items-center px-4 text-zinc-400">
                      <svg className="fill-current h-4 w-4" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 20 20"><path d="M9.293 12.95l.707.707L15.657 8l-1.414-1.414L10 10.828 5.757 6.586 4.343 8z"/></svg>
                    </div>
                  </div>
                  {errors.profession && <p className="mt-2 text-sm text-red-500">{errors.profession.message}</p>}
                </div>

                <div className="pt-4">
                  <button
                    type="submit"
                    disabled={isSubmitting}
                    className="w-full relative group overflow-hidden rounded-xl bg-emerald-500 px-6 py-4 text-white font-bold text-lg shadow-[0_0_20px_rgba(16,185,129,0.3)] hover:shadow-[0_0_30px_rgba(16,185,129,0.5)] transition-all flex items-center justify-center"
                  >
                    <div className="absolute inset-0 w-full h-full bg-gradient-to-r from-emerald-500 to-teal-500 opacity-100 group-hover:opacity-80 transition-opacity" />
                    <span className="relative z-10 flex items-center gap-2">
                      {isSubmitting ? (
                        <>
                          <Loader2 className="w-5 h-5 animate-spin" />
                          Processando...
                        </>
                      ) : (
                        "Entrar para a Lista VIP"
                      )}
                    </span>
                  </button>
                </div>
              </form>
            </>
          )}
        </motion.div>
      </div>
    </section>
  );
};

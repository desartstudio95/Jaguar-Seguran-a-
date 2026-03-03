import { motion } from 'motion/react';
import { Shield, Lock, Eye, FileText } from 'lucide-react';

const PrivacyPolicy = () => {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: -20 }}
      transition={{ duration: 0.5 }}
      className="pt-24 pb-16 bg-neutral-950 min-h-screen"
    >
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-12">
          <div className="inline-flex items-center justify-center w-16 h-16 rounded-full bg-red-600/10 mb-6">
            <Shield className="w-8 h-8 text-red-600" />
          </div>
          <h1 className="text-3xl md:text-4xl font-black text-white uppercase tracking-tighter mb-4">
            Política de Privacidade
          </h1>
          <p className="text-gray-400 max-w-2xl mx-auto">
            A sua privacidade é nossa prioridade. Entenda como coletamos, usamos e protegemos seus dados.
          </p>
        </div>

        <div className="space-y-8 text-gray-300 leading-relaxed">
          <section className="bg-neutral-900/50 p-8 rounded-2xl border border-neutral-800">
            <div className="flex items-center gap-3 mb-4">
              <FileText className="w-6 h-6 text-red-600" />
              <h2 className="text-xl font-bold text-white uppercase">1. Introdução</h2>
            </div>
            <p>
              A Jaguar Segurança ("nós", "nosso") está comprometida em proteger a sua privacidade. Esta Política de Privacidade explica como coletamos, usamos, divulgamos e protegemos suas informações quando você visita nosso site ou utiliza nossos serviços.
            </p>
          </section>

          <section className="bg-neutral-900/50 p-8 rounded-2xl border border-neutral-800">
            <div className="flex items-center gap-3 mb-4">
              <Eye className="w-6 h-6 text-red-600" />
              <h2 className="text-xl font-bold text-white uppercase">2. Coleta de Informações</h2>
            </div>
            <p className="mb-4">
              Podemos coletar informações sobre você de várias maneiras, incluindo:
            </p>
            <ul className="list-disc pl-5 space-y-2 text-gray-400">
              <li>
                <strong className="text-white">Informações Pessoais:</strong> Nome, endereço de e-mail, número de telefone e outras informações que você nos fornece voluntariamente ao preencher formulários de contato.
              </li>
              <li>
                <strong className="text-white">Dados de Navegação:</strong> Informações sobre seu dispositivo, endereço IP, tipo de navegador e páginas visitadas, coletadas automaticamente através de cookies e tecnologias similares.
              </li>
            </ul>
          </section>

          <section className="bg-neutral-900/50 p-8 rounded-2xl border border-neutral-800">
            <div className="flex items-center gap-3 mb-4">
              <Lock className="w-6 h-6 text-red-600" />
              <h2 className="text-xl font-bold text-white uppercase">3. Uso das Informações</h2>
            </div>
            <p className="mb-4">
              Utilizamos as informações coletadas para:
            </p>
            <ul className="list-disc pl-5 space-y-2 text-gray-400">
              <li>Fornecer, operar e manter nossos serviços.</li>
              <li>Melhorar, personalizar e expandir nosso site.</li>
              <li>Entender e analisar como você utiliza nosso site.</li>
              <li>Desenvolver novos produtos, serviços, características e funcionalidades.</li>
              <li>Comunicar com você, seja diretamente ou através de um de nossos parceiros, inclusive para atendimento ao cliente.</li>
            </ul>
          </section>

          <section className="bg-neutral-900/50 p-8 rounded-2xl border border-neutral-800">
            <div className="flex items-center gap-3 mb-4">
              <Shield className="w-6 h-6 text-red-600" />
              <h2 className="text-xl font-bold text-white uppercase">4. Segurança dos Dados</h2>
            </div>
            <p>
              Implementamos medidas de segurança técnicas e organizacionais apropriadas para proteger suas informações pessoais contra acesso não autorizado, alteração, divulgação ou destruição. No entanto, nenhum método de transmissão pela Internet ou armazenamento eletrônico é 100% seguro.
            </p>
          </section>

          <section className="bg-neutral-900/50 p-8 rounded-2xl border border-neutral-800">
            <h2 className="text-xl font-bold text-white uppercase mb-4">5. Contato</h2>
            <p>
              Se você tiver dúvidas sobre esta Política de Privacidade, entre em contato conosco através dos canais de atendimento disponíveis em nosso site.
            </p>
          </section>
        </div>
      </div>
    </motion.div>
  );
};

export default PrivacyPolicy;


import React from 'react';

const PrivacyPolicy: React.FC = () => {
  return (
    <div className="py-20 bg-slate-100 min-h-screen">
      <div className="max-w-4xl mx-auto px-4">
        <div className="bg-white rounded-[3rem] p-12 md:p-16 shadow-2xl border border-slate-100">
          <h1 className="text-3xl font-black text-blue-900 mb-10 playfair border-b-4 border-amber-500 pb-4 inline-block">Política de Privacidade</h1>
          
          <div className="prose prose-slate max-w-none space-y-8 text-slate-600 font-medium leading-relaxed">
            <p>Esta Política de Privacidade descreve como o nosso aplicativo coleta, utiliza e protege as informações pessoais de seus usuários e clientes. Ao utilizar nossos serviços, você concorda com os termos aqui descritos.</p>
            
            <section>
              <h2 className="text-xl font-black text-slate-900 mb-4 uppercase tracking-wider text-xs">1. Coleta de Informações</h2>
              <p>Nós coletamos informações que você nos fornece diretamente e dados coletados automaticamente:</p>
              <ul className="list-disc pl-5 space-y-2 mt-2">
                <li><span className="font-bold text-blue-900">Informações Pessoais:</span> Nome, e-mail, telefone, endereço e CPF (quando necessário para faturamento).</li>
                <li><span className="font-bold text-blue-900">Dados de Navegação:</span> Endereço IP, tipo de navegador e tempo de permanência (via cookies).</li>
                <li><span className="font-bold text-blue-900">Dados de Pagamento:</span> Processados por parceiros externos, não armazenamos dados de cartão de crédito.</li>
              </ul>
            </section>

            <section>
              <h2 className="text-xl font-black text-slate-900 mb-4 uppercase tracking-wider text-xs">2. Uso das Informações</h2>
              <p>As informações coletadas são utilizadas para operar e manter nossos serviços, processar transações, enviar comunicações importantes e cumprir obrigações legais.</p>
            </section>

            <section>
              <h2 className="text-xl font-black text-slate-900 mb-4 uppercase tracking-wider text-xs">3. Compartilhamento de Dados</h2>
              <p>Não vendemos nem alugamos seus dados pessoais. Podemos compartilhar informações com provedores de serviço (hospedagem, pagamentos) ou por obrigação legal.</p>
            </section>

            <section>
              <h2 className="text-xl font-black text-slate-900 mb-4 uppercase tracking-wider text-xs">4. LGPD</h2>
              <p>De acordo com a Lei Geral de Proteção de Dados, você tem o direito de acessar, corrigir ou excluir seus dados pessoais a qualquer momento.</p>
            </section>

            <div className="mt-12 p-6 bg-slate-50 rounded-2xl border border-slate-100 italic">
              Se tiver dúvidas sobre esta Política, entre em contato: <span className="text-blue-900 font-black">proworkbr.app@gmail.com</span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default PrivacyPolicy;

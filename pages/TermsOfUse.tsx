
import React from 'react';

const TermsOfUse: React.FC = () => {
  return (
    <div className="py-20 bg-slate-100 min-h-screen">
      <div className="max-w-4xl mx-auto px-4">
        <div className="bg-white rounded-[3rem] p-12 md:p-16 shadow-2xl border border-slate-100">
          <h1 className="text-3xl font-black text-blue-900 mb-10 playfair border-b-4 border-amber-500 pb-4 inline-block">Termos e Condições de Uso</h1>
          
          <div className="prose prose-slate max-w-none space-y-8 text-slate-600 font-medium leading-relaxed">
            <section>
              <h2 className="text-xl font-black text-slate-900 mb-4 uppercase tracking-wider text-xs">1. Aceitação dos Termos</h2>
              <p>Ao utilizar este site ou serviço, você declara que tem plena capacidade civil para aceitar estes termos. Se você não concordar com qualquer parte deste documento, não deverá utilizar nossos serviços.</p>
            </section>

            <section>
              <h2 className="text-xl font-black text-slate-900 mb-4 uppercase tracking-wider text-xs">2. Cadastro e Segurança</h2>
              <p>O usuário compromete-se a fornecer informações verdadeiras. A conta é pessoal e intransferível. Você é o único responsável por sua senha.</p>
            </section>

            <section>
              <h2 className="text-xl font-black text-slate-900 mb-4 uppercase tracking-wider text-xs">3. Pagamentos e Reembolsos</h2>
              <p>Valores: R$ 29,90 mensais para profissionais. Não há reembolso uma vez que o serviço pode ser cancelado a qualquer momento com interrupção do pagamento imediata.</p>
            </section>

            <section>
              <h2 className="text-xl font-black text-slate-900 mb-4 uppercase tracking-wider text-xs">4. Foro</h2>
              <p>Estes termos são regidos pelas leis da República Federativa do Brasil, elegendo-se o foro da comarca de Catalão/GO para dirimir quaisquer controvérsias.</p>
            </section>
          </div>
        </div>
      </div>
    </div>
  );
};

export default TermsOfUse;

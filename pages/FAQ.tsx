
import React from 'react';

const FAQ: React.FC = () => {
  const faqs = [
    {
      q: "Quais profissionais podem se cadastrar?",
      a: "Profissionais que prestam serviços em qualquer área, desde que Pessoa Física."
    },
    {
      q: "Quem pode indicar?",
      a: "Todo usuário cadastrado na plataforma, desde que tenha contratado o serviço profissional."
    },
    {
      q: "Qual o valor para cadastro?",
      a: "Somente os profissionais pagam uma taxa de R$ 29,90 por mês para manter o seu cadastro ativo. Para usuários o cadastro é gratuito, servindo para contatar e indicar o profissional."
    },
    {
      q: "Por quanto tempo o cadastro fica ativo?",
      a: "Até o cancelamento da sua assinatura, que pode ser feito a qualquer momento diretamente na plataforma."
    },
    {
      q: "Quais cidades estão disponíveis o serviço?",
      a: "Qualquer cidade do Brasil, desde que tenha profissional cadastrado."
    }
  ];

  return (
    <div className="py-20 bg-slate-100 min-h-screen">
      <div className="max-w-4xl mx-auto px-4">
        <h1 className="text-4xl font-black text-blue-900 playfair mb-12 text-center">Perguntas Frequentes</h1>
        <div className="space-y-6">
          {faqs.map((f, i) => (
            <div key={i} className="bg-white rounded-[2rem] p-8 shadow-xl border border-slate-100 hover:border-amber-500/30 transition-all">
              <h3 className="text-xl font-black text-blue-900 mb-3">{f.q}</h3>
              <p className="text-slate-500 font-medium leading-relaxed">{f.a}</p>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default FAQ;

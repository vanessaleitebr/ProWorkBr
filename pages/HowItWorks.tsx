
import React from 'react';

const HowItWorks: React.FC = () => {
  return (
    <div className="py-20 bg-slate-100 min-h-screen">
      <div className="max-w-4xl mx-auto px-4">
        <div className="bg-white rounded-[3rem] p-12 md:p-16 shadow-2xl border border-amber-500/10">
          <div className="mb-10 text-center">
            <div className="gold-gradient inline-block p-4 rounded-2xl text-blue-900 mb-6 shadow-xl">
              <i className="fas fa-info-circle text-3xl"></i>
            </div>
            <h1 className="text-4xl font-black text-blue-900 playfair mb-4">Como Funciona</h1>
            <div className="w-20 h-1 gold-gradient mx-auto rounded-full"></div>
          </div>
          
          <div className="space-y-8 text-slate-600 leading-relaxed text-lg text-center md:text-left">
            <p className="font-medium">
              A <span className="text-blue-900 font-black">Pro Work Br</span> é uma página de indicação profissional. Se você é profissional, basta fazer o seu cadastro e disponibilizar o seu serviço.
            </p>
            <p className="font-medium">
              Se você é usuário, faça o cadastro para ter acesso ao profissional do seu interesse. É simples e fácil.
            </p>
            <div className="p-8 bg-blue-900 rounded-3xl text-white shadow-xl relative overflow-hidden">
              <i className="fas fa-quote-left absolute top-4 left-4 text-blue-800 text-6xl opacity-30"></i>
              <p className="relative z-10 font-bold italic">
                "E cada vez que você contratar o serviço, será disponibilizado para você indicar o profissional, aumentando a sua visibilidade na plataforma. Quanto mais indicações, maiores as chances de ser contatado por um novo cliente."
              </p>
            </div>
            <p className="font-medium">
              A Pro Work nasceu da ideia de unir em um só lugar as indicações profissionais da sua cidade, como forma de atender a demanda da procura por esse tipo de referência.
            </p>
            <p className="text-blue-900 font-black text-2xl pt-6 playfair">
              Sejam bem vindos(as) à Pro Work Br!
            </p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default HowItWorks;


import React from 'react';

const ReferPlatform: React.FC = () => {
  const officialLink = "https://proworkbr.netlify.app/";

  const handleCopy = () => {
    navigator.clipboard.writeText(officialLink);
    alert("Link copiado! Compartilhe com seus contatos.");
  };

  return (
    <div className="py-20 bg-slate-100 min-h-screen flex items-center justify-center px-4">
      <div className="max-w-2xl w-full bg-blue-900 rounded-[3rem] p-12 md:p-16 shadow-2xl text-center relative overflow-hidden border border-amber-500/30">
        <div className="absolute inset-0 opacity-10">
          <div className="grid grid-cols-6 h-full">
            {[...Array(36)].map((_, i) => <div key={i} className="border border-amber-500/20"></div>)}
          </div>
        </div>

        <div className="relative z-10">
          <div className="gold-gradient w-20 h-20 rounded-full flex items-center justify-center text-blue-900 text-3xl mx-auto mb-8 shadow-xl">
            <i className="fas fa-share-alt"></i>
          </div>
          <h1 className="text-4xl font-black text-white playfair mb-6 leading-tight">Indique o <br/><span className="gold-text">ProWorkBr</span></h1>
          <p className="text-blue-100 mb-12 font-medium text-lg leading-relaxed">
            Ajude a nossa comunidade a crescer. Compartilhe o link da plataforma e ajude bons profissionais a serem encontrados.
          </p>
          
          <div className="bg-white/10 backdrop-blur-md rounded-2xl p-6 border border-white/20 mb-10 flex flex-col md:flex-row items-center gap-4">
            <code className="text-amber-400 font-black text-sm break-all flex-grow">{officialLink}</code>
            <button 
              onClick={handleCopy}
              className="gold-gradient text-blue-900 px-8 py-3 rounded-xl font-black uppercase text-xs tracking-widest shadow-lg hover:scale-105 transition-transform whitespace-nowrap"
            >
              Copiar Link
            </button>
          </div>

          <p className="text-blue-300 text-[10px] font-black uppercase tracking-widest">
            Juntos construímos o futuro do trabalho de elite.
          </p>
        </div>
      </div>
    </div>
  );
};

export default ReferPlatform;


import React from 'react';
import { Professional } from '../types';

interface ProfessionalCardProps {
  pro: Professional;
  isLoggedIn: boolean;
  onHire?: () => void;
}

const ProfessionalCard: React.FC<ProfessionalCardProps> = ({ pro, isLoggedIn, onHire }) => {
  return (
    <div className="premium-card rounded-[2.5rem] p-8 relative overflow-hidden group">
      <div className="flex justify-between items-start mb-6">
        <div className="w-16 h-16 bg-blue-900 rounded-2xl flex items-center justify-center text-amber-400 text-2xl font-bold border border-amber-500/30 group-hover:border-amber-500 transition-colors">
          {pro.fullName.charAt(0)}
        </div>
        <div className="text-right">
          <div className="flex items-center text-amber-600 text-sm font-black mb-1">
            <i className="fas fa-award mr-1.5"></i>
            {pro.referralsCount || 0} Indicações
          </div>
          <div className="text-[10px] text-slate-400 font-bold uppercase tracking-widest">
            <i className="fas fa-map-marker-alt mr-1 text-blue-900"></i> {pro.city} - {pro.state}
          </div>
        </div>
      </div>

      <h3 className="text-xl font-bold text-slate-900 mb-1 leading-tight">{pro.fullName}</h3>
      <div className="flex items-center space-x-2 mb-4">
        <span className="text-blue-900 font-black text-xs uppercase tracking-wider bg-blue-50 px-2 py-0.5 rounded">{pro.category}</span>
        <span className="text-slate-300">•</span>
        <span className="text-slate-500 font-medium text-xs">{pro.profession}</span>
      </div>
      
      <p className="text-slate-500 text-sm line-clamp-3 mb-6 min-h-[60px] leading-relaxed">
        {pro.bio || "Membro verificado com excelência comprovada em nossa rede."}
      </p>

      {isLoggedIn ? (
        <button 
          onClick={onHire}
          className="w-full flex items-center justify-center bg-blue-900 text-amber-400 border border-amber-500/40 font-black py-4 rounded-2xl hover:bg-slate-900 transition-all shadow-lg uppercase tracking-widest text-xs"
        >
          <i className="fab fa-whatsapp mr-2 text-lg"></i>
          Solicitar Contato
        </button>
      ) : (
        <div className="p-4 bg-slate-50 rounded-2xl border border-slate-100 text-center">
          <p className="text-blue-900 text-[10px] font-black mb-1 uppercase tracking-widest">Acesso Reservado</p>
          <p className="text-slate-400 text-[10px] mb-3">Cadastre-se para ver contatos e indicar.</p>
        </div>
      )}
      
      <div className="mt-6 pt-6 border-t border-slate-100 flex justify-between items-center text-[10px] text-slate-400 uppercase font-bold tracking-widest">
        <span>@{pro.username}</span>
        <div className="flex items-center gap-1 text-blue-900">
          <i className="fas fa-check-circle"></i> Verificado
        </div>
      </div>
    </div>
  );
};

export default ProfessionalCard;


import React, { useState } from 'react';
import { Professional, EntityType, Hire, PaymentMethod } from '../types';
import { COLORS, PRICING, PIX_KEY, PROFESSION_CATEGORIES, BRAZILIAN_STATES } from '../constants';

interface ProDashboardProps {
  pro: Professional;
  onUpdatePro: (pro: Professional) => void;
  hires: Hire[];
  setHires: (hires: Hire[]) => void;
}

const ProDashboard: React.FC<ProDashboardProps> = ({ pro, onUpdatePro, hires, setHires }) => {
  const [activeTab, setActiveTab] = useState<'overview' | 'hires' | 'settings' | 'billing'>('overview');
  const [isEditingPayment, setIsEditingPayment] = useState(false);
  
  // Estados para edição de perfil
  const [isEditing, setIsEditing] = useState(false);
  const [editData, setEditData] = useState<Professional>(pro);

  // Estados para troca de senha
  const [showPasswordChange, setShowPasswordChange] = useState(false);
  const [passwords, setPasswords] = useState({ current: '', next: '', confirm: '' });
  const [passError, setPassError] = useState('');

  // Contratações destinadas a este profissional
  const proHires = hires.filter(h => h.proId === pro.id);

  // Trava Comercial de Acesso
  if (!pro.isPaid) {
    return (
      <div className="min-h-screen bg-slate-900 flex items-center justify-center p-4">
        <div className="max-w-xl w-full bg-white rounded-[3rem] p-12 text-center shadow-[0_0_80px_rgba(212,175,55,0.15)] border border-amber-500/20 animate-in fade-in zoom-in duration-700">
          <div className="w-24 h-24 gold-gradient text-blue-900 rounded-3xl flex items-center justify-center text-4xl mx-auto mb-8 shadow-2xl rotate-3">
            <i className="fas fa-lock"></i>
          </div>
          <h2 className="text-3xl font-black text-blue-900 playfair mb-4 italic uppercase tracking-tighter">Assinatura Pendente</h2>
          <p className="text-slate-600 font-medium mb-10 leading-relaxed px-4">
            Olá, <span className="font-bold">{pro.fullName.split(' ')[0]}</span>! Sua conta foi criada com sucesso. Agora, para começar a receber contatos e aparecer nas buscas dos clientes, ative seu plano de hospedagem profissional.
          </p>
          <div className="space-y-4">
            <button 
              onClick={() => window.open("https://mpago.la/1JqERgH", "_blank")}
              className="w-full py-5 gold-gradient text-blue-900 rounded-2xl font-black uppercase tracking-widest text-xs shadow-2xl hover:scale-105 transition-all"
            >
              Ativar Meu Plano Agora <i className="fas fa-bolt ml-2"></i>
            </button>
            <div className="pt-8 border-t border-slate-100">
              <p className="text-[10px] text-slate-400 uppercase font-black tracking-widest leading-loose">
                {/* FIX: Using entityType to determine pricing instead of non-existent UNIQUE property */}
                Plano ProWorkBr Elite: R$ {(pro.entityType === EntityType.PJ ? PRICING.PJ : PRICING.PF).toFixed(2).replace('.', ',')} / mês <br/>
                <span className="text-blue-900">Liberação instantânea após confirmação do Mercado Pago.</span>
              </p>
            </div>
          </div>
        </div>
      </div>
    );
  }

  const handleConfirmByPro = (hireId: string) => {
    const updated = hires.map(h => {
      if (h.id === hireId) {
        const isConfirmedByBoth = h.confirmedByClient && true;
        return { 
          ...h, 
          confirmedByPro: true, 
          status: isConfirmedByBoth ? 'CONFIRMED' as const : h.status 
        };
      }
      return h;
    });
    setHires(updated);
    alert("Você confirmou a contratação! Caso o cliente também já tenha confirmado, a indicação será liberada para ele.");
  };

  const handleShareMyReview = (comment: string, client: string) => {
    const text = encodeURIComponent(`Olha o que o cliente ${client} disse sobre o meu trabalho como ${pro.profession} no ProWorkBr: "${comment}". Faça seu orçamento também!`);
    window.open(`https://wa.me/?text=${text}`, '_blank');
  };

  const handleCancelSubscription = () => {
    if (confirm("Tem certeza que deseja cancelar sua recorrência? Seu perfil deixará de ser visível ao fim do ciclo atual.")) {
      alert("Recorrência cancelada com sucesso. Você ainda terá acesso até o fim do período pago.");
    }
  };

  const handleUpdateProfile = (e: React.FormEvent) => {
    e.preventDefault();
    onUpdatePro(editData);
    setIsEditing(false);
    alert("Seus dados profissionais foram atualizados com sucesso!");
  };

  const handlePasswordUpdate = (e: React.FormEvent) => {
    e.preventDefault();
    setPassError('');

    if (passwords.current !== pro.password) {
      setPassError('A senha atual informada está incorreta.');
      return;
    }
    if (passwords.next.length < 6) {
      setPassError('A nova senha deve ter no mínimo 6 caracteres.');
      return;
    }
    if (passwords.next !== passwords.confirm) {
      setPassError('A confirmação da nova senha não confere.');
      return;
    }

    const updatedPro = { ...pro, password: passwords.next };
    onUpdatePro(updatedPro);
    setShowPasswordChange(false);
    setPasswords({ current: '', next: '', confirm: '' });
    alert("Sua senha de profissional foi alterada com sucesso!");
  };

  return (
    <div className="py-12 bg-slate-100 min-h-screen">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col md:flex-row gap-8">
          
          <aside className="w-full md:w-72 space-y-3">
            <div className="bg-blue-900 rounded-3xl p-6 mb-6 border border-amber-500/30 shadow-lg">
              <p className="text-amber-500 text-[10px] font-black uppercase tracking-widest mb-1">Status do Perfil</p>
              <h4 className="text-white font-bold flex items-center">
                <span className="w-2 h-2 bg-emerald-500 rounded-full mr-2 animate-pulse"></span>
                Ativo e Verificado
              </h4>
            </div>

            <nav className="space-y-2">
              <button 
                onClick={() => setActiveTab('overview')}
                className={`w-full flex items-center space-x-3 px-6 py-4 rounded-2xl font-black text-xs uppercase tracking-widest transition-all ${activeTab === 'overview' ? 'bg-blue-900 text-amber-400 shadow-xl border border-amber-500/30' : 'bg-white text-slate-500 hover:bg-blue-50'}`}
              >
                <i className="fas fa-chart-line w-5"></i>
                <span>Métricas</span>
              </button>
              <button 
                onClick={() => setActiveTab('hires')}
                className={`w-full flex items-center space-x-3 px-6 py-4 rounded-2xl font-black text-xs uppercase tracking-widest transition-all ${activeTab === 'hires' ? 'bg-blue-900 text-amber-400 shadow-xl border border-amber-500/30' : 'bg-white text-slate-500 hover:bg-blue-50'}`}
              >
                <i className="fas fa-handshake w-5"></i>
                <span>Contratações</span>
              </button>
              <button 
                onClick={() => setActiveTab('billing')}
                className={`w-full flex items-center space-x-3 px-6 py-4 rounded-2xl font-black text-xs uppercase tracking-widest transition-all ${activeTab === 'billing' ? 'bg-blue-900 text-amber-400 shadow-xl border border-amber-500/30' : 'bg-white text-slate-500 hover:bg-blue-50'}`}
              >
                <i className="fas fa-wallet w-5"></i>
                <span>Assinatura</span>
              </button>
              <button 
                onClick={() => setActiveTab('settings')}
                className={`w-full flex items-center space-x-3 px-6 py-4 rounded-2xl font-black text-xs uppercase tracking-widest transition-all ${activeTab === 'settings' ? 'bg-blue-900 text-amber-400 shadow-xl border border-amber-500/30' : 'bg-white text-slate-500 hover:bg-blue-50'}`}
              >
                <i className="fas fa-user-gear w-5"></i>
                <span>Configurações</span>
              </button>
            </nav>
          </aside>

          <div className="flex-grow">
            {activeTab === 'overview' && (
              <div className="space-y-8 animate-in fade-in duration-500">
                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
                  <div className="bg-white p-6 rounded-3xl shadow-sm border border-amber-500/10">
                    <p className="text-slate-400 text-[10px] font-black uppercase tracking-widest mb-2">Indicações</p>
                    <p className="text-4xl font-black text-blue-900">{pro.referralsCount || 0}</p>
                  </div>
                  <div className="bg-white p-6 rounded-3xl shadow-sm border border-amber-500/10">
                    <p className="text-slate-400 text-[10px] font-black uppercase tracking-widest mb-2">Rating</p>
                    <p className="text-4xl font-black text-amber-600">{pro.rating.toFixed(1)}</p>
                  </div>
                  <div className="bg-white p-6 rounded-3xl shadow-sm border border-amber-500/10">
                    <p className="text-slate-400 text-[10px] font-black uppercase tracking-widest mb-2">Visitas</p>
                    <p className="text-4xl font-black text-blue-900">1.2k</p>
                  </div>
                  <div className="bg-white p-6 rounded-3xl shadow-sm border border-amber-500/10">
                    <p className="text-slate-400 text-[10px] font-black uppercase tracking-widest mb-2">Tipo</p>
                    <p className="text-xl font-black text-blue-900">Elite</p>
                  </div>
                </div>

                <div className="bg-white rounded-[2rem] shadow-sm border border-amber-500/10 overflow-hidden">
                  <div className="p-8 border-b border-slate-50 flex justify-between items-center bg-blue-50/30">
                    <h3 className="text-xl font-black text-blue-900 playfair uppercase italic tracking-tighter">Histórico de Indicações</h3>
                  </div>
                  <div className="p-8">
                    {pro.reviews && pro.reviews.length > 0 ? (
                      <div className="space-y-4">
                        {pro.reviews.map(rev => (
                          <div key={rev.id} className="p-5 bg-slate-50 rounded-2xl border border-slate-100 group">
                            <div className="flex justify-between items-start mb-2">
                              <div>
                                <p className="font-bold text-blue-900 text-sm">{rev.clientName}</p>
                                <div className="flex text-amber-500 text-[10px]">
                                  {[...Array(5)].map((_, i) => <i key={i} className={`fas fa-star ${i < rev.rating ? '' : 'text-slate-200'}`}></i>)}
                                </div>
                              </div>
                              <button 
                                onClick={() => handleShareMyReview(rev.comment, rev.clientName)}
                                className="text-emerald-500 hover:text-emerald-600 transition-colors flex items-center gap-1 text-[8px] font-black uppercase tracking-widest bg-white px-3 py-1.5 rounded-lg border border-slate-200 shadow-sm"
                                title="Compartilhar elogio no WhatsApp"
                              >
                                <i className="fab fa-whatsapp"></i> Compartilhar
                              </button>
                            </div>
                            <p className="text-slate-600 text-xs italic mt-3 leading-relaxed">"{rev.comment}"</p>
                            <p className="text-[8px] text-slate-400 mt-3 uppercase tracking-widest border-t border-slate-100 pt-2">{rev.date}</p>
                          </div>
                        ))}
                      </div>
                    ) : (
                      <p className="text-center py-10 text-slate-400 font-medium italic">As indicações e comentários aparecerão aqui conforme os clientes avaliarem seu serviço.</p>
                    )}
                  </div>
                </div>
              </div>
            )}

            {activeTab === 'hires' && (
              <div className="bg-white rounded-[2rem] shadow-sm border border-amber-500/10 p-10 animate-in fade-in duration-500">
                <h3 className="text-2xl font-black text-blue-900 mb-8 playfair uppercase italic tracking-tighter">Gestão de Contratações</h3>
                <div className="space-y-6">
                  {proHires.length === 0 ? (
                    <p className="text-center py-10 text-slate-400 italic">Nenhum contato de contratação recebido até agora.</p>
                  ) : (
                    proHires.map(hire => (
                      <div key={hire.id} className="p-6 bg-slate-50 border border-slate-200 rounded-3xl flex flex-col md:flex-row justify-between items-center gap-6">
                         <div className="flex items-center gap-4">
                            <div className="w-12 h-12 bg-blue-900 text-amber-400 rounded-xl flex items-center justify-center font-black">
                              {hire.userName.charAt(0)}
                            </div>
                            <div>
                               <p className="font-black text-blue-900">{hire.userName}</p>
                               <p className="text-xs font-bold text-slate-400">{hire.userPhone}</p>
                               <p className="text-[10px] text-slate-400 mt-1 uppercase tracking-widest">{hire.date}</p>
                            </div>
                         </div>
                         <div className="flex gap-3">
                            {!hire.confirmedByPro ? (
                              <button 
                                onClick={() => handleConfirmByPro(hire.id)}
                                className="px-6 py-3 bg-emerald-600 text-white rounded-xl font-black text-[10px] uppercase tracking-widest shadow-lg hover:bg-emerald-700 transition-all"
                              >
                                Confirmar Contratação
                              </button>
                            ) : (
                              <div className="px-6 py-3 bg-emerald-50 border border-emerald-200 rounded-xl text-emerald-700 font-black text-[10px] uppercase tracking-widest flex items-center">
                                <i className="fas fa-check-double mr-2"></i> Você Confirmou
                              </div>
                            )}
                            
                            {hire.confirmedByPro && !hire.confirmedByClient && (
                               <div className="px-6 py-3 bg-amber-50 border border-amber-200 rounded-xl text-amber-700 font-black text-[10px] uppercase tracking-widest flex items-center">
                                 <i className="fas fa-clock mr-2"></i> Aguardando Cliente
                               </div>
                            )}
                         </div>
                      </div>
                    ))
                  )}
                </div>
              </div>
            )}

            {activeTab === 'billing' && (
              <div className="bg-white rounded-[2rem] shadow-sm border border-amber-500/10 p-10 animate-in fade-in duration-500">
                <h3 className="text-2xl font-black text-blue-900 mb-8 playfair uppercase italic tracking-tighter">Controle de Faturamento</h3>
                
                <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mb-10">
                  <div className="bg-blue-900 p-8 rounded-3xl border border-amber-500/30 text-white relative overflow-hidden shadow-xl">
                    <div className="relative z-10">
                      <p className="text-amber-500 text-[10px] font-black uppercase tracking-widest mb-2">Plano ProWork Elite</p>
                      <p className="text-3xl font-black mb-1">Status Ativo</p>
                      {/* FIX: Using entityType to determine pricing instead of non-existent UNIQUE property */}
                      <p className="text-blue-300 text-sm font-bold">R$ {(pro.entityType === EntityType.PJ ? PRICING.PJ : PRICING.PF).toFixed(2).replace('.', ',')} / mensal</p>
                    </div>
                    <i className="fas fa-gem absolute bottom-[-20px] right-[-10px] text-blue-800 text-9xl opacity-20"></i>
                  </div>
                  
                  <div className="bg-slate-50 p-8 rounded-3xl border border-slate-200 shadow-sm">
                    <p className="text-slate-400 text-[10px] font-black uppercase tracking-widest mb-2">Checkout Vinculado</p>
                    <div className="flex items-center gap-3">
                       <i className="fas fa-shopping-cart text-xl text-blue-900"></i>
                       <p className="text-xl font-black text-blue-900">Mercado Pago</p>
                    </div>
                    <p className="text-slate-500 text-[10px] uppercase font-bold tracking-widest mt-2">
                       Cobrança Recorrente Ativa
                    </p>
                  </div>
                </div>

                {isEditingPayment ? (
                  <div className="bg-slate-50 p-8 rounded-[2rem] border border-amber-500/20 mb-8 animate-in slide-in-from-top duration-300">
                    <h4 className="text-lg font-black text-blue-900 mb-6 uppercase tracking-tight">Atualizar Assinatura</h4>
                    <div className="space-y-6">
                      <div className="bg-white p-6 rounded-2xl border border-blue-100 text-center">
                          <p className="text-xs text-slate-500 font-bold mb-4 uppercase tracking-widest">Para alterar o cartão ou método de pagamento:</p>
                          <button onClick={() => window.open("https://mpago.la/1JqERgH", "_blank")} className="text-blue-900 font-black underline hover:text-amber-600 transition-colors">
                            Acessar Central de Faturamento Mercado Pago <i className="fas fa-external-link-alt ml-1"></i>
                          </button>
                      </div>
                      <div className="flex gap-4">
                        <button onClick={() => setIsEditingPayment(false)} className="flex-1 py-4 bg-slate-900 text-white rounded-xl font-black uppercase tracking-widest text-xs shadow-lg">Entendido</button>
                      </div>
                    </div>
                  </div>
                ) : (
                  <div className="flex flex-col sm:flex-row gap-4 pt-6 border-t border-slate-100">
                    <button 
                      onClick={() => setIsEditingPayment(true)}
                      className="flex-1 py-4 bg-blue-900 text-amber-400 rounded-2xl font-black uppercase tracking-widest text-xs hover:bg-slate-900 transition-all shadow-md"
                    >
                      Alterar Dados de Pagamento
                    </button>
                    <button 
                      onClick={handleCancelSubscription}
                      className="flex-1 py-4 border border-red-200 text-red-500 rounded-2xl font-black uppercase tracking-widest text-xs hover:bg-red-50 transition-all"
                    >
                      Solicitar Cancelamento
                    </button>
                  </div>
                )}

                <div className="mt-8 p-6 bg-blue-50/50 rounded-2xl border border-blue-100 flex items-start gap-4">
                  <i className="fas fa-info-circle text-blue-400 mt-1"></i>
                  <div>
                    <p className="text-xs font-bold text-blue-900 mb-1">Informação de Faturamento</p>
                    <p className="text-[10px] text-blue-600/80 leading-relaxed font-medium uppercase tracking-tighter font-black">Sua hospedagem é renovada automaticamente a cada 30 dias via Mercado Pago para garantir sua visibilidade contínua no ProWorkBr.</p>
                  </div>
                </div>
              </div>
            )}

            {activeTab === 'settings' && (
              <div className="bg-white rounded-[2rem] shadow-sm border border-amber-500/10 p-10 animate-in fade-in duration-500">
                <div className="flex justify-between items-center mb-10">
                   <h3 className="text-2xl font-black text-blue-900 playfair uppercase italic tracking-tighter">Revisão de Dados Profissionais</h3>
                   <button 
                    onClick={() => setIsEditing(!isEditing)} 
                    className={`px-6 py-2 rounded-xl text-[10px] font-black uppercase tracking-widest transition-all ${isEditing ? 'bg-red-50 text-red-600' : 'bg-blue-50 text-blue-900'}`}
                   >
                     {isEditing ? 'Cancelar Edição' : 'Editar Tudo'}
                   </button>
                </div>

                <form onSubmit={handleUpdateProfile} className="space-y-10">
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-x-10 gap-y-8">
                    {/* Dados de Identidade */}
                    <div className="space-y-6">
                      <h4 className="text-[10px] font-black text-blue-900 uppercase border-b border-slate-100 pb-2 tracking-[0.2em]">Dados Pessoais / Fiscais</h4>
                      <div>
                        <label className="block text-[10px] font-black text-slate-400 uppercase mb-2 tracking-widest">Nome Completo</label>
                        <input type="text" disabled={!isEditing} value={editData.fullName} onChange={(e) => setEditData({...editData, fullName: e.target.value})} className={`w-full px-5 py-4 rounded-2xl font-bold outline-none ${isEditing ? 'bg-white border-2 border-blue-900 shadow-xl' : 'bg-slate-50 border border-slate-200 text-slate-500'}`} />
                      </div>
                      <div>
                        <label className="block text-[10px] font-black text-slate-400 uppercase mb-2 tracking-widest">CPF / CNPJ (Travado)</label>
                        <input type="text" disabled value={editData.taxId} className="w-full px-5 py-4 bg-slate-100 border border-slate-200 rounded-2xl text-slate-400 font-bold" />
                      </div>
                      <div>
                        <label className="block text-[10px] font-black text-slate-400 uppercase mb-2 tracking-widest">E-mail de Acesso</label>
                        <input type="email" disabled={!isEditing} value={editData.email} onChange={(e) => setEditData({...editData, email: e.target.value})} className={`w-full px-5 py-4 rounded-2xl font-bold outline-none ${isEditing ? 'bg-white border-2 border-blue-900 shadow-xl' : 'bg-slate-50 border border-slate-200 text-slate-500'}`} />
                      </div>
                    </div>

                    {/* Dados de Atuação */}
                    <div className="space-y-6">
                      <h4 className="text-[10px] font-black text-blue-900 uppercase border-b border-slate-100 pb-2 tracking-[0.2em]">Dados de Atuação</h4>
                      <div>
                        <label className="block text-[10px] font-black text-slate-400 uppercase mb-2 tracking-widest">Área de Atuação</label>
                        <select disabled={!isEditing} value={editData.category} onChange={(e) => setEditData({...editData, category: e.target.value})} className={`w-full px-5 py-4 rounded-2xl font-bold outline-none ${isEditing ? 'bg-white border-2 border-blue-900 shadow-xl' : 'bg-slate-50 border border-slate-200 text-slate-500'}`}>
                          {PROFESSION_CATEGORIES.map(cat => <option key={cat} value={cat}>{cat}</option>)}
                        </select>
                      </div>
                      <div>
                        <label className="block text-[10px] font-black text-slate-400 uppercase mb-2 tracking-widest">Sua Especialidade</label>
                        <input type="text" disabled={!isEditing} value={editData.profession} onChange={(e) => setEditData({...editData, profession: e.target.value})} className={`w-full px-5 py-4 rounded-2xl font-bold outline-none ${isEditing ? 'bg-white border-2 border-blue-900 shadow-xl' : 'bg-slate-50 border border-slate-200 text-slate-500'}`} />
                      </div>
                      <div>
                        <label className="block text-[10px] font-black text-slate-400 uppercase mb-2 tracking-widest">WhatsApp Comercial</label>
                        <input type="text" disabled={!isEditing} value={editData.whatsapp} onChange={(e) => setEditData({...editData, whatsapp: e.target.value})} className={`w-full px-5 py-4 rounded-2xl font-bold outline-none ${isEditing ? 'bg-white border-2 border-blue-900 shadow-xl' : 'bg-slate-50 border border-slate-200 text-slate-500'}`} />
                      </div>
                    </div>

                    {/* Localização */}
                    <div className="space-y-6">
                      <h4 className="text-[10px] font-black text-blue-900 uppercase border-b border-slate-100 pb-2 tracking-[0.2em]">Localização</h4>
                      <div className="grid grid-cols-2 gap-4">
                        <div>
                          <label className="block text-[10px] font-black text-slate-400 uppercase mb-2 tracking-widest">UF</label>
                          <select disabled={!isEditing} value={editData.state} onChange={(e) => setEditData({...editData, state: e.target.value})} className={`w-full px-5 py-4 rounded-2xl font-bold outline-none ${isEditing ? 'bg-white border-2 border-blue-900 shadow-xl' : 'bg-slate-50 border border-slate-200 text-slate-500'}`}>
                            {BRAZILIAN_STATES.map(uf => <option key={uf} value={uf}>{uf}</option>)}
                          </select>
                        </div>
                        <div>
                          <label className="block text-[10px] font-black text-slate-400 uppercase mb-2 tracking-widest">Cidade</label>
                          <input type="text" disabled={!isEditing} value={editData.city} onChange={(e) => setEditData({...editData, city: e.target.value})} className={`w-full px-5 py-4 rounded-2xl font-bold outline-none ${isEditing ? 'bg-white border-2 border-blue-900 shadow-xl' : 'bg-slate-50 border border-slate-200 text-slate-500'}`} />
                        </div>
                      </div>
                    </div>

                    <div className="space-y-6">
                       <h4 className="text-[10px] font-black text-blue-900 uppercase border-b border-slate-100 pb-2 tracking-[0.2em]">Bio Profissional</h4>
                       <textarea disabled={!isEditing} value={editData.bio} onChange={(e) => setEditData({...editData, bio: e.target.value})} rows={3} className={`w-full px-5 py-4 rounded-2xl font-medium outline-none resize-none ${isEditing ? 'bg-white border-2 border-blue-900 shadow-xl' : 'bg-slate-50 border border-slate-200 text-slate-500'}`}></textarea>
                    </div>
                  </div>

                  {isEditing && (
                    <button type="submit" className="w-full py-5 gold-gradient text-blue-900 rounded-2xl font-black uppercase tracking-widest text-xs shadow-xl hover:scale-[1.01] transition-all">
                      Confirmar Alterações Profissionais
                    </button>
                  )}
                </form>

                <div className="pt-10 border-t border-slate-100">
                  <button 
                    onClick={() => setShowPasswordChange(!showPasswordChange)}
                    className="flex items-center gap-2 text-blue-900 font-black text-[10px] uppercase tracking-[0.2em] hover:text-amber-600 transition-colors"
                  >
                    <i className="fas fa-shield-alt"></i> {showPasswordChange ? 'Ocultar Troca de Senha' : 'Segurança: Deseja Alterar sua Senha?'}
                  </button>

                  {showPasswordChange && (
                    <form onSubmit={handlePasswordUpdate} className="mt-8 bg-slate-50 p-8 rounded-3xl border border-blue-100 space-y-6 animate-in slide-in-from-top duration-300">
                      {passError && <p className="text-red-500 text-[10px] font-bold uppercase mb-4"><i className="fas fa-exclamation-triangle"></i> {passError}</p>}
                      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                        <div>
                          <label className="block text-[10px] font-black text-slate-400 uppercase mb-2 tracking-widest">Senha de Acesso Atual</label>
                          <input 
                            type="password" 
                            required
                            value={passwords.current}
                            onChange={(e) => setPasswords({...passwords, current: e.target.value})}
                            className="w-full px-6 py-4 bg-white border border-slate-200 rounded-2xl font-bold text-blue-900 outline-none focus:border-blue-900"
                          />
                        </div>
                        <div>
                          <label className="block text-[10px] font-black text-slate-400 uppercase mb-2 tracking-widest">Nova Senha Forte</label>
                          <input 
                            type="password" 
                            required
                            value={passwords.next}
                            onChange={(e) => setPasswords({...passwords, next: e.target.value})}
                            className="w-full px-6 py-4 bg-white border border-slate-200 rounded-2xl font-bold text-blue-900 outline-none focus:border-blue-900"
                          />
                        </div>
                        <div>
                          <label className="block text-[10px] font-black text-slate-400 uppercase mb-2 tracking-widest">Confirmar Nova Senha</label>
                          <input 
                            type="password" 
                            required
                            value={passwords.confirm}
                            onChange={(e) => setPasswords({...passwords, confirm: e.target.value})}
                            className="w-full px-6 py-4 bg-white border border-slate-200 rounded-2xl font-bold text-blue-900 outline-none focus:border-blue-900"
                          />
                        </div>
                      </div>
                      <button type="submit" className="bg-blue-900 text-white px-10 py-4 rounded-xl font-black uppercase tracking-widest text-[10px] shadow-lg hover:bg-slate-900 transition-all">
                        Efetuar Troca de Senha
                      </button>
                    </form>
                  )}
                </div>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};

export default ProDashboard;

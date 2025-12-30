
import React, { useState } from 'react';
import { User, Hire, Professional, Review } from '../types';
import { BRAZILIAN_STATES } from '../constants';

interface UserDashboardProps {
  user: User | null;
  hires: Hire[];
  setHires: (hires: Hire[]) => void;
  professionals: Professional[];
  setProfessionals: (pros: Professional[]) => void;
  onUpdateUser: (updatedUser: User) => void;
}

const UserDashboard: React.FC<UserDashboardProps> = ({ user, hires, setHires, professionals, setProfessionals, onUpdateUser }) => {
  const [activeTab, setActiveTab] = useState<'hires' | 'profile'>('hires');
  const [ratingModal, setRatingModal] = useState<{ isOpen: boolean; hire: Hire | null }>({ isOpen: false, hire: null });
  const [rating, setRating] = useState(5);
  const [comment, setComment] = useState('');
  
  // Estados para edição de perfil
  const [isEditing, setIsEditing] = useState(false);
  const [editData, setEditData] = useState<User | null>(user);
  
  // Estados para troca de senha
  const [showPasswordChange, setShowPasswordChange] = useState(false);
  const [passwords, setPasswords] = useState({ current: '', next: '', confirm: '' });
  const [passError, setPassError] = useState('');

  if (!user || !editData) return <div className="p-20 text-center font-bold">Acesso negado. Por favor, faça login.</div>;

  const userHires = hires.filter(h => h.userId === user.id);

  const handleConfirmByClient = (hireId: string) => {
    const updated = hires.map(h => {
      if (h.id === hireId) {
        const isConfirmedByBoth = true && h.confirmedByPro;
        return { 
          ...h, 
          confirmedByClient: true, 
          status: isConfirmedByBoth ? 'CONFIRMED' as const : h.status 
        };
      }
      return h;
    });
    setHires(updated);
    alert("Você confirmou o serviço! Agora aguardamos a confirmação do profissional para liberar sua indicação.");
  };

  const handleOpenRating = (hire: Hire) => {
    setRatingModal({ isOpen: true, hire });
    setRating(5);
    setComment('');
  };

  const handleRecommendAndRate = () => {
    if (!ratingModal.hire) return;
    const hire = ratingModal.hire;

    const newReview: Review = {
      id: `rev-${Date.now()}`,
      clientName: user.fullName,
      rating: rating,
      comment: comment || "Ótimo profissional, recomendo!",
      date: new Date().toLocaleDateString('pt-BR')
    };

    const updatedPros = professionals.map(p => {
      if (p.id === hire.proId) {
        const currentReviews = p.reviews || [];
        const newReviews = [...currentReviews, newReview];
        const totalRating = newReviews.reduce((sum, r) => sum + r.rating, 0);
        const avgRating = totalRating / newReviews.length;

        return { 
          ...p, 
          referralsCount: (p.referralsCount || 0) + 1,
          rating: avgRating,
          reviewCount: newReviews.length,
          reviews: newReviews
        };
      }
      return p;
    });
    setProfessionals(updatedPros);

    const updatedHires = hires.map(h => h.id === hire.id ? { ...h, hasReferred: true, hasRated: true, status: 'COMPLETED' as const } : h);
    setHires(updatedHires);

    setRatingModal({ isOpen: false, hire: null });
    alert(`Você avaliou e indicou ${hire.proName} com sucesso!`);
  };

  const handleUpdateProfile = (e: React.FormEvent) => {
    e.preventDefault();
    if (editData) {
      onUpdateUser(editData);
      setIsEditing(false);
      alert("Seus dados foram atualizados com sucesso!");
    }
  };

  const handlePasswordUpdate = (e: React.FormEvent) => {
    e.preventDefault();
    setPassError('');

    if (passwords.current !== user.password) {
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

    const updatedUser = { ...user, password: passwords.next };
    onUpdateUser(updatedUser);
    setShowPasswordChange(false);
    setPasswords({ current: '', next: '', confirm: '' });
    alert("Sua senha foi alterada com sucesso!");
  };

  return (
    <div className="py-12 bg-slate-100 min-h-screen">
      <div className="max-w-5xl mx-auto px-4">
        <div className="bg-white rounded-[2.5rem] shadow-xl overflow-hidden border border-amber-500/10">
          <div className="bg-blue-900 p-10 text-white flex flex-col md:flex-row justify-between items-center">
            <div>
              <p className="text-amber-500 text-[10px] font-black uppercase tracking-widest mb-1">Painel do Cliente</p>
              <h2 className="text-3xl font-black playfair">Olá, {user.fullName}</h2>
            </div>
            <div className="mt-6 md:mt-0 flex gap-4">
              <div className="bg-white/10 px-6 py-3 rounded-2xl border border-white/10 text-center">
                <p className="text-[10px] text-blue-200 uppercase font-bold">Contratações</p>
                <p className="text-2xl font-black text-amber-400">{userHires.length}</p>
              </div>
            </div>
          </div>

          <div className="p-8">
            <div className="flex gap-8 border-b border-slate-100 mb-8">
              <button onClick={() => setActiveTab('hires')} className={`pb-4 text-sm font-black uppercase tracking-widest transition-all ${activeTab === 'hires' ? 'border-b-4 border-blue-900 text-blue-900' : 'text-slate-400'}`}>Minhas Contratações</button>
              <button onClick={() => setActiveTab('profile')} className={`pb-4 text-sm font-black uppercase tracking-widest transition-all ${activeTab === 'profile' ? 'border-b-4 border-blue-900 text-blue-900' : 'text-slate-400'}`}>Meus Dados</button>
            </div>

            {activeTab === 'hires' && (
              <div className="space-y-6">
                {userHires.length === 0 ? (
                  <div className="text-center py-12 text-slate-400">
                    <i className="fas fa-history text-4xl mb-4"></i>
                    <p>Você ainda não iniciou nenhuma contratação.</p>
                  </div>
                ) : (
                  userHires.map(hire => (
                    <div key={hire.id} className="bg-slate-50 border border-slate-200 rounded-3xl p-6 flex flex-col md:flex-row justify-between items-center gap-6">
                      <div className="flex items-center gap-4">
                        <div className="w-14 h-14 bg-blue-900 rounded-2xl flex items-center justify-center text-amber-400 font-black text-xl">
                          {hire.proName.charAt(0)}
                        </div>
                        <div>
                          <p className="font-black text-blue-900">{hire.proName}</p>
                          <p className="text-xs text-slate-500 font-bold uppercase tracking-wider">{hire.proCategory}</p>
                          <p className="text-[10px] text-slate-400 mt-1">{hire.date}</p>
                        </div>
                      </div>

                      <div className="flex flex-wrap gap-3">
                        {!hire.confirmedByClient ? (
                          <button onClick={() => handleConfirmByClient(hire.id)} className="bg-emerald-600 text-white px-6 py-3 rounded-xl font-bold text-xs uppercase tracking-widest hover:bg-emerald-700">
                            Confirmar Serviço
                          </button>
                        ) : !hire.confirmedByPro ? (
                          <div className="px-6 py-3 bg-amber-50 border border-amber-200 rounded-xl text-amber-700 font-bold text-[10px] uppercase tracking-widest flex items-center">
                            <i className="fas fa-clock mr-2"></i> Aguardando Profissional
                          </div>
                        ) : !hire.hasReferred ? (
                          <button onClick={() => handleOpenRating(hire)} className="gold-gradient text-blue-900 px-6 py-3 rounded-xl font-black text-xs uppercase tracking-widest hover:scale-105 transition-transform shadow-md">
                            <i className="fas fa-thumbs-up mr-2"></i> Avaliar e Indicar
                          </button>
                        ) : (
                          <button className="bg-amber-100 text-amber-700 px-6 py-3 rounded-xl font-bold text-xs uppercase tracking-widest border border-amber-200">
                            Avaliado & Indicado <i className="fas fa-check ml-1"></i>
                          </button>
                        )}
                      </div>
                    </div>
                  ))
                )}
              </div>
            )}

            {activeTab === 'profile' && (
              <div className="space-y-10 animate-in fade-in">
                <div className="flex justify-between items-center mb-6">
                   <h3 className="text-xl font-black text-blue-900 uppercase italic tracking-tighter">Revisão de Cadastro</h3>
                   <button 
                    onClick={() => setIsEditing(!isEditing)} 
                    className={`px-6 py-2 rounded-xl text-[10px] font-black uppercase tracking-widest transition-all ${isEditing ? 'bg-red-50 text-red-600' : 'bg-blue-50 text-blue-900'}`}
                   >
                     {isEditing ? 'Cancelar Edição' : 'Editar Dados'}
                   </button>
                </div>

                <form onSubmit={handleUpdateProfile} className="grid grid-cols-1 md:grid-cols-2 gap-8">
                  <div className="space-y-6">
                    <div>
                      <label className="block text-[10px] font-black text-slate-400 uppercase mb-2 tracking-widest">Nome Completo</label>
                      <input 
                        type="text" 
                        disabled={!isEditing}
                        value={editData.fullName}
                        onChange={(e) => setEditData({...editData, fullName: e.target.value})}
                        className={`w-full px-6 py-4 rounded-2xl font-bold outline-none transition-all ${isEditing ? 'bg-white border-2 border-blue-900 text-blue-900 shadow-xl' : 'bg-slate-50 border border-slate-100 text-slate-500'}`}
                      />
                    </div>
                    <div>
                      <label className="block text-[10px] font-black text-slate-400 uppercase mb-2 tracking-widest">E-mail</label>
                      <input 
                        type="email" 
                        disabled={!isEditing}
                        value={editData.email}
                        onChange={(e) => setEditData({...editData, email: e.target.value})}
                        className={`w-full px-6 py-4 rounded-2xl font-bold outline-none transition-all ${isEditing ? 'bg-white border-2 border-blue-900 text-blue-900 shadow-xl' : 'bg-slate-50 border border-slate-100 text-slate-500'}`}
                      />
                    </div>
                    <div>
                      <label className="block text-[10px] font-black text-slate-400 uppercase mb-2 tracking-widest">Estado (UF)</label>
                      <select 
                        disabled={!isEditing}
                        value={editData.state}
                        onChange={(e) => setEditData({...editData, state: e.target.value})}
                        className={`w-full px-6 py-4 rounded-2xl font-bold outline-none transition-all ${isEditing ? 'bg-white border-2 border-blue-900 text-blue-900 shadow-xl' : 'bg-slate-50 border border-slate-100 text-slate-500'}`}
                      >
                        {BRAZILIAN_STATES.map(uf => <option key={uf} value={uf}>{uf}</option>)}
                      </select>
                    </div>
                  </div>

                  <div className="space-y-6">
                    <div>
                      <label className="block text-[10px] font-black text-slate-400 uppercase mb-2 tracking-widest">Whatsapp / Telefone</label>
                      <input 
                        type="text" 
                        disabled={!isEditing}
                        value={editData.phone}
                        onChange={(e) => setEditData({...editData, phone: e.target.value})}
                        className={`w-full px-6 py-4 rounded-2xl font-bold outline-none transition-all ${isEditing ? 'bg-white border-2 border-blue-900 text-blue-900 shadow-xl' : 'bg-slate-50 border border-slate-100 text-slate-500'}`}
                      />
                    </div>
                    <div>
                      <label className="block text-[10px] font-black text-slate-400 uppercase mb-2 tracking-widest">Cidade</label>
                      <input 
                        type="text" 
                        disabled={!isEditing}
                        value={editData.city}
                        onChange={(e) => setEditData({...editData, city: e.target.value})}
                        className={`w-full px-6 py-4 rounded-2xl font-bold outline-none transition-all ${isEditing ? 'bg-white border-2 border-blue-900 text-blue-900 shadow-xl' : 'bg-slate-50 border border-slate-100 text-slate-500'}`}
                      />
                    </div>
                    <div>
                      <label className="block text-[10px] font-black text-slate-400 uppercase mb-2 tracking-widest">Endereço</label>
                      <input 
                        type="text" 
                        disabled={!isEditing}
                        value={editData.address}
                        onChange={(e) => setEditData({...editData, address: e.target.value})}
                        className={`w-full px-6 py-4 rounded-2xl font-bold outline-none transition-all ${isEditing ? 'bg-white border-2 border-blue-900 text-blue-900 shadow-xl' : 'bg-slate-50 border border-slate-100 text-slate-500'}`}
                      />
                    </div>
                  </div>

                  {isEditing && (
                    <div className="md:col-span-2 pt-4">
                      <button type="submit" className="w-full py-5 gold-gradient text-blue-900 rounded-2xl font-black uppercase tracking-widest text-xs shadow-xl hover:scale-[1.02] transition-all">
                        Salvar Alterações de Cadastro
                      </button>
                    </div>
                  )}
                </form>

                <div className="pt-10 border-t border-slate-100">
                  <button 
                    onClick={() => setShowPasswordChange(!showPasswordChange)}
                    className="flex items-center gap-2 text-blue-900 font-black text-[10px] uppercase tracking-[0.2em] hover:text-amber-600 transition-colors"
                  >
                    <i className="fas fa-key"></i> {showPasswordChange ? 'Cancelar Troca de Senha' : 'Deseja Alterar sua Senha?'}
                  </button>

                  {showPasswordChange && (
                    <form onSubmit={handlePasswordUpdate} className="mt-8 bg-slate-50 p-8 rounded-3xl border border-blue-100 space-y-6 animate-in slide-in-from-top duration-300">
                      {passError && <p className="text-red-500 text-[10px] font-bold uppercase mb-4"><i className="fas fa-exclamation-triangle"></i> {passError}</p>}
                      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                        <div>
                          <label className="block text-[10px] font-black text-slate-400 uppercase mb-2 tracking-widest">Senha Atual</label>
                          <input 
                            type="password" 
                            required
                            value={passwords.current}
                            onChange={(e) => setPasswords({...passwords, current: e.target.value})}
                            className="w-full px-6 py-4 bg-white border border-slate-200 rounded-2xl font-bold text-blue-900 outline-none focus:border-blue-900"
                          />
                        </div>
                        <div>
                          <label className="block text-[10px] font-black text-slate-400 uppercase mb-2 tracking-widest">Nova Senha</label>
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
                        Confirmar Nova Senha
                      </button>
                    </form>
                  )}
                </div>
              </div>
            )}
          </div>
        </div>
      </div>

      {/* Modal de Avaliação e Indicação */}
      {ratingModal.isOpen && (
        <div className="fixed inset-0 z-[100] flex items-center justify-center p-4 bg-blue-900/60 backdrop-blur-sm animate-in fade-in">
          <div className="bg-white w-full max-w-lg rounded-[2.5rem] p-10 shadow-2xl animate-in zoom-in duration-300">
            <h3 className="text-2xl font-black text-blue-900 playfair mb-2 italic">Indicar {ratingModal.hire?.proName}</h3>
            <p className="text-slate-500 font-medium mb-8 text-sm leading-relaxed">Sua avaliação ajuda outros clientes a encontrarem os melhores talentos e aumenta a visibilidade deste profissional.</p>
            
            <div className="space-y-6">
              <div>
                <label className="block text-[10px] font-black text-slate-400 uppercase mb-3 tracking-widest">Sua Avaliação (1 a 5 estrelas)</label>
                <div className="flex gap-2 text-2xl">
                  {[1, 2, 3, 4, 5].map(star => (
                    <button 
                      key={star} 
                      onClick={() => setRating(star)}
                      className={`transition-all hover:scale-110 ${star <= rating ? 'text-amber-500' : 'text-slate-200'}`}
                    >
                      <i className="fas fa-star"></i>
                    </button>
                  ))}
                </div>
              </div>

              <div>
                <label className="block text-[10px] font-black text-slate-400 uppercase mb-3 tracking-widest">Seu Comentário</label>
                <textarea 
                  rows={4}
                  value={comment}
                  onChange={(e) => setComment(e.target.value)}
                  placeholder="Escreva como foi sua experiência com este profissional..."
                  className="w-full px-6 py-4 bg-slate-50 border border-slate-200 rounded-2xl outline-none focus:border-amber-500 font-medium text-blue-900 resize-none"
                ></textarea>
              </div>

              <div className="flex gap-4 pt-4">
                <button 
                  onClick={() => setRatingModal({ isOpen: false, hire: null })}
                  className="flex-1 py-4 border border-slate-200 rounded-2xl font-black uppercase tracking-widest text-[10px] text-slate-500 hover:bg-slate-50 transition-all"
                >
                  Cancelar
                </button>
                <button 
                  onClick={handleRecommendAndRate}
                  className="flex-2 py-4 gold-gradient text-blue-900 rounded-2xl font-black uppercase tracking-widest text-[10px] shadow-lg hover:scale-105 transition-transform px-10"
                >
                  Publicar Indicação
                </button>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default UserDashboard;

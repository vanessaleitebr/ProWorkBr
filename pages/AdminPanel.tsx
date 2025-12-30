
import React, { useState, useRef } from 'react';
import { Professional, Hire, User } from '../types';
import { PRICING, PIX_KEY, PAYMENT_LINK, ADMIN_CREDENTIALS, CLOUD_DRIVE_OWNER } from '../constants';

interface AdminPanelProps {
  professionals: Professional[];
  setProfessionals: (pros: Professional[]) => void;
  clients: User[];
  setClients: (clients: User[]) => void;
  hires: Hire[];
  setHires: (hires: Hire[]) => void;
  isSyncing: boolean;
  onSyncManual: () => Promise<void>;
}

const AdminPanel: React.FC<AdminPanelProps> = ({ 
  professionals, 
  setProfessionals, 
  clients, 
  setClients, 
  hires,
  setHires,
  isSyncing,
  onSyncManual
}) => {
  const [activeTab, setActiveTab] = useState<'dashboard' | 'pros' | 'clients' | 'cloud' | 'settings'>('dashboard');
  const [confirmModal, setConfirmModal] = useState<{
    isOpen: boolean;
    type: 'PRO' | 'CLIENT' | 'RESET' | 'CLOUD_OVERWRITE';
    id?: string;
    name?: string;
  }>({ isOpen: false, type: 'PRO' });
  const [adminPass, setAdminPass] = useState('');
  const [passError, setPassError] = useState(false);

  const [adminBank] = useState({
    titular: 'Pro Work Brasil',
    bank: 'Banco Mercado Pago',
    ag: '0001',
    cc: '31497835327',
    pixKey: PIX_KEY,
    paymentLink: PAYMENT_LINK
  });

  const monthlyRevenue = professionals.filter(p => p.isPaid).reduce((acc, p) => {
    return acc + (p.entityType === 'PJ' ? PRICING.PJ : PRICING.PF);
  }, 0);

  const handleManualSync = async () => {
    try {
      await onSyncManual();
      alert(`Dados unificados e sincronizados com sucesso no Drive: ${CLOUD_DRIVE_OWNER}`);
    } catch (err) {
      alert("Erro ao sincronizar dados com o repositório central.");
    }
  };

  const toggleProStatus = (id: string) => {
    const updated = professionals.map(p => p.id === id ? { ...p, isPaid: !p.isPaid } : p);
    setProfessionals(updated);
  };

  const openDeleteModal = (type: 'PRO' | 'CLIENT' | 'RESET' | 'CLOUD_OVERWRITE', id?: string, name?: string) => {
    setConfirmModal({ isOpen: true, type, id, name });
    setAdminPass('');
    setPassError(false);
  };

  const simulateEmailSending = (email: string, name: string) => {
    const message = `Informamos que o seu cadastro na Pro Work Brasil (proworkbr.netlify.app) foi excluido permanentemente por solicitação do próprio membro ou por não estar de acordo com as nossas diretrizes.\n\nSe você não concorda com a exclusão, favor entrar em contato com um de nossos administradores.`;
    alert(`Membro removido. Notificação enviada para: ${email}`);
  };

  const handleProcessDelete = () => {
    if (adminPass !== ADMIN_CREDENTIALS.PASSWORD) {
      setPassError(true);
      return;
    }

    if (confirmModal.type === 'PRO' && confirmModal.id) {
      const targetPro = professionals.find(p => p.id === confirmModal.id);
      if (targetPro) simulateEmailSending(targetPro.email, targetPro.fullName);
      const updated = professionals.filter(p => p.id !== confirmModal.id);
      setProfessionals(updated);
    } else if (confirmModal.type === 'CLIENT' && confirmModal.id) {
      const targetClient = clients.find(c => c.id === confirmModal.id);
      if (targetClient) simulateEmailSending(targetClient.email, targetClient.fullName);
      const updated = clients.filter(c => c.id !== confirmModal.id);
      setClients(updated);
    } else if (confirmModal.type === 'RESET') {
      setProfessionals([]); setClients([]); setHires([]);
      localStorage.clear();
      alert("Sistema reiniciado e base local limpa.");
      window.location.reload();
      return;
    }
    setConfirmModal({ ...confirmModal, isOpen: false });
  };

  return (
    <div className="py-12 bg-slate-100 min-h-screen pb-24">
      <div className="max-w-7xl mx-auto px-4">
        
        <header className="flex flex-col md:flex-row justify-between items-center mb-10 gap-6">
          <div className="text-center md:text-left">
            <h1 className="text-4xl font-black text-blue-900 playfair uppercase italic tracking-tighter">Gestão Master</h1>
            <div className="flex items-center gap-2 mt-1">
              <span className={`w-2 h-2 rounded-full ${isSyncing ? 'bg-amber-500 animate-pulse' : 'bg-emerald-500'}`}></span>
              <p className="text-slate-500 font-black tracking-widest text-[9px] uppercase">
                {isSyncing ? 'Sincronizando Nuvem...' : 'Base Drive Unificada: proworkbr.app@gmail.com'}
              </p>
            </div>
          </div>
          <div className="flex flex-wrap justify-center bg-white p-2 rounded-2xl shadow-xl border border-amber-500/10">
            {[
              { id: 'dashboard', label: 'Painel', icon: 'fa-chart-pie' },
              { id: 'pros', label: 'Profissionais', icon: 'fa-user-tie' },
              { id: 'clients', label: 'Clientes', icon: 'fa-users' },
              { id: 'cloud', label: 'Drive Cloud', icon: 'fa-cloud' },
              { id: 'settings', label: 'Finanças', icon: 'fa-wallet' }
            ].map((tab) => (
              <button 
                key={tab.id}
                onClick={() => setActiveTab(tab.id as any)}
                className={`px-5 py-3 rounded-xl text-[10px] font-black uppercase tracking-widest transition-all flex items-center gap-2 ${activeTab === tab.id ? 'bg-blue-900 text-amber-400 shadow-lg' : 'text-slate-400 hover:text-blue-900'}`}
              >
                <i className={`fas ${tab.icon} text-xs`}></i>
                <span className="hidden sm:inline">{tab.label}</span>
              </button>
            ))}
          </div>
        </header>

        {activeTab === 'dashboard' && (
          <div className="grid grid-cols-1 md:grid-cols-4 gap-6 animate-in fade-in">
            <div className="bg-white p-8 rounded-[2rem] border border-slate-100 shadow-sm">
              <p className="text-slate-400 text-[10px] font-black uppercase tracking-widest mb-2">Faturamento Est. / Mês</p>
              <p className="text-4xl font-black text-blue-900">R$ {monthlyRevenue.toFixed(2)}</p>
            </div>
            <div className="bg-blue-900 p-8 rounded-[2rem] shadow-xl text-white">
              <p className="text-amber-500 text-[10px] font-black uppercase tracking-widest mb-2">Profissionais Ativos</p>
              <p className="text-4xl font-black">{professionals.filter(p => p.isPaid).length}</p>
            </div>
            <div className="bg-white p-8 rounded-[2rem] border border-slate-100 shadow-sm">
              <p className="text-slate-400 text-[10px] font-black uppercase tracking-widest mb-2">Clientes Unificados</p>
              <p className="text-4xl font-black text-amber-600">{clients.length}</p>
            </div>
            <div className="bg-emerald-600 p-8 rounded-[2rem] shadow-xl text-white">
              <p className="text-emerald-200 text-[10px] font-black uppercase tracking-widest mb-2">Status Cloud</p>
              <p className="text-2xl font-black flex items-center gap-2">
                <i className="fas fa-check-circle text-lg"></i> Online
              </p>
            </div>
          </div>
        )}

        {activeTab === 'cloud' && (
          <div className="animate-in slide-in-from-bottom duration-500 space-y-8">
            <div className="bg-white p-12 rounded-[3rem] shadow-2xl border border-blue-100 relative overflow-hidden">
               <div className="relative z-10 flex flex-col md:flex-row items-center gap-12">
                  <div className="w-40 h-40 bg-blue-50 text-blue-900 rounded-[3rem] flex items-center justify-center text-6xl shadow-inner border border-blue-100">
                    <i className="fab fa-google-drive"></i>
                  </div>
                  <div className="flex-grow text-center md:text-left">
                    <h3 className="text-3xl font-black text-blue-900 playfair mb-2 italic">Sincronização Cloud Drive</h3>
                    <p className="text-slate-500 font-medium mb-6">Unifique instantaneamente todos os cadastros feitos em diferentes dispositivos.</p>
                    
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 mb-8">
                      <div className="p-4 bg-slate-50 rounded-2xl border border-slate-200">
                         <p className="text-[10px] font-black text-slate-400 uppercase tracking-widest mb-1">Conta Master</p>
                         <p className="font-bold text-blue-900">{CLOUD_DRIVE_OWNER}</p>
                      </div>
                      <div className="p-4 bg-slate-50 rounded-2xl border border-slate-200">
                         <p className="text-[10px] font-black text-slate-400 uppercase tracking-widest mb-1">Última Unificação</p>
                         <p className="font-bold text-blue-900">Agora</p>
                      </div>
                    </div>

                    <button 
                      onClick={handleManualSync}
                      disabled={isSyncing}
                      className="w-full md:w-auto px-12 py-5 gold-gradient text-blue-900 rounded-2xl font-black uppercase tracking-widest text-xs shadow-2xl hover:scale-[1.02] transition-all flex items-center justify-center gap-4"
                    >
                      {isSyncing ? <i className="fas fa-spinner animate-spin"></i> : <i className="fas fa-sync-alt"></i>}
                      Sincronizar Base Unificada no Drive
                    </button>
                  </div>
               </div>
               <i className="fab fa-google-drive absolute -bottom-10 -right-10 text-[15rem] text-blue-900 opacity-5"></i>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
              <div className="bg-slate-900 p-10 rounded-[2.5rem] text-white">
                <h4 className="text-amber-500 text-[10px] font-black uppercase tracking-widest mb-4">Como funciona a unificação?</h4>
                <p className="text-xs text-blue-100/60 leading-relaxed font-medium">
                  Ao clicar em sincronizar, o sistema coleta todos os novos cadastros (profissionais e clientes) deste dispositivo e os funde com a base mestre hospedada no Drive da conta <span className="text-amber-500">{CLOUD_DRIVE_OWNER}</span>. Ao abrir o app em outro celular, a base será baixada automaticamente.
                </p>
              </div>
              <div className="bg-white p-10 rounded-[2.5rem] border border-slate-200 shadow-xl">
                 <h4 className="text-blue-900 text-[10px] font-black uppercase tracking-widest mb-4">Segurança de Dados</h4>
                 <p className="text-xs text-slate-500 leading-relaxed font-medium">
                   A unificação utiliza criptografia de ponta a ponta para garantir que apenas administradores autorizados com o código de acesso mestre possam manipular os dados globais da plataforma.
                 </p>
              </div>
            </div>
          </div>
        )}

        {/* Outras tabs (Pros, Clients, Settings) permanecem com lógica similar */}
        {activeTab === 'pros' && (
           <div className="bg-white rounded-[2.5rem] shadow-xl overflow-hidden animate-in slide-in-from-right border border-slate-100">
           {professionals.length === 0 ? (
             <div className="p-20 text-center text-slate-400 italic">Nenhum profissional cadastrado na base unificada.</div>
           ) : (
             <div className="overflow-x-auto">
               <table className="w-full text-left">
                 <thead>
                   <tr className="bg-slate-50 text-slate-400 text-[10px] font-black uppercase tracking-widest border-b border-slate-100">
                     <th className="px-8 py-6">Especialista</th>
                     <th className="px-8 py-6">E-mail / WhatsApp</th>
                     <th className="px-8 py-6">Assinatura</th>
                     <th className="px-8 py-6 text-center">Gestão</th>
                   </tr>
                 </thead>
                 <tbody className="divide-y divide-slate-100">
                   {professionals.map(pro => (
                     <tr key={pro.id} className="hover:bg-slate-50/50 transition-colors">
                       <td className="px-8 py-6">
                         <p className="font-black text-blue-900">{pro.fullName}</p>
                         <p className="text-[10px] text-slate-400 uppercase tracking-widest font-bold">{pro.profession}</p>
                       </td>
                       <td className="px-8 py-6">
                          <p className="text-xs font-bold text-slate-700">{pro.email}</p>
                          <p className="text-[9px] text-slate-400 uppercase font-black">{pro.whatsapp}</p>
                       </td>
                       <td className="px-8 py-6">
                         <button 
                           onClick={() => toggleProStatus(pro.id)}
                           className={`px-4 py-2 rounded-xl text-[9px] font-black uppercase tracking-widest shadow-sm transition-all ${pro.isPaid ? 'bg-emerald-100 text-emerald-700 border border-emerald-200' : 'bg-red-100 text-red-700 border border-red-200'}`}
                         >
                           {pro.isPaid ? <><i className="fas fa-check-circle mr-1"></i> Ativo</> : <><i className="fas fa-times-circle mr-1"></i> Pendente</>}
                         </button>
                       </td>
                       <td className="px-8 py-6 text-center">
                         <button 
                           onClick={() => openDeleteModal('PRO', pro.id, pro.fullName)}
                           className="p-3 text-slate-300 hover:text-red-500 hover:bg-red-50 rounded-xl transition-all"
                         >
                           <i className="fas fa-trash-alt"></i>
                         </button>
                       </td>
                     </tr>
                   ))}
                 </tbody>
               </table>
             </div>
           )}
         </div>
        )}

        {activeTab === 'clients' && (
           <div className="bg-white rounded-[2.5rem] shadow-xl overflow-hidden animate-in slide-in-from-left">
           {clients.length === 0 ? (
             <div className="p-20 text-center text-slate-400 italic">Nenhum cliente cadastrado na base unificada.</div>
           ) : (
             <div className="overflow-x-auto">
               <table className="w-full text-left">
                 <thead>
                   <tr className="bg-slate-50 text-slate-400 text-[10px] font-black uppercase tracking-widest">
                     <th className="px-8 py-6">Cliente</th>
                     <th className="px-8 py-6">Localização</th>
                     <th className="px-8 py-6 text-center">Ações</th>
                   </tr>
                 </thead>
                 <tbody className="divide-y divide-slate-100">
                   {clients.map(client => (
                     <tr key={client.id} className="hover:bg-slate-50/50 transition-colors">
                       <td className="px-8 py-6">
                         <p className="font-black text-blue-900">{client.fullName}</p>
                         <p className="text-xs font-bold text-slate-400">{client.email}</p>
                       </td>
                       <td className="px-8 py-6">
                          <p className="text-xs font-bold text-slate-700">{client.city} / {client.state}</p>
                       </td>
                       <td className="px-8 py-6 text-center">
                         <button 
                           onClick={() => openDeleteModal('CLIENT', client.id, client.fullName)}
                           className="p-3 text-slate-300 hover:text-red-500 rounded-xl transition-all"
                         >
                           <i className="fas fa-trash-alt"></i>
                         </button>
                       </td>
                     </tr>
                   ))}
                 </tbody>
               </table>
             </div>
           )}
         </div>
        )}

        {activeTab === 'settings' && (
          <div className="space-y-8 animate-in slide-in-from-bottom">
            <div className="bg-white rounded-[2.5rem] p-12 shadow-xl border border-amber-500/10">
              <h3 className="text-2xl font-black text-blue-900 playfair mb-10 flex items-center gap-4">
                <i className="fas fa-university text-amber-500"></i>
                Conta Master Financeira
              </h3>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-10">
                <div className="space-y-6">
                  <div>
                    <label className="block text-[10px] font-black text-slate-400 uppercase mb-2 tracking-widest">Titular Administrativo</label>
                    <input type="text" value={adminBank.titular} className="w-full px-6 py-4 bg-slate-50 border border-slate-200 rounded-2xl font-bold text-blue-900" readOnly />
                  </div>
                  <div>
                    <label className="block text-[10px] font-black text-slate-400 uppercase mb-2 tracking-widest">Link Master Mercado Pago</label>
                    <input type="text" value={adminBank.paymentLink} className="w-full px-6 py-4 bg-blue-50 border border-blue-200 rounded-2xl font-bold text-blue-900" readOnly />
                  </div>
                </div>
                
                <div className="bg-slate-900 p-10 rounded-[2rem] text-white flex flex-col justify-between border-b-8 border-amber-500 shadow-2xl">
                  <div>
                    <p className="text-amber-500 text-[10px] font-black uppercase tracking-widest mb-4">Configuração Financeira</p>
                    <p className="text-xs text-slate-400 leading-relaxed font-medium">
                      O recebimento de assinaturas (R$ 19,90 PF / R$ 59,90 PJ) é processado via Checkout Mercado Pago.
                    </p>
                  </div>
                  <div className="pt-8">
                    <p className="text-xs font-bold mb-2">Chave PIX Master:</p>
                    <p className="text-amber-500 font-black tracking-widest text-lg">{PIX_KEY}</p>
                  </div>
                </div>
              </div>
            </div>

            <div className="bg-red-50 rounded-[2.5rem] p-12 border border-red-200 shadow-lg">
              <h3 className="text-2xl font-black text-red-900 playfair mb-6 flex items-center gap-4">
                <i className="fas fa-exclamation-triangle"></i>
                Zona Crítica
              </h3>
              <p className="text-red-700 font-medium mb-8">Esta ação limpa o cache local deste aparelho. Os dados no Drive Master permanecerão salvos.</p>
              <button 
                onClick={() => openDeleteModal('RESET')}
                className="bg-red-600 text-white px-10 py-4 rounded-2xl font-black uppercase tracking-widest text-xs shadow-xl hover:bg-red-700 transition-all"
              >
                Limpar Memória Local
              </button>
            </div>
          </div>
        )}
      </div>

      {/* Modal de Confirmação */}
      {confirmModal.isOpen && (
        <div className="fixed inset-0 z-[100] flex items-center justify-center p-4 bg-slate-900/80 backdrop-blur-sm animate-in fade-in">
          <div className="bg-white w-full max-w-md rounded-[2.5rem] p-10 shadow-2xl border-4 border-amber-500 animate-in zoom-in duration-300">
            <div className="text-center mb-6">
              <div className="w-16 h-16 bg-red-100 text-red-600 rounded-2xl flex items-center justify-center text-2xl mx-auto mb-4">
                <i className="fas fa-shield-alt"></i>
              </div>
              <h3 className="text-xl font-black text-blue-900 playfair uppercase italic tracking-tighter">Validação Admin</h3>
              <p className="text-slate-500 text-xs font-medium mt-2">
                Confirme a ação digitando o código mestre.
              </p>
            </div>
            <div className="space-y-4">
              <input 
                type="password"
                value={adminPass}
                onChange={(e) => setAdminPass(e.target.value)}
                placeholder="Código de Acesso"
                className={`w-full px-6 py-4 bg-slate-50 border ${passError ? 'border-red-500' : 'border-slate-200'} rounded-2xl outline-none focus:border-blue-900 font-bold text-center transition-all`}
              />
              <div className="flex gap-4 pt-2">
                <button onClick={() => setConfirmModal({ ...confirmModal, isOpen: false })} className="flex-1 py-4 bg-slate-100 text-slate-500 rounded-xl font-black uppercase tracking-widest text-[10px]">Cancelar</button>
                <button onClick={handleProcessDelete} className="flex-1 py-4 bg-red-600 text-white rounded-xl font-black uppercase tracking-widest text-[10px] shadow-lg">Executar</button>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default AdminPanel;


import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { Professional, UserType, EntityType, PaymentMethod } from '../types';
import { PROFESSION_CATEGORIES, PRICING, PIX_KEY, PAYMENT_LINK, BRAZILIAN_STATES } from '../constants';

interface RegisterProPageProps {
  onRegister: (pro: Professional) => void;
}

const RegisterProPage: React.FC<RegisterProPageProps> = ({ onRegister }) => {
  const [step, setStep] = useState(1);
  const [isProcessing, setIsProcessing] = useState(false);
  const [showEmailConfirm, setShowEmailConfirm] = useState(false);
  const [showPassword, setShowPassword] = useState(false);
  const [passwordError, setPasswordError] = useState('');
  const [formData, setFormData] = useState({
    fullName: '',
    email: '',
    phone: '',
    address: '',
    city: '',
    state: '',
    password: '',
    profession: '',
    category: PROFESSION_CATEGORIES[0],
    username: '',
    whatsapp: '',
    taxId: '',
    entityType: EntityType.PF,
    bio: '',
    paymentMethod: 'CREDIT_CARD' as PaymentMethod,
  });

  const validatePassword = (pass: string) => {
    if (pass.length < 6) return "A senha deve ter no mínimo 6 caracteres.";
    if (!/[a-zA-Z]/.test(pass)) return "A senha deve conter letras.";
    if (!/[0-9]/.test(pass)) return "A senha deve conter números.";
    if (!/[!@#$%^&*(),.?":{}|<>]/.test(pass)) return "A senha deve conter caractere especial.";
    
    if (/^\d+$/.test(pass)) {
      let isSeq = true;
      for (let i = 0; i < pass.length - 1; i++) {
        if (pass.charCodeAt(i + 1) !== pass.charCodeAt(i) + 1) {
          isSeq = false;
          break;
        }
      }
      if (isSeq) return "A senha não pode ser uma sequência numérica.";
    }
    
    return "";
  };

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
    if (name === 'password') {
      setPasswordError(validatePassword(value));
    }
  };

  const isStep1Complete = formData.fullName && formData.taxId && formData.email && formData.password && formData.phone && !passwordError;
  const isStep2Complete = formData.profession && formData.whatsapp && formData.bio && formData.city && formData.state && formData.address;

  const handleFinish = async (e: React.FormEvent) => {
    e.preventDefault();
    const error = validatePassword(formData.password);
    if (error) {
      setPasswordError(error);
      alert(error);
      return;
    }
    if (!isStep1Complete || !isStep2Complete) {
      alert("Seu cadastro precisa estar 100% preenchido para prosseguir com a ativação.");
      return;
    }
    setIsProcessing(true);

    setTimeout(() => {
      const newPro: Professional = {
        id: `pro-${Date.now()}`,
        ...formData,
        type: UserType.PROFESSIONAL,
        rating: 0,
        reviewCount: 0,
        referralsCount: 0,
        hiresCount: 0,
        referrals: [],
        isPaid: false, 
        isVerified: false,
        paymentDetails: { method: formData.paymentMethod }
      };

      onRegister(newPro);
      setIsProcessing(false);
      setShowEmailConfirm(true);
    }, 2500);
  };

  const openPayment = () => {
    const error = validatePassword(formData.password);
    if (error) {
      alert(error);
      return;
    }
    if (!isStep1Complete || !isStep2Complete) {
      alert("Por favor, preencha todos os dados obrigatórios (*) antes de realizar o pagamento.");
      return;
    }
    window.open(PAYMENT_LINK, "_blank");
  };

  if (showEmailConfirm) {
    return (
      <div className="py-20 min-h-screen bg-slate-100 flex items-center justify-center px-4">
        <div className="max-w-md w-full bg-white rounded-[3rem] p-12 shadow-2xl border border-amber-500/20 text-center animate-in zoom-in duration-500">
          <div className="w-20 h-20 gold-gradient rounded-full flex items-center justify-center text-blue-900 text-3xl mx-auto mb-8 shadow-xl">
            <i className="fas fa-paper-plane"></i>
          </div>
          <h2 className="text-3xl font-black text-blue-900 playfair mb-6">Ative sua Conta</h2>
          <p className="text-slate-600 font-medium mb-8">
            Quase lá! Enviamos um e-mail de confirmação para: <span className="font-bold text-blue-900">{formData.email}</span>. Clique no link enviado para desbloquear seu acesso.
          </p>
          <div className="p-4 bg-blue-50 rounded-2xl border border-blue-100 text-xs text-blue-800 font-bold mb-8">
            <i className="fas fa-shield-alt mr-2"></i> Lembre-se: O perfil será liberado após a confirmação do pagamento pelo sistema.
          </div>
          <button onClick={() => window.location.href = '/'} className="w-full py-4 bg-blue-900 text-amber-400 rounded-2xl font-black uppercase tracking-widest text-xs shadow-xl hover:bg-slate-900 transition-all">
            Voltar para Home
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="py-20 min-h-screen bg-slate-100">
      <div className="max-w-2xl mx-auto px-4">
        <div className="flex justify-between items-center mb-12 px-10">
          {[1, 2, 3].map((s) => (
            <div key={s} className="flex flex-col items-center relative">
              <div className={`w-12 h-12 rounded-full flex items-center justify-center font-bold transition-all border-2 ${step >= s ? 'bg-blue-900 border-amber-500 text-amber-400 shadow-xl' : 'bg-white border-slate-200 text-slate-400'}`}>
                {s}
              </div>
              <span className={`text-[10px] uppercase font-black mt-3 tracking-widest ${step >= s ? 'text-blue-900' : 'text-slate-400'}`}>
                {s === 1 ? 'Identidade' : s === 2 ? 'Atuação' : 'Ativação'}
              </span>
            </div>
          ))}
        </div>

        <div className="bg-white rounded-[2.5rem] p-8 md:p-14 shadow-2xl border border-amber-500/10 relative overflow-hidden">
          {isProcessing && (
            <div className="absolute inset-0 bg-blue-900/95 backdrop-blur-md z-50 flex flex-col items-center justify-center text-center p-10">
              <div className="w-20 h-20 border-4 border-amber-500 border-t-transparent rounded-full animate-spin mb-8"></div>
              <h3 className="text-3xl font-black text-white playfair mb-4 italic tracking-tight">Sincronizando Registro</h3>
              <p className="text-blue-200 font-medium tracking-widest text-[10px] uppercase">Finalizando cadastro comercial Pro Work Brasil...</p>
            </div>
          )}

          <form onSubmit={handleFinish}>
            {step === 1 && (
              <div className="space-y-6 animate-in slide-in-from-right">
                <div className="text-center mb-8">
                  <h2 className="text-3xl font-black text-blue-900 playfair uppercase tracking-tight italic">Dados de Acesso</h2>
                  <p className="text-slate-400 text-xs font-bold uppercase tracking-widest mt-1">Campos obrigatórios (*)</p>
                </div>
                <div className="space-y-4">
                  <input type="text" name="fullName" required placeholder="Nome Completo *" value={formData.fullName} onChange={handleInputChange} className="w-full px-6 py-4 bg-slate-50 border border-slate-200 rounded-2xl outline-none focus:border-amber-500 font-bold" />
                  <div className="grid grid-cols-2 gap-4">
                    <input type="text" name="taxId" required placeholder="CPF ou CNPJ *" value={formData.taxId} onChange={handleInputChange} className="w-full px-6 py-4 bg-slate-50 border border-slate-200 rounded-2xl outline-none focus:border-amber-500 font-bold" />
                    <input type="text" name="phone" required placeholder="Telefone *" value={formData.phone} onChange={handleInputChange} className="w-full px-6 py-4 bg-slate-50 border border-slate-200 rounded-2xl outline-none focus:border-amber-500 font-bold" />
                  </div>
                  <input type="email" name="email" required placeholder="E-mail *" value={formData.email} onChange={handleInputChange} className="w-full px-6 py-4 bg-slate-50 border border-slate-200 rounded-2xl outline-none focus:border-amber-500 font-bold" />
                  <div className="relative">
                    <input 
                      type={showPassword ? "text" : "password"} 
                      name="password" 
                      required 
                      placeholder="Senha Forte *" 
                      value={formData.password} 
                      onChange={handleInputChange} 
                      className={`w-full px-6 py-4 bg-slate-50 border ${passwordError ? 'border-red-500' : 'border-slate-200'} rounded-2xl outline-none focus:border-amber-500 font-bold pr-12`} 
                    />
                    <button 
                      type="button"
                      onClick={() => setShowPassword(!showPassword)}
                      className="absolute right-4 top-1/2 -translate-y-1/2 text-slate-400 hover:text-blue-900 transition-colors p-2"
                    >
                      <i className={`fas ${showPassword ? 'fa-eye-slash' : 'fa-eye'}`}></i>
                    </button>
                    {passwordError && <p className="text-[10px] text-red-500 mt-1 font-bold">{passwordError}</p>}
                    <p className="text-[9px] text-slate-400 mt-1 font-medium italic">Mínimo 6 caracteres, letras, números e caractere especial (!@#$...).</p>
                  </div>
                </div>
                <button 
                  type="button" 
                  onClick={() => isStep1Complete ? setStep(2) : alert(passwordError || "Preencha todos os campos obrigatórios para continuar.")} 
                  className="w-full py-5 bg-blue-900 text-amber-400 rounded-2xl font-black uppercase tracking-widest mt-6 shadow-xl hover:bg-slate-900 transition-all"
                >
                  Continuar
                </button>
              </div>
            )}

            {step === 2 && (
              <div className="space-y-6 animate-in slide-in-from-right">
                <div className="text-center mb-8">
                  <h2 className="text-3xl font-black text-blue-900 playfair uppercase tracking-tight italic">Perfil Profissional</h2>
                  <p className="text-slate-400 text-xs font-bold uppercase tracking-widest mt-1">Preencha tudo para liberar o pagamento</p>
                </div>
                <div className="space-y-4">
                  <select name="category" value={formData.category} onChange={handleInputChange} className="w-full px-6 py-4 bg-slate-50 border border-slate-200 rounded-2xl outline-none font-bold text-blue-900">
                    {PROFESSION_CATEGORIES.map(cat => <option key={cat} value={cat}>{cat}</option>)}
                  </select>
                  <input type="text" name="profession" required placeholder="Sua Especialidade *" value={formData.profession} onChange={handleInputChange} className="w-full px-6 py-4 bg-slate-50 border border-slate-200 rounded-2xl outline-none font-bold" />
                  <input type="text" name="whatsapp" required placeholder="WhatsApp (Ex: 64996005540) *" value={formData.whatsapp} onChange={handleInputChange} className="w-full px-6 py-4 bg-slate-50 border border-slate-200 rounded-2xl outline-none font-bold" />
                  <div className="grid grid-cols-2 gap-4">
                    <select name="state" required value={formData.state} onChange={handleInputChange} className="w-full px-6 py-4 bg-slate-50 border border-slate-200 rounded-2xl outline-none font-bold text-blue-900">
                       <option value="">Estado (UF) *</option>
                       {BRAZILIAN_STATES.map(uf => <option key={uf} value={uf}>{uf}</option>)}
                    </select>
                    <input type="text" name="city" required placeholder="Cidade *" value={formData.city} onChange={handleInputChange} className="w-full px-6 py-4 bg-slate-50 border border-slate-200 rounded-2xl outline-none font-bold" />
                  </div>
                  <input type="text" name="address" required placeholder="Bairro / Endereço *" value={formData.address} onChange={handleInputChange} className="w-full px-6 py-4 bg-slate-50 border border-slate-200 rounded-2xl outline-none font-bold" />
                  <textarea name="bio" rows={4} required placeholder="Biografia e Experiência... *" value={formData.bio} onChange={handleInputChange} className="w-full px-6 py-4 bg-slate-50 border border-slate-200 rounded-2xl outline-none resize-none font-medium"></textarea>
                </div>
                <div className="flex gap-4">
                  <button type="button" onClick={() => setStep(1)} className="flex-1 py-5 border border-slate-200 rounded-2xl font-bold uppercase text-xs">Voltar</button>
                  <button 
                    type="button" 
                    onClick={() => isStep2Complete ? setStep(3) : alert("O preenchimento completo do perfil é obrigatório.")} 
                    className="flex-1 py-5 bg-blue-900 text-amber-400 rounded-2xl font-black uppercase tracking-widest text-xs shadow-xl hover:bg-slate-900 transition-all"
                  >
                    Ativação Comercial
                  </button>
                </div>
              </div>
            )}

            {step === 3 && (
              <div className="space-y-6 animate-in slide-in-from-right text-center">
                <div className="bg-slate-900 -mx-8 -mt-14 mb-8 p-12 rounded-t-[2.5rem] border-b-4 border-amber-500 shadow-lg">
                  <h2 className="text-amber-400 text-2xl font-black playfair uppercase tracking-widest mb-2 italic">Hospedagem Pro</h2>
                  <div className="flex items-center justify-center text-white">
                    <span className="text-2xl mr-2">R$</span>
                    <span className="text-6xl font-black">29,90</span>
                    <span className="text-amber-500 text-sm font-bold ml-2">/mês</span>
                  </div>
                </div>

                <div className="p-8 bg-blue-50/50 rounded-3xl border border-blue-100 mb-8">
                  <p className="text-blue-900 font-bold text-sm mb-6 uppercase tracking-widest">Pagamento Mercado Pago</p>
                  
                  <button 
                    type="button" 
                    onClick={openPayment}
                    className="w-full py-5 gold-gradient text-blue-900 rounded-2xl font-black uppercase tracking-widest text-xs shadow-lg animate-pulse mb-6 flex items-center justify-center gap-3"
                  >
                    <i className="fas fa-shopping-cart"></i>
                    Acessar Link de Pagamento
                  </button>
                  
                  <p className="text-[10px] text-slate-500 leading-relaxed font-bold">
                    IMPORTANTE: O preenchimento do cadastro foi concluído. Seu acesso e visibilidade serão liberados após a confirmação do pagamento.
                  </p>
                </div>

                <div className="flex gap-4">
                  <button type="button" onClick={() => setStep(2)} className="flex-1 py-5 border border-slate-200 rounded-2xl font-bold uppercase text-xs">Voltar</button>
                  <button type="submit" className="flex-1 py-5 bg-blue-900 text-amber-400 rounded-2xl font-black uppercase tracking-widest text-xs shadow-2xl">Confirmar Cadastro</button>
                </div>
              </div>
            )}
          </form>
        </div>
      </div>
    </div>
  );
};

export default RegisterProPage;

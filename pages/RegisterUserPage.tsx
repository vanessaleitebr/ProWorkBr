
import React, { useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { User, UserType } from '../types';
import { BRAZILIAN_STATES } from '../constants';

interface RegisterUserPageProps {
  onRegister: (user: User) => void;
}

const RegisterUserPage: React.FC<RegisterUserPageProps> = ({ onRegister }) => {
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
    password: ''
  });

  const validatePassword = (pass: string) => {
    if (pass.length < 6) return "A senha deve ter no mínimo 6 caracteres.";
    if (!/[a-zA-Z]/.test(pass)) return "A senha deve conter letras.";
    if (!/[0-9]/.test(pass)) return "A senha deve conter números.";
    if (!/[!@#$%^&*(),.?":{}|<>]/.test(pass)) return "A senha deve conter ao menos um caractere especial.";
    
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

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
    if (name === 'password') {
      setPasswordError(validatePassword(value));
    }
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!formData.state) {
      alert("Por favor, selecione seu Estado.");
      return;
    }
    const error = validatePassword(formData.password);
    if (error) {
      setPasswordError(error);
      return;
    }
    const newUser: User = {
      id: `user-${Date.now()}`,
      ...formData,
      type: UserType.CLIENT
    };
    onRegister(newUser);
    setShowEmailConfirm(true);
  };

  if (showEmailConfirm) {
    return (
      <div className="py-20 min-h-screen bg-slate-100 flex items-center justify-center px-4">
        <div className="max-w-md w-full bg-white rounded-[3rem] p-12 shadow-2xl border border-amber-500/20 text-center animate-in zoom-in duration-500">
          <div className="w-20 h-20 gold-gradient rounded-full flex items-center justify-center text-blue-900 text-3xl mx-auto mb-8 shadow-xl">
            <i className="fas fa-paper-plane"></i>
          </div>
          <h2 className="text-3xl font-black text-blue-900 playfair mb-6">Ative seu Acesso</h2>
          <p className="text-slate-600 font-medium mb-8">
            Enviamos um link de confirmação para <span className="font-bold text-blue-900">{formData.email}</span>. Verifique seu e-mail para concluir o cadastro.
          </p>
          <button onClick={() => window.location.href = '/'} className="w-full py-4 bg-blue-900 text-amber-400 rounded-2xl font-black uppercase tracking-widest text-xs shadow-xl">
            Ir para a Home
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="py-20 bg-slate-100 min-h-screen flex items-center justify-center px-4">
      <div className="w-full max-w-2xl bg-white rounded-[3rem] p-10 md:p-16 shadow-2xl border border-amber-500/10">
        <div className="mb-10 text-center">
          <div className="inline-block gold-gradient p-3 rounded-2xl text-blue-900 mb-6">
            <i className="fas fa-user-plus text-2xl"></i>
          </div>
          <h2 className="text-4xl font-black text-blue-900 mb-2 playfair italic uppercase tracking-tight">Nova Conta Cliente</h2>
          <p className="text-slate-500 font-medium italic">Faça parte da nossa rede de indicações.</p>
        </div>

        <form onSubmit={handleSubmit} className="space-y-6">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div className="col-span-full">
               <label className="block text-[10px] font-black text-slate-400 uppercase mb-2 tracking-widest">Nome Completo</label>
               <input type="text" name="fullName" required onChange={handleInputChange} className="w-full px-6 py-4 bg-slate-50 border border-slate-200 rounded-2xl outline-none focus:border-amber-500 font-bold text-blue-900" />
            </div>
            <div>
               <label className="block text-[10px] font-black text-slate-400 uppercase mb-2 tracking-widest">E-mail</label>
               <input type="email" name="email" required onChange={handleInputChange} className="w-full px-6 py-4 bg-slate-50 border border-slate-200 rounded-2xl outline-none focus:border-amber-500 font-bold text-blue-900" />
            </div>
            <div>
               <label className="block text-[10px] font-black text-slate-400 uppercase mb-2 tracking-widest">Senha de Acesso</label>
               <div className="relative">
                 <input 
                  type={showPassword ? "text" : "password"} 
                  name="password" 
                  required 
                  onChange={handleInputChange} 
                  className={`w-full px-6 py-4 bg-slate-50 border ${passwordError ? 'border-red-500' : 'border-slate-200'} rounded-2xl outline-none focus:border-amber-500 font-bold text-blue-900 pr-12`} 
                  placeholder="Letras, números e especial"
                 />
                 <button 
                   type="button"
                   onClick={() => setShowPassword(!showPassword)}
                   className="absolute right-4 top-1/2 -translate-y-1/2 text-slate-400 hover:text-blue-900 transition-colors p-2"
                 >
                   <i className={`fas ${showPassword ? 'fa-eye-slash' : 'fa-eye'}`}></i>
                 </button>
               </div>
               {passwordError && <p className="text-[10px] text-red-500 mt-1 font-bold">{passwordError}</p>}
               <p className="text-[9px] text-slate-400 mt-1 font-medium italic">Mínimo 6 caracteres, letras, números e caractere especial (!@#$...).</p>
            </div>
            <div>
               <label className="block text-[10px] font-black text-slate-400 uppercase mb-2 tracking-widest">Whatsapp / Telefone</label>
               <input type="text" name="phone" required onChange={handleInputChange} className="w-full px-6 py-4 bg-slate-50 border border-slate-200 rounded-2xl outline-none focus:border-amber-500 font-bold text-blue-900" placeholder="(00) 00000-0000" />
            </div>
            <div>
               <label className="block text-[10px] font-black text-slate-400 uppercase mb-2 tracking-widest">Estado (UF)</label>
               <select name="state" required value={formData.state} onChange={handleInputChange} className="w-full px-6 py-4 bg-slate-50 border border-slate-200 rounded-2xl outline-none focus:border-amber-500 font-bold text-blue-900">
                  <option value="">Selecione...</option>
                  {BRAZILIAN_STATES.map(uf => <option key={uf} value={uf}>{uf}</option>)}
               </select>
            </div>
            <div>
               <label className="block text-[10px] font-black text-slate-400 uppercase mb-2 tracking-widest">Cidade</label>
               <input type="text" name="city" required onChange={handleInputChange} className="w-full px-6 py-4 bg-slate-50 border border-slate-200 rounded-2xl outline-none focus:border-amber-500 font-bold text-blue-900" placeholder="Cidade" />
            </div>
            <div className="col-span-full">
               <label className="block text-[10px] font-black text-slate-400 uppercase mb-2 tracking-widest">Endereço Completo</label>
               <input type="text" name="address" required onChange={handleInputChange} className="w-full px-6 py-4 bg-slate-50 border border-slate-200 rounded-2xl outline-none focus:border-amber-500 font-bold text-blue-900" placeholder="Rua, Número, Bairro" />
            </div>
          </div>

          <div className="pt-4">
             <button type="submit" className="w-full py-5 bg-blue-900 text-amber-400 rounded-2xl font-black shadow-xl hover:bg-slate-900 transition-all uppercase tracking-widest text-xs">Criar Minha Conta</button>
          </div>
          <p className="text-center text-[10px] font-black text-slate-400 uppercase tracking-widest">
            Já tem uma conta? <Link to="/login" className="text-blue-900 hover:text-amber-600">Fazer Login</Link>
          </p>
        </form>
      </div>
    </div>
  );
};

export default RegisterUserPage;

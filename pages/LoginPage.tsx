
import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { User, Professional, UserType } from '../types';

interface LoginPageProps {
  onLogin: (user: User | Professional) => void;
  professionals: Professional[];
  clients: User[];
}

const LoginPage: React.FC<LoginPageProps> = ({ onLogin, professionals, clients }) => {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [error, setError] = useState('');
  const [isLoading, setIsLoading] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setError('');
    setIsLoading(true);

    setTimeout(() => {
      // Busca no banco de profissionais
      const pro = professionals.find(p => p.email === email && p.password === password);
      if (pro) {
        onLogin(pro);
        return;
      }

      // Busca no banco de clientes
      const client = clients.find(c => c.email === email && c.password === password);
      if (client) {
        onLogin(client);
        return;
      }

      setError('E-mail ou senha incorretos. Verifique seus dados e tente novamente.');
      setIsLoading(false);
    }, 1200);
  };

  return (
    <div className="min-h-screen flex items-center justify-center px-4 bg-slate-100">
      <div className="w-full max-w-md bg-white rounded-[3rem] p-12 shadow-2xl border border-amber-500/10 relative overflow-hidden">
        <div className="absolute top-0 right-0 w-32 h-32 bg-blue-900/5 rounded-bl-full"></div>
        
        <div className="text-center mb-10 relative z-10">
          <div className="inline-block gold-gradient p-4 rounded-2xl text-blue-900 mb-6 shadow-xl">
            <i className="fas fa-user-circle text-3xl"></i>
          </div>
          <h2 className="text-3xl font-black text-blue-900 playfair">Área de Acesso</h2>
          <p className="text-slate-500 mt-2 font-medium italic">Seja bem-vindo de volta</p>
        </div>

        {error && (
          <div className="mb-6 p-4 bg-red-50 text-red-600 rounded-2xl text-xs font-bold flex items-center border border-red-200">
            <i className="fas fa-exclamation-circle mr-2"></i> {error}
          </div>
        )}

        <form onSubmit={handleSubmit} className="space-y-6 relative z-10">
          <div className="space-y-4">
            <div>
              <label className="block text-[10px] font-black text-slate-400 uppercase mb-2 tracking-widest">E-mail</label>
              <input 
                type="email" 
                required
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                className="w-full px-6 py-4 bg-slate-50 border border-slate-200 rounded-2xl outline-none focus:border-amber-500 transition-all font-bold text-blue-900"
                placeholder="seu@email.com"
              />
            </div>
            <div>
              <label className="block text-[10px] font-black text-slate-400 uppercase mb-2 tracking-widest">Senha</label>
              <div className="relative">
                <input 
                  type={showPassword ? "text" : "password"} 
                  required
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  className="w-full px-6 py-4 bg-slate-50 border border-slate-200 rounded-2xl outline-none focus:border-amber-500 transition-all font-bold text-blue-900 pr-12"
                  placeholder="••••••••"
                />
                <button 
                  type="button"
                  onClick={() => setShowPassword(!showPassword)}
                  className="absolute right-4 top-1/2 -translate-y-1/2 text-slate-400 hover:text-blue-900 transition-colors p-2"
                >
                  <i className={`fas ${showPassword ? 'fa-eye-slash' : 'fa-eye'}`}></i>
                </button>
              </div>
            </div>
          </div>

          <button 
            type="submit" 
            disabled={isLoading}
            className="w-full py-5 bg-blue-900 text-amber-400 rounded-2xl font-black shadow-xl hover:bg-slate-900 transition-all uppercase tracking-widest text-xs flex items-center justify-center gap-2"
          >
            {isLoading ? <i className="fas fa-circle-notch animate-spin"></i> : <i className="fas fa-sign-in-alt"></i>}
            Entrar no Sistema
          </button>
        </form>

        <div className="mt-10 pt-8 border-t border-slate-100 text-center relative z-10">
          <p className="text-slate-400 text-[10px] font-bold uppercase tracking-widest mb-4">Ainda não tem conta?</p>
          <div className="flex flex-col gap-3">
            <Link to="/register-user" className="text-blue-900 hover:text-amber-600 font-black text-xs uppercase tracking-widest border border-slate-200 py-3 rounded-xl transition-all">Sou Cliente</Link>
            <Link to="/register-pro" className="gold-gradient text-blue-900 py-3 rounded-xl font-black text-xs uppercase tracking-widest shadow-md transition-all">Sou Profissional</Link>
          </div>
        </div>
      </div>
    </div>
  );
};

export default LoginPage;

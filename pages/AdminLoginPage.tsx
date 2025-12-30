
import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { User, UserType } from '../types';
import { ADMIN_CREDENTIALS } from '../constants';

interface AdminLoginPageProps {
  onLogin: (user: User) => void;
}

const AdminLoginPage: React.FC<AdminLoginPageProps> = ({ onLogin }) => {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [error, setError] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const navigate = useNavigate();

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setError('');
    setIsLoading(true);

    setTimeout(() => {
      if (email === ADMIN_CREDENTIALS.EMAIL && password === ADMIN_CREDENTIALS.PASSWORD) {
        // Fix: Added missing 'state' property to comply with the User interface definition
        onLogin({
          id: 'admin-master',
          fullName: 'Administrador ProWorkBr',
          email: ADMIN_CREDENTIALS.EMAIL,
          phone: 'Confidencial',
          address: 'Central de Operações',
          city: 'Digital',
          state: 'GO',
          type: UserType.ADMIN
        });
        navigate('/admin');
      } else {
        setError('Acesso Negado. As credenciais administrativas fornecidas são inválidas.');
        setIsLoading(false);
      }
    }, 1500);
  };

  return (
    <div className="min-h-screen flex items-center justify-center px-4 bg-slate-900">
      <div className="w-full max-w-md bg-white rounded-[3rem] p-12 shadow-[0_0_50px_rgba(212,175,55,0.2)] border border-amber-500/30 relative overflow-hidden">
        <div className="absolute top-0 right-0 w-32 h-32 bg-blue-900/5 rounded-bl-full"></div>
        
        <div className="text-center mb-10 relative z-10">
          <div className="inline-block gold-gradient p-4 rounded-2xl text-blue-900 mb-6 shadow-xl">
            <i className="fas fa-user-shield text-3xl"></i>
          </div>
          <h2 className="text-3xl font-black text-blue-900 playfair uppercase tracking-tight italic">Gestão Mestre</h2>
          <p className="text-slate-500 mt-2 font-black text-[10px] uppercase tracking-[0.3em]">Terminal de Acesso Restrito</p>
        </div>

        {error && (
          <div className="mb-6 p-4 bg-red-50 text-red-700 rounded-2xl text-[10px] font-black uppercase tracking-widest flex items-center border border-red-200 animate-pulse">
            <i className="fas fa-shield-alt mr-2"></i> {error}
          </div>
        )}

        <form onSubmit={handleSubmit} className="space-y-6 relative z-10">
          <div className="space-y-4">
            <div>
              <label className="block text-[10px] font-black text-slate-400 uppercase mb-2 tracking-widest">E-mail Administrativo</label>
              <input 
                type="email" 
                required
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                className="w-full px-6 py-4 bg-slate-50 border border-slate-200 rounded-2xl outline-none focus:border-amber-500 transition-all font-bold text-blue-900"
                placeholder="admin@prowork.br"
              />
            </div>
            <div>
              <label className="block text-[10px] font-black text-slate-400 uppercase mb-2 tracking-widest">Código de Acesso Mestre</label>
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
            className="w-full py-5 bg-slate-900 text-amber-500 rounded-2xl font-black shadow-2xl hover:bg-black transition-all uppercase tracking-widest text-xs flex items-center justify-center gap-2 border border-amber-500/20"
          >
            {isLoading ? <i className="fas fa-circle-notch animate-spin"></i> : <i className="fas fa-fingerprint"></i>}
            Validar Credenciais
          </button>
        </form>

        <div className="mt-8 text-center">
            <button onClick={() => navigate('/')} className="text-slate-400 text-[10px] font-black uppercase tracking-widest hover:text-blue-900">
                Voltar ao Site Público
            </button>
        </div>
      </div>
    </div>
  );
};

export default AdminLoginPage;

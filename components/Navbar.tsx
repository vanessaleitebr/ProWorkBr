
import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { User, UserType } from '../types';

interface NavbarProps {
  user: User | null;
  onLogout: () => void;
  isSyncing?: boolean;
}

const Navbar: React.FC<NavbarProps> = ({ user, onLogout, isSyncing }) => {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <nav className="sticky top-0 z-50 glass-effect">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between h-20 items-center">
          <div className="flex items-center gap-4">
            <Link to="/" className="flex items-center space-x-2 group">
              <div className="gold-gradient p-2 rounded-xl text-blue-900 shadow-lg transition-transform group-hover:rotate-12">
                <i className="fas fa-crown text-xl"></i>
              </div>
              <span className="text-2xl font-extrabold tracking-tight gold-text">
                ProWorkBr
              </span>
            </Link>
            
            {/* Indicador de Nuvem Unificada */}
            <div className={`flex items-center gap-1.5 px-3 py-1 rounded-full border ${isSyncing ? 'bg-amber-500/10 border-amber-500/30' : 'bg-emerald-500/10 border-emerald-500/30'} hidden sm:flex`}>
              <div className={`w-1.5 h-1.5 rounded-full ${isSyncing ? 'bg-amber-500 animate-pulse' : 'bg-emerald-500'}`}></div>
              <span className={`text-[8px] font-black uppercase tracking-widest ${isSyncing ? 'text-amber-500' : 'text-emerald-500'}`}>
                {isSyncing ? 'Sincronizando...' : 'Base Unificada'}
              </span>
            </div>
          </div>

          <div className="hidden md:flex items-center space-x-8">
            <Link to="/" className="text-slate-200 hover:text-amber-400 font-medium transition-colors">Início</Link>
            <Link to="/search" className="text-slate-200 hover:text-amber-400 font-medium transition-colors">Profissionais</Link>
            
            {!user && (
              <div className="relative group">
                <button className="text-slate-200 hover:text-amber-400 font-medium transition-colors flex items-center gap-1">
                  Cadastro <i className="fas fa-chevron-down text-[10px]"></i>
                </button>
                <div className="absolute top-full left-0 w-48 bg-slate-900 border border-amber-500/20 rounded-2xl py-2 opacity-0 invisible group-hover:opacity-100 group-hover:visible transition-all shadow-2xl">
                  <Link to="/register-user" className="block px-6 py-3 text-sm text-slate-200 hover:bg-amber-500 hover:text-blue-900 font-bold">Sou Cliente</Link>
                  <Link to="/register-pro" className="block px-6 py-3 text-sm text-slate-200 hover:bg-amber-500 hover:text-blue-900 font-bold">Sou Profissional</Link>
                </div>
              </div>
            )}
            
            {user ? (
              <div className="flex items-center space-x-4">
                {user.type === UserType.PROFESSIONAL && (
                  <Link to="/dashboard" className="text-amber-400 hover:text-amber-300 font-bold border border-amber-500/30 px-4 py-1.5 rounded-full">Painel Pro</Link>
                )}
                {user.type === UserType.CLIENT && (
                  <Link to="/user-dashboard" className="text-amber-400 hover:text-amber-300 font-bold border border-amber-500/30 px-4 py-1.5 rounded-full">Minhas Contratações</Link>
                )}
                {user.type === UserType.ADMIN && (
                  <Link to="/admin" className="text-amber-400 hover:text-amber-300 font-bold border border-amber-500/30 px-4 py-1.5 rounded-full">Gestão</Link>
                )}
                <div className="flex items-center space-x-3 pl-4 border-l border-slate-700">
                  <div className="text-right">
                    <p className="text-sm font-semibold text-white leading-tight">{user.fullName.split(' ')[0]}</p>
                    <p className="text-[10px] text-amber-500 font-bold uppercase tracking-tighter">Membro</p>
                  </div>
                  <button onClick={onLogout} className="p-2 text-slate-400 hover:text-red-500 transition-colors">
                    <i className="fas fa-sign-out-alt"></i>
                  </button>
                </div>
              </div>
            ) : (
              <div className="flex items-center space-x-4">
                <Link to="/login" className="text-slate-200 hover:text-amber-400 font-medium">Entrar</Link>
                <Link to="/register-user" className="gold-gradient text-blue-900 px-6 py-2.5 rounded-full font-bold shadow-lg hover:brightness-110 transition-all">
                  Começar
                </Link>
              </div>
            )}
          </div>

          <div className="md:hidden flex items-center gap-4">
             {isSyncing && <div className="w-2 h-2 bg-amber-500 rounded-full animate-pulse"></div>}
            <button onClick={() => setIsOpen(!isOpen)} className="text-amber-400 p-2">
              <i className={`fas ${isOpen ? 'fa-times' : 'fa-bars'} text-2xl`}></i>
            </button>
          </div>
        </div>
      </div>

      {isOpen && (
        <div className="md:hidden bg-slate-900 border-t border-amber-500/20 py-4 px-4 space-y-4">
          <Link to="/" className="block text-slate-200 font-medium" onClick={() => setIsOpen(false)}>Início</Link>
          <Link to="/search" className="block text-slate-200 font-medium" onClick={() => setIsOpen(false)}>Profissionais</Link>
          <Link to="/register-user" className="block text-slate-200 font-medium" onClick={() => setIsOpen(false)}>Cadastro Cliente</Link>
          <Link to="/register-pro" className="block text-slate-200 font-medium" onClick={() => setIsOpen(false)}>Cadastro Profissional</Link>
          {user ? (
             <button onClick={() => {onLogout(); setIsOpen(false);}} className="block text-red-400 font-medium">Sair</button>
          ) : (
             <Link to="/login" className="block text-amber-400 font-medium" onClick={() => setIsOpen(false)}>Entrar</Link>
          )}
        </div>
      )}
    </nav>
  );
};

export default Navbar;

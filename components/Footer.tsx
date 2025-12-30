
import React from 'react';
import { Link } from 'react-router-dom';

const Footer: React.FC = () => {
  return (
    <footer className="bg-slate-900 text-slate-400 py-16 px-4 border-t border-amber-500/20">
      <div className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-4 gap-12">
        <div className="col-span-1 md:col-span-1">
          <Link to="/" className="flex items-center space-x-2 mb-6 group">
            <div className="gold-gradient p-2 rounded-xl text-blue-900 shadow-lg transition-transform group-hover:rotate-12">
              <i className="fas fa-crown text-sm"></i>
            </div>
            <span className="text-xl font-extrabold tracking-tight gold-text">ProWorkBr</span>
          </Link>
          <p className="text-sm leading-relaxed mb-6">
            A Pro Work nasceu da ideia de unir em um só lugar as indicações profissionais da sua cidade.
          </p>
          <div className="flex space-x-4">
            <a 
              href="https://www.instagram.com/proworkbr" 
              target="_blank" 
              rel="noopener noreferrer" 
              className="w-10 h-10 rounded-full bg-slate-800 flex items-center justify-center hover:bg-amber-500 hover:text-blue-900 transition-all"
            >
              <i className="fab fa-instagram"></i>
            </a>
          </div>
        </div>

        <div>
          <h4 className="text-white font-black uppercase text-xs tracking-widest mb-6">Plataforma</h4>
          <ul className="space-y-4 text-sm font-medium">
            <li><Link to="/how-it-works" className="hover:text-amber-400 transition-colors">Como funciona</Link></li>
            <li><Link to="/search" className="hover:text-amber-400 transition-colors">Profissionais</Link></li>
            <li><Link to="/register-user" className="hover:text-amber-400 transition-colors">Cadastrar-se</Link></li>
            <li><Link to="/refer-platform" className="hover:text-amber-400 transition-colors">Indique nossa plataforma</Link></li>
          </ul>
        </div>

        <div>
          <h4 className="text-white font-black uppercase text-xs tracking-widest mb-6">Suporte</h4>
          <ul className="space-y-4 text-sm font-medium">
            <li><Link to="/faq" className="hover:text-amber-400 transition-colors">Perguntas frequentes</Link></li>
            <li><Link to="/privacy" className="hover:text-amber-400 transition-colors">Políticas de Privacidade</Link></li>
            <li><Link to="/terms" className="hover:text-amber-400 transition-colors">Termos de Uso</Link></li>
            <li><Link to="/contact" className="hover:text-amber-400 transition-colors">Contato</Link></li>
          </ul>
        </div>

        <div>
          <h4 className="text-white font-black uppercase text-xs tracking-widest mb-6">Atendimento</h4>
          <p className="text-sm mb-4">Dúvidas ou suporte técnico? Fale conosco agora mesmo.</p>
          <a href="https://wa.me/5564996005540" target="_blank" className="flex items-center text-amber-500 font-bold hover:scale-105 transition-transform">
            <i className="fab fa-whatsapp mr-2 text-xl"></i>
            (64) 99600-5540
          </a>
        </div>
      </div>
      
      <div className="max-w-7xl mx-auto mt-16 pt-8 border-t border-slate-800 flex flex-col md:flex-row justify-between items-center gap-4">
        <p className="text-[10px] font-bold uppercase tracking-[0.2em]">
          © 2025 ProWorkBr. Todos os direitos reservados.
        </p>
        <Link 
          to="/admin-login" 
          className="text-[10px] font-black text-slate-700 hover:text-amber-500 transition-colors uppercase tracking-[0.3em] flex items-center gap-2"
        >
          <i className="fas fa-lock text-[8px]"></i>
          Portal Administrativo
        </Link>
      </div>
    </footer>
  );
};

export default Footer;

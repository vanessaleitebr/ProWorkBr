
import React from 'react';

const Contact: React.FC = () => {
  return (
    <div className="py-20 bg-slate-100 min-h-screen flex items-center justify-center px-4">
      <div className="max-w-2xl w-full bg-white rounded-[3rem] p-12 md:p-16 shadow-2xl text-center border border-amber-500/10">
        <div className="gold-gradient w-20 h-20 rounded-3xl flex items-center justify-center text-blue-900 text-3xl mx-auto mb-8 shadow-xl">
          <i className="fas fa-headset"></i>
        </div>
        <h1 className="text-4xl font-black text-blue-900 playfair mb-4">Contato</h1>
        <p className="text-slate-500 mb-12 font-medium">Nossa equipe de elite está pronta para te atender.</p>
        
        <div className="space-y-6">
          <a href="https://wa.me/5564996005540" target="_blank" className="flex items-center justify-between p-6 bg-slate-50 rounded-2xl border border-slate-100 hover:border-amber-500/50 transition-all group">
            <div className="flex items-center text-left">
              <div className="w-12 h-12 bg-emerald-100 text-emerald-600 rounded-xl flex items-center justify-center mr-4">
                <i className="fab fa-whatsapp text-2xl"></i>
              </div>
              <div>
                <p className="text-[10px] font-black text-slate-400 uppercase tracking-widest">Whatsapp</p>
                <p className="text-blue-900 font-black">(64) 99600-5540</p>
              </div>
            </div>
            <i className="fas fa-chevron-right text-slate-300 group-hover:text-amber-500"></i>
          </a>

          <a href="mailto:proworkbr.app@gmail.com" className="flex items-center justify-between p-6 bg-slate-50 rounded-2xl border border-slate-100 hover:border-amber-500/50 transition-all group">
            <div className="flex items-center text-left">
              <div className="w-12 h-12 bg-blue-100 text-blue-600 rounded-xl flex items-center justify-center mr-4">
                <i className="fas fa-envelope text-xl"></i>
              </div>
              <div>
                <p className="text-[10px] font-black text-slate-400 uppercase tracking-widest">E-mail Profissional</p>
                <p className="text-blue-900 font-black">proworkbr.app@gmail.com</p>
              </div>
            </div>
            <i className="fas fa-chevron-right text-slate-300 group-hover:text-amber-500"></i>
          </a>
        </div>
      </div>
    </div>
  );
};

export default Contact;

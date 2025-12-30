
import React, { useMemo } from 'react';
import { Link } from 'react-router-dom';
import { Professional, Hire, Review, User } from '../types';
import ProfessionalCard from '../components/ProfessionalCard';

interface HomePageProps {
  professionals: Professional[];
  hires: Hire[];
  user: User | Professional | null;
  onHire: (pro: Professional) => void;
}

const HomePage: React.FC<HomePageProps> = ({ professionals, hires, user, onHire }) => {
  // Ordenar profissionais por número de indicações
  const rankedPros = [...professionals].sort((a, b) => (b.referralsCount || 0) - (a.referralsCount || 0));

  // Coletar todos os reviews de todos os profissionais para o painel aleatório
  const allReviews = useMemo(() => {
    const reviews: { review: Review; proName: string; proProfession: string; proId: string }[] = [];
    professionals.forEach(pro => {
      if (pro.reviews) {
        pro.reviews.forEach(rev => {
          reviews.push({ review: rev, proName: pro.fullName, proProfession: pro.profession, proId: pro.id });
        });
      }
    });
    // Embaralhar
    return reviews.sort(() => Math.random() - 0.5);
  }, [professionals]);

  const handleSharePro = (name: string, profession: string) => {
    const text = encodeURIComponent(`Olha esse profissional que encontrei no ProWorkBr: ${name} (${profession}). Ele tem ótimas avaliações! Veja mais na plataforma: https://proworkbr.netlify.app/`);
    window.open(`https://wa.me/?text=${text}`, '_blank');
  };

  const handleProRedirect = (proId: string) => {
    const pro = professionals.find(p => p.id === proId);
    if (pro) {
      onHire(pro);
    }
  };

  return (
    <div className="pb-20">
      {/* Hero Section Premium */}
      <section className="relative pt-20 pb-32 bg-blue-900 overflow-hidden">
        <div className="absolute inset-0 opacity-10">
          <div className="grid grid-cols-8 h-full">
            {[...Array(64)].map((_, i) => <div key={i} className="border border-amber-500/20"></div>)}
          </div>
        </div>
        
        <div className="max-w-7xl mx-auto px-4 relative z-10 text-center">
          <div className="gold-gradient inline-block px-4 py-1 rounded-full text-blue-900 text-[10px] font-black uppercase tracking-widest mb-6">
            Pro Work Brasil
          </div>
          <h1 className="text-5xl md:text-7xl font-black text-white mb-8 playfair leading-tight">
            Encontre aqui seu <br/><span className="gold-text">profissional qualificado</span>
          </h1>
          <p className="text-blue-100 text-lg md:text-xl max-w-3xl mx-auto mb-12">
            Na ProWorkBr você encontra vários profissionais de diversas áreas para contratação imediata, diretamente da plataforma, facilitando seu contato. E mais, você também pode indicar esse profissional para outras pessoas. Qualidade garantida por quem já usou.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Link to="/search" className="gold-gradient text-blue-900 px-12 py-5 rounded-2xl font-black shadow-2xl hover:scale-105 transition-transform uppercase tracking-widest text-sm">
              Buscar Profissionais
            </Link>
            <Link to="/register-pro" className="bg-white/10 backdrop-blur-md text-white border border-white/20 px-12 py-5 rounded-2xl font-black hover:bg-white/20 transition-all uppercase tracking-widest text-sm">
              Quero me Cadastrar
            </Link>
          </div>
        </div>
      </section>

      {/* Ranking de Indicações */}
      <section className="max-w-7xl mx-auto px-4 -mt-16 relative z-20 mb-20">
        <div className="bg-white rounded-[3rem] p-8 md:p-12 shadow-2xl border border-amber-500/10">
          <div className="flex flex-col md:flex-row justify-between items-end mb-12 gap-6">
            <div>
              <h2 className="text-3xl font-black text-blue-900 playfair flex items-center">
                <i className="fas fa-award text-amber-500 mr-3"></i>
                Ranking de Elite
              </h2>
              <p className="text-slate-500 font-medium">Os profissionais mais indicados pela nossa comunidade</p>
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {rankedPros.slice(0, 6).map((pro, index) => (
              <div key={pro.id} className="relative">
                <div className="absolute -top-4 -left-4 w-12 h-12 bg-blue-900 text-amber-400 rounded-2xl flex items-center justify-center font-black text-xl shadow-xl z-10 border border-amber-500/30">
                  #{index + 1}
                </div>
                <ProfessionalCard 
                  pro={pro} 
                  isLoggedIn={!!user} 
                  onHire={() => onHire(pro)}
                />
              </div>
            ))}
            {rankedPros.length === 0 && (
              <div className="col-span-full py-20 text-center text-slate-400 font-medium italic">
                Aguardando os primeiros profissionais de elite se cadastrarem...
              </div>
            )}
          </div>
        </div>
      </section>

      {/* Painel de Depoimentos Aleatórios */}
      {allReviews.length > 0 && (
        <section className="max-w-7xl mx-auto px-4 mb-20">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-black text-blue-900 playfair italic uppercase tracking-tight">O que dizem nossos <span className="gold-text">Clientes</span></h2>
            <p className="text-slate-500 font-medium">Experiências reais de quem contratou pela Pro Work Brasil</p>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {allReviews.slice(0, 6).map((item, idx) => (
              <div key={idx} className="bg-white p-8 rounded-[2rem] shadow-xl border border-blue-50 relative group hover:-translate-y-2 transition-transform duration-300">
                <i className="fas fa-quote-right absolute top-6 right-8 text-blue-50 text-4xl group-hover:text-amber-100 transition-colors"></i>
                
                <div className="flex justify-between items-start mb-4">
                  <div className="flex text-amber-400 text-xs">
                    {[...Array(5)].map((_, i) => (
                      <i key={i} className={`fas fa-star ${i < item.review.rating ? 'text-amber-500' : 'text-slate-200'}`}></i>
                    ))}
                  </div>
                  <button 
                    onClick={() => handleSharePro(item.proName, item.proProfession)}
                    className="text-emerald-500 hover:text-emerald-600 transition-colors flex items-center gap-1.5 text-[9px] font-black uppercase tracking-widest"
                    title="Indicar este profissional para um amigo"
                  >
                    <i className="fab fa-whatsapp"></i> Indicar Pro
                  </button>
                </div>

                <p className="text-slate-600 italic mb-6 leading-relaxed font-medium">
                  "{item.review.comment}"
                </p>
                
                <div className="flex items-center gap-4">
                  <div className="w-10 h-10 bg-slate-100 rounded-full flex items-center justify-center text-blue-900 font-black text-xs">
                    {item.review.clientName.charAt(0)}
                  </div>
                  <div className="text-left">
                    <h4 className="text-sm font-black text-blue-900">{item.review.clientName}</h4>
                    <p className="text-[10px] text-slate-400 uppercase font-bold tracking-widest">
                      Avaliou <button onClick={() => handleProRedirect(item.proId)} className="text-amber-600 hover:text-amber-700 font-black hover:underline transition-all">
                        {item.proName}
                      </button> ({item.proProfession})
                    </p>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </section>
      )}

      <div className="mt-12 text-center">
        <Link to="/search" className="text-blue-900 font-black uppercase tracking-widest text-xs hover:text-amber-600 transition-colors">
          Ver todos os profissionais <i className="fas fa-arrow-right ml-2"></i>
        </Link>
      </div>
    </div>
  );
};

export default HomePage;

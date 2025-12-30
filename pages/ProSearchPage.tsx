
import React, { useState } from 'react';
import { Professional, User } from '../types';
import ProfessionalCard from '../components/ProfessionalCard';
import { PROFESSION_CATEGORIES, BRAZILIAN_STATES } from '../constants';

interface ProSearchPageProps {
  professionals: Professional[];
  user: User | null;
  onHire: (pro: Professional) => void;
}

const ProSearchPage: React.FC<ProSearchPageProps> = ({ professionals, user, onHire }) => {
  const [searchTerm, setSearchTerm] = useState('');
  const [citySearch, setCitySearch] = useState('');
  const [selectedState, setSelectedState] = useState('Todos');
  const [selectedCategory, setSelectedCategory] = useState('Todos');

  const filtered = professionals.filter(pro => {
    const matchesSearch = pro.fullName.toLowerCase().includes(searchTerm.toLowerCase()) || 
                          pro.profession.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesCity = pro.city.toLowerCase().includes(citySearch.toLowerCase());
    const matchesState = selectedState === 'Todos' || pro.state === selectedState;
    const matchesCat = selectedCategory === 'Todos' || pro.category === selectedCategory;
    return matchesSearch && matchesCity && matchesState && matchesCat;
  });

  return (
    <div className="py-12 bg-slate-100 min-h-screen">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col gap-8 mb-12">
          <div className="text-center md:text-left">
            <h1 className="text-4xl font-extrabold text-blue-900 mb-2 playfair">Catálogo de Talentos</h1>
            <p className="text-slate-500">Encontre profissionais verificados pela nossa elite.</p>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-4 gap-4 bg-white p-4 rounded-[2.5rem] shadow-xl border border-slate-200">
            <input 
              type="text" 
              placeholder="Profissional ou serviço..."
              className="px-6 py-4 bg-slate-50 border border-slate-100 rounded-2xl w-full focus:ring-2 focus:ring-amber-500 outline-none transition-all"
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
            />
            <div className="grid grid-cols-3 gap-2">
                <select 
                  className="col-span-1 px-4 py-4 bg-slate-50 border border-slate-100 rounded-2xl focus:ring-2 focus:ring-amber-500 outline-none appearance-none cursor-pointer font-bold text-blue-900"
                  value={selectedState}
                  onChange={(e) => setSelectedState(e.target.value)}
                >
                  <option value="Todos">UF</option>
                  {BRAZILIAN_STATES.map(uf => <option key={uf} value={uf}>{uf}</option>)}
                </select>
                <input 
                  type="text" 
                  placeholder="Cidade..."
                  className="col-span-2 px-6 py-4 bg-slate-50 border border-slate-100 rounded-2xl w-full focus:ring-2 focus:ring-amber-500 outline-none transition-all"
                  value={citySearch}
                  onChange={(e) => setCitySearch(e.target.value)}
                />
            </div>
            <select 
              className="px-6 py-4 bg-slate-50 border border-slate-100 rounded-2xl focus:ring-2 focus:ring-amber-500 outline-none appearance-none cursor-pointer font-bold text-blue-900"
              value={selectedCategory}
              onChange={(e) => setSelectedCategory(e.target.value)}
            >
              <option value="Todos">Todas as Áreas</option>
              {PROFESSION_CATEGORIES.map(cat => <option key={cat} value={cat}>{cat}</option>)}
            </select>
          </div>
        </div>

        {filtered.length > 0 ? (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {filtered.map(pro => (
              <ProfessionalCard 
                key={pro.id} 
                pro={pro} 
                isLoggedIn={!!user} 
                onHire={() => onHire(pro)}
              />
            ))}
          </div>
        ) : (
          <div className="text-center py-20 bg-white rounded-[3rem] border border-dashed border-slate-300">
            <i className="fas fa-search-location text-5xl text-slate-200 mb-4"></i>
            <h3 className="text-xl font-bold text-slate-400">Sem resultados para esta busca</h3>
          </div>
        )}
      </div>
    </div>
  );
};

export default ProSearchPage;

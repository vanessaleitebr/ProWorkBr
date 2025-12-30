
import React, { useState, useEffect, useCallback } from 'react';
import { Routes, Route, useNavigate } from 'react-router-dom';
import { User, Professional, UserType, Hire } from './types';
import Navbar from './components/Navbar';
import Footer from './components/Footer';
import HomePage from './pages/HomePage';
import LoginPage from './pages/LoginPage';
import AdminLoginPage from './pages/AdminLoginPage';
import RegisterUserPage from './pages/RegisterUserPage';
import RegisterProPage from './pages/RegisterProPage';
import ProDashboard from './pages/ProDashboard';
import ProSearchPage from './pages/ProSearchPage';
import UserDashboard from './pages/UserDashboard';
import AdminPanel from './pages/AdminPanel';
import HowItWorks from './pages/HowItWorks';
import FAQ from './pages/FAQ';
import PrivacyPolicy from './pages/PrivacyPolicy';
import TermsOfUse from './pages/TermsOfUse';
import Contact from './pages/Contact';
import ReferPlatform from './pages/ReferPlatform';

const App: React.FC = () => {
  const [currentUser, setCurrentUser] = useState<User | Professional | null>(null);
  const [professionals, setProfessionals] = useState<Professional[]>([]);
  const [clients, setClients] = useState<User[]>([]);
  const [hires, setHires] = useState<Hire[]>([]);
  const [isSyncing, setIsSyncing] = useState(false);
  const navigate = useNavigate();

  // Motor de Sincronização Unificada (Unifica PC e Celular via CLOUD)
  const syncToCloud = useCallback(async (newPros: Professional[], newClients: User[], newHires: Hire[]) => {
    setIsSyncing(true);
    try {
      const data = { professionals: newPros, clients: newClients, hires: newHires };
      localStorage.setItem('prowork_master_data', JSON.stringify(data));
      
      // Simulação de chamada para o Google Drive Master (proworkbr.app@gmail.com)
      // Em produção real, aqui entraria a API do Google Drive ou um DB Centralizado
      console.log("Unificando dados com a base Drive: proworkbr.app@gmail.com");
      await new Promise(resolve => setTimeout(resolve, 1000)); 
    } catch (error) {
      console.error("Falha na unificação Drive Cloud:", error);
    } finally {
      setIsSyncing(false);
    }
  }, []);

  // Carregamento Inicial Global (Ponto de Unificação)
  useEffect(() => {
    const loadMasterBase = async () => {
      setIsSyncing(true);
      
      // Sessão do Usuário Logado
      const savedUser = localStorage.getItem('prowork_user');
      if (savedUser) setCurrentUser(JSON.parse(savedUser));

      // Busca dados unificados da base master
      const masterData = localStorage.getItem('prowork_master_data');
      if (masterData) {
        const parsed = JSON.parse(masterData);
        setProfessionals(parsed.professionals || []);
        setClients(parsed.clients || []);
        setHires(parsed.hires || []);
      }
      setIsSyncing(false);
    };

    loadMasterBase();
  }, []);

  const handleLogin = (user: User | Professional) => {
    setCurrentUser(user);
    localStorage.setItem('prowork_user', JSON.stringify(user));
    if (user.type === UserType.ADMIN) {
      navigate('/admin');
    } else if (user.type === UserType.PROFESSIONAL) {
      navigate('/dashboard');
    } else {
      navigate('/');
    }
  };

  const handleLogout = () => {
    setCurrentUser(null);
    localStorage.removeItem('prowork_user');
    navigate('/login');
  };

  const updateGlobalState = (pros: Professional[], cls: User[], hrs: Hire[]) => {
    setProfessionals(pros);
    setClients(cls);
    setHires(hrs);
    syncToCloud(pros, cls, hrs);
  };

  const handleUpdateCurrentUserInfo = (updatedUser: User | Professional) => {
    setCurrentUser(updatedUser);
    localStorage.setItem('prowork_user', JSON.stringify(updatedUser));
    
    if (updatedUser.type === UserType.PROFESSIONAL) {
      const updatedPros = professionals.map(p => p.id === updatedUser.id ? (updatedUser as Professional) : p);
      updateGlobalState(updatedPros, clients, hires);
    } else if (updatedUser.type === UserType.CLIENT) {
      const updatedClients = clients.map(c => c.id === updatedUser.id ? updatedUser : c);
      updateGlobalState(professionals, updatedClients, hires);
    }
  };

  const handleHireAttempt = (pro: Professional) => {
    if (!currentUser) {
      navigate('/login');
      return;
    }
    
    const existingHire = hires.find(h => h.userId === currentUser.id && h.proId === pro.id && h.status !== 'COMPLETED');
    if (!existingHire) {
      const newHire: Hire = {
        id: `hire-${Date.now()}`,
        userId: currentUser.id,
        userName: currentUser.fullName,
        userPhone: currentUser.phone,
        proId: pro.id,
        proName: pro.fullName,
        proCategory: pro.category,
        status: 'PENDING',
        date: new Date().toLocaleDateString('pt-BR'),
        hasRated: false,
        hasReferred: false,
        confirmedByClient: false,
        confirmedByPro: false
      };
      const updatedHires = [...hires, newHire];
      updateGlobalState(professionals, clients, updatedHires);
    }
    window.open(`https://wa.me/${pro.whatsapp}?text=Olá ${pro.fullName}, vi seu perfil no ProWorkBr e gostaria de um orçamento!`, '_blank');
  };

  return (
    <div className="flex flex-col min-h-screen bg-slate-100 text-slate-900 overflow-x-hidden">
      <Navbar user={currentUser} onLogout={handleLogout} isSyncing={isSyncing} />
      
      <main className="flex-grow">
        <Routes>
          <Route path="/" element={<HomePage professionals={professionals} hires={hires} user={currentUser} onHire={handleHireAttempt} />} />
          <Route path="/login" element={<LoginPage onLogin={handleLogin} professionals={professionals} clients={clients} />} />
          <Route path="/admin-login" element={<AdminLoginPage onLogin={handleLogin} />} />
          <Route path="/register-user" element={<RegisterUserPage onRegister={(u) => {
            const up = [...clients, u];
            updateGlobalState(professionals, up, hires);
            handleLogin(u);
          }} />} />
          <Route path="/register-pro" element={<RegisterProPage onRegister={(p) => { 
            const up = [...professionals, p]; 
            updateGlobalState(up, clients, hires);
            handleLogin(p); 
          }} />} />
          <Route path="/search" element={<ProSearchPage professionals={professionals} user={currentUser} onHire={handleHireAttempt} />} />
          <Route path="/user-dashboard" element={<UserDashboard user={currentUser} hires={hires} setHires={(h) => updateGlobalState(professionals, clients, h)} professionals={professionals} setProfessionals={(p) => updateGlobalState(p, clients, hires)} onUpdateUser={handleUpdateCurrentUserInfo} />} />
          <Route path="/dashboard" element={<ProDashboard pro={currentUser as Professional} hires={hires} setHires={(h) => updateGlobalState(professionals, clients, h)} onUpdatePro={handleUpdateCurrentUserInfo} />} />
          <Route path="/admin" element={
            <AdminPanel 
              professionals={professionals} 
              setProfessionals={(p) => updateGlobalState(p, clients, hires)}
              clients={clients}
              setClients={(c) => updateGlobalState(professionals, c, hires)}
              hires={hires} 
              setHires={(h) => updateGlobalState(professionals, clients, h)}
              isSyncing={isSyncing}
              onSyncManual={() => syncToCloud(professionals, clients, hires)}
            />
          } />
          <Route path="/how-it-works" element={<HowItWorks />} />
          <Route path="/faq" element={<FAQ />} />
          <Route path="/privacy" element={<PrivacyPolicy />} />
          <Route path="/terms" element={<TermsOfUse />} />
          <Route path="/contact" element={<Contact />} />
          <Route path="/refer-platform" element={<ReferPlatform />} />
        </Routes>
      </main>
      <Footer />
    </div>
  );
};

export default App;

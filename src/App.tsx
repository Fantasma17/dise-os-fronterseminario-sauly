import React, { useState } from 'react';
import Sidebar from './components/Sidebar';
import Dashboard from './components/Dashboard';
import Grados from './components/Grados';
import Materias from './components/Materias';
import Quiz from './components/Quiz';
import Ranking from './components/Ranking';
import Perfil from './components/Perfil';

function App() {
  const [activeMenuItem, setActiveMenuItem] = useState('dashboard');

  const handleMenuClick = (item: string) => {
    setActiveMenuItem(item);
  };

  const renderContent = () => {
    switch (activeMenuItem) {
      case 'dashboard':
        return <Dashboard />;
      case 'grados':
        return <Grados />;
      case 'materias':
        return <Materias />;
      case 'quiz':
        return <Quiz />;
      case 'ranking':
        return <Ranking />;
      case 'perfil':
        return <Perfil />;
      default:
        return <Dashboard />;
    }
  };

  return (
    <div className="flex min-h-screen bg-gray-100">
      <Sidebar activeItem={activeMenuItem} onMenuClick={handleMenuClick} />
      {renderContent()}
    </div>
  );
}

export default App;
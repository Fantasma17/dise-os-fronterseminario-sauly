import React from 'react';
import { 
  Home, 
  GraduationCap, 
  BookOpen, 
  Brain, 
  Trophy, 
  User, 
  LogOut,
  Bell
} from 'lucide-react';

interface SidebarProps {
  activeItem: string;
  onMenuClick: (item: string) => void;
}

const Sidebar: React.FC<SidebarProps> = ({ activeItem, onMenuClick }) => {
  const menuItems = [
    { id: 'dashboard', label: 'Dashboard', sublabel: 'Vista general', icon: Home },
    { id: 'grados', label: 'Grados', sublabel: 'Gestión de grados', icon: GraduationCap },
    { id: 'materias', label: 'Materias', sublabel: 'Lista de materias', icon: BookOpen },
    { id: 'quiz', label: 'Quiz', sublabel: 'Gestión de quizzes', icon: Brain },
    { id: 'ranking', label: 'Ranking', sublabel: 'Rankings y estadísticas', icon: Trophy },
    { id: 'perfil', label: 'Perfil', sublabel: 'Mi perfil', icon: User },
  ];

  return (
    <div className="w-64 bg-slate-800 min-h-screen flex flex-col">
      {/* Logo */}
      <div className="p-6 border-b border-slate-700">
        <div className="flex items-center space-x-3">
          <div className="bg-blue-500 rounded-lg p-2">
            <Brain className="w-6 h-6 text-white" />
          </div>
          <span className="text-white text-xl font-bold">QuizGames</span>
        </div>
      </div>

      {/* User Profile */}
      <div className="p-6 border-b border-slate-700">
        <div className="flex items-center space-x-3">
          <div className="w-10 h-10 bg-blue-500 rounded-full flex items-center justify-center">
            <span className="text-white font-semibold">AM</span>
          </div>
          <div>
            <p className="text-white font-medium">Ana Martinez</p>
            <p className="text-slate-400 text-sm">Maestro</p>
          </div>
        </div>
      </div>

      {/* Navigation Menu */}
      <nav className="flex-1 p-4">
        <ul className="space-y-2">
          {menuItems.map((item) => {
            const Icon = item.icon;
            const isActive = activeItem === item.id;
            
            return (
              <li key={item.id}>
                <button
                  onClick={() => onMenuClick(item.id)}
                  className={`w-full flex items-center space-x-3 p-3 rounded-lg text-left transition-colors ${
                    isActive
                      ? 'bg-blue-600 text-white'
                      : 'text-slate-300 hover:bg-slate-700 hover:text-white'
                  }`}
                >
                  <Icon className="w-5 h-5" />
                  <div>
                    <p className="font-medium">{item.label}</p>
                    <p className="text-xs opacity-75">{item.sublabel}</p>
                  </div>
                </button>
              </li>
            );
          })}
        </ul>
      </nav>

      {/* Logout */}
      <div className="p-4 border-t border-slate-700">
        <button className="w-full flex items-center space-x-3 p-3 rounded-lg text-red-400 hover:bg-slate-700 transition-colors">
          <LogOut className="w-5 h-5" />
          <span>Cerrar Sesión</span>
        </button>
      </div>
    </div>
  );
};

export default Sidebar;
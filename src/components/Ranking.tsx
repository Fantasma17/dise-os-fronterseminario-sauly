import React, { useState } from 'react';
import { 
  Trophy, 
  Medal, 
  Star, 
  TrendingUp,
  Crown,
  Award
} from 'lucide-react';

interface Estudiante {
  id: string;
  nombre: string;
  nivel: number;
  promedio: number;
  quizzes: number;
  xp: number;
  avatar: string;
  posicion: number;
}

const Ranking: React.FC = () => {
  const [activeTab, setActiveTab] = useState('Ranking General');

  const [estudiantes] = useState<Estudiante[]>([
    {
      id: '1',
      nombre: 'María González',
      nivel: 3,
      promedio: 100,
      quizzes: 2,
      xp: 150,
      avatar: '👩‍🎓',
      posicion: 1
    },
    {
      id: '2',
      nombre: 'Carlos Rodríguez',
      nivel: 2,
      promedio: 67,
      quizzes: 1,
      xp: 20,
      avatar: '👨‍🎓',
      posicion: 2
    },
    {
      id: '3',
      nombre: 'Ana Martínez',
      nivel: 1,
      promedio: 45,
      quizzes: 1,
      xp: 10,
      avatar: '👩‍🏫',
      posicion: 3
    }
  ]);

  const tabs = ['Ranking General', 'Por Materia'];

  const getPositionIcon = (posicion: number) => {
    switch (posicion) {
      case 1:
        return <Crown className="w-6 h-6 text-yellow-500" />;
      case 2:
        return <Medal className="w-6 h-6 text-gray-400" />;
      case 3:
        return <Award className="w-6 h-6 text-orange-500" />;
      default:
        return <span className="w-6 h-6 flex items-center justify-center text-gray-500 font-bold">{posicion}</span>;
    }
  };

  const getPositionBorder = (posicion: number) => {
    switch (posicion) {
      case 1:
        return 'border-yellow-200 bg-yellow-50';
      case 2:
        return 'border-gray-200 bg-gray-50';
      case 3:
        return 'border-orange-200 bg-orange-50';
      default:
        return 'border-gray-200 bg-white';
    }
  };

  return (
    <div className="flex-1 bg-gray-50">
      {/* Header */}
      <header className="bg-white shadow-sm border-b">
        <div className="px-6 py-4">
          <div className="flex items-center justify-between">
            <div>
              <h1 className="text-2xl font-bold text-gray-900">Ranking y Estadísticas</h1>
              <p className="text-gray-600 mt-1">Compite con otros estudiantes y mejora tu rendimiento</p>
            </div>
          </div>
        </div>
      </header>

      {/* Main Content */}
      <main className="p-6 space-y-6">
        {/* Filtros de Ranking */}
        <div className="bg-white rounded-xl shadow-sm border border-gray-100 p-6">
          <div className="mb-4">
            <h3 className="text-lg font-semibold text-gray-900 mb-2">Filtros de Ranking</h3>
            <p className="text-gray-600 text-sm">Personaliza la vista del ranking</p>
          </div>
          
          <div className="flex space-x-2">
            {tabs.map((tab) => (
              <button
                key={tab}
                onClick={() => setActiveTab(tab)}
                className={`px-4 py-2 rounded-lg text-sm font-medium transition-colors ${
                  activeTab === tab
                    ? 'bg-slate-800 text-white'
                    : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
                }`}
              >
                {tab}
              </button>
            ))}
          </div>
        </div>

        {/* Top 3 Estudiantes */}
        <div className="bg-white rounded-xl shadow-sm border border-gray-100 p-6">
          <div className="flex items-center space-x-3 mb-6">
            <Trophy className="w-6 h-6 text-yellow-500" />
            <div>
              <h2 className="text-xl font-semibold text-gray-900">Top 3 Estudiantes</h2>
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {estudiantes.slice(0, 3).map((estudiante) => (
              <div 
                key={estudiante.id} 
                className={`border-2 rounded-xl p-6 text-center ${getPositionBorder(estudiante.posicion)}`}
              >
                <div className="flex justify-center mb-4">
                  {getPositionIcon(estudiante.posicion)}
                </div>
                
                <div className="text-4xl mb-3">{estudiante.avatar}</div>
                
                <h3 className="font-semibold text-gray-900 mb-1">{estudiante.nombre}</h3>
                <p className="text-sm text-gray-500 mb-4">Nivel {estudiante.nivel}</p>
                
                <div className="text-3xl font-bold text-gray-900 mb-1">{estudiante.promedio}%</div>
                <p className="text-sm text-gray-600 mb-4">Promedio</p>
                
                <div className="grid grid-cols-2 gap-4 text-center">
                  <div>
                    <p className="text-lg font-semibold text-gray-900">{estudiante.quizzes}</p>
                    <p className="text-xs text-gray-500">Quizzes</p>
                  </div>
                  <div>
                    <p className="text-lg font-semibold text-gray-900">{estudiante.xp}</p>
                    <p className="text-xs text-gray-500">XP</p>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Ranking Completo */}
        <div className="bg-white rounded-xl shadow-sm border border-gray-100 p-6">
          <div className="flex items-center space-x-3 mb-6">
            <TrendingUp className="w-6 h-6 text-blue-500" />
            <div>
              <h2 className="text-xl font-semibold text-gray-900">Ranking Completo</h2>
              <p className="text-gray-600">Todos los estudiantes ordenados por rendimiento</p>
            </div>
          </div>

          <div className="space-y-3">
            {estudiantes.map((estudiante) => (
              <div 
                key={estudiante.id} 
                className={`flex items-center justify-between p-4 rounded-lg border ${getPositionBorder(estudiante.posicion)}`}
              >
                <div className="flex items-center space-x-4">
                  <div className="flex items-center justify-center w-8 h-8">
                    {getPositionIcon(estudiante.posicion)}
                  </div>
                  
                  <div className="text-2xl">{estudiante.avatar}</div>
                  
                  <div>
                    <h4 className="font-semibold text-gray-900">{estudiante.nombre}</h4>
                    <p className="text-sm text-gray-500">Nivel {estudiante.nivel}</p>
                  </div>
                </div>

                <div className="flex items-center space-x-6">
                  <div className="text-center">
                    <p className="text-lg font-bold text-gray-900">{estudiante.promedio}%</p>
                    <p className="text-xs text-gray-500">Promedio</p>
                  </div>
                  
                  <div className="text-center">
                    <p className="text-lg font-bold text-gray-900">{estudiante.quizzes}</p>
                    <p className="text-xs text-gray-500">Quizzes</p>
                  </div>
                  
                  <div className="text-center">
                    <p className="text-lg font-bold text-gray-900">{estudiante.xp}</p>
                    <p className="text-xs text-gray-500">XP</p>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Estadísticas Generales */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          <div className="bg-white rounded-xl shadow-sm border border-gray-100 p-6 text-center">
            <div className="w-12 h-12 bg-blue-100 rounded-lg flex items-center justify-center mx-auto mb-4">
              <Trophy className="w-6 h-6 text-blue-600" />
            </div>
            <h3 className="font-semibold text-gray-900 mb-2">Total Estudiantes</h3>
            <p className="text-2xl font-bold text-gray-900">{estudiantes.length}</p>
          </div>

          <div className="bg-white rounded-xl shadow-sm border border-gray-100 p-6 text-center">
            <div className="w-12 h-12 bg-green-100 rounded-lg flex items-center justify-center mx-auto mb-4">
              <Star className="w-6 h-6 text-green-600" />
            </div>
            <h3 className="font-semibold text-gray-900 mb-2">Promedio General</h3>
            <p className="text-2xl font-bold text-gray-900">
              {Math.round(estudiantes.reduce((acc, est) => acc + est.promedio, 0) / estudiantes.length)}%
            </p>
          </div>

          <div className="bg-white rounded-xl shadow-sm border border-gray-100 p-6 text-center">
            <div className="w-12 h-12 bg-purple-100 rounded-lg flex items-center justify-center mx-auto mb-4">
              <Medal className="w-6 h-6 text-purple-600" />
            </div>
            <h3 className="font-semibold text-gray-900 mb-2">Quizzes Completados</h3>
            <p className="text-2xl font-bold text-gray-900">
              {estudiantes.reduce((acc, est) => acc + est.quizzes, 0)}
            </p>
          </div>
        </div>
      </main>
    </div>
  );
};

export default Ranking;
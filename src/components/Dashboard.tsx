import React from 'react';
import { 
  Target, 
  TrendingUp, 
  Star, 
  Award,
  Book,
  Play,
  ChevronRight,
  Bell,
  Settings
} from 'lucide-react';

const Dashboard: React.FC = () => {
  const stats = [
    {
      title: 'Quizzes Completados',
      value: '0',
      change: '+2 desde la semana pasada',
      icon: Target,
      color: 'bg-blue-500'
    },
    {
      title: 'Promedio General',
      value: '0%',
      change: '+5% desde el mes pasado',
      icon: TrendingUp,
      color: 'bg-green-500'
    },
    {
      title: 'Experiencia Total',
      value: '0',
      change: 'Nivel 1',
      icon: Star,
      color: 'bg-yellow-500'
    },
    {
      title: 'Logros Obtenidos',
      value: '0',
      change: 'de 10 disponibles',
      icon: Award,
      color: 'bg-purple-500'
    }
  ];

  const subjects = [
    {
      name: 'Matemáticas',
      progress: 0,
      color: 'bg-blue-500',
      icon: '📊'
    },
    {
      name: 'Ciencias',
      progress: 0,
      color: 'bg-green-500',
      icon: '🧪'
    },
    {
      name: 'Cultura General',
      progress: 0,
      color: 'bg-purple-500',
      icon: '🌍'
    }
  ];

  return (
    <div className="flex-1 bg-gray-50">
      {/* Header */}
      <header className="bg-white shadow-sm border-b">
        <div className="px-6 py-4">
          <div className="flex items-center justify-between">
            <div>
              <h1 className="text-2xl font-bold text-gray-900">Dashboard</h1>
              <p className="text-gray-600 mt-1">Vista general de tu progreso académico</p>
            </div>
            <div className="flex items-center space-x-4">
              <button className="relative p-2 text-gray-600 hover:bg-gray-100 rounded-lg">
                <Bell className="w-5 h-5" />
                <span className="absolute -top-1 -right-1 w-3 h-3 bg-red-500 rounded-full"></span>
              </button>
              <button className="p-2 text-gray-600 hover:bg-gray-100 rounded-lg">
                <Settings className="w-5 h-5" />
              </button>
              <div className="flex items-center space-x-2">
                <span className="text-sm text-gray-700">Ana Martinez</span>
                <div className="w-8 h-8 bg-blue-500 rounded-full flex items-center justify-center">
                  <span className="text-white text-xs font-semibold">M</span>
                </div>
                <span className="bg-blue-100 text-blue-800 text-xs px-2 py-1 rounded-full">Maestro</span>
              </div>
            </div>
          </div>
        </div>
      </header>

      {/* Main Content */}
      <main className="p-6 space-y-6">
        {/* Welcome Banner */}
        <div className="bg-gradient-to-r from-blue-600 to-blue-700 rounded-xl p-6 text-white relative overflow-hidden">
          <div className="relative z-10">
            <h2 className="text-2xl font-bold mb-2">¡Bienvenido, Ana! 👋</h2>
            <p className="text-blue-100">Gestiona tus clases y crea nuevos quizzes para tus estudiantes</p>
          </div>
          <div className="absolute right-6 top-1/2 transform -translate-y-1/2">
            <div className="w-16 h-16 bg-white bg-opacity-20 rounded-full flex items-center justify-center">
              <span className="text-2xl">👩‍🏫</span>
            </div>
            <p className="text-center text-sm mt-2 text-blue-100">Maestro</p>
          </div>
        </div>

        {/* Stats Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {stats.map((stat, index) => {
            const Icon = stat.icon;
            return (
              <div key={index} className="bg-white rounded-xl p-6 shadow-sm border border-gray-100">
                <div className="flex items-center justify-between mb-4">
                  <div className={`w-10 h-10 ${stat.color} rounded-lg flex items-center justify-center`}>
                    <Icon className="w-5 h-5 text-white" />
                  </div>
                </div>
                <h3 className="text-sm font-medium text-gray-600 mb-1">{stat.title}</h3>
                <p className="text-2xl font-bold text-gray-900 mb-1">{stat.value}</p>
                <p className="text-xs text-gray-500">{stat.change}</p>
              </div>
            );
          })}
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          {/* Progress by Subject */}
          <div className="lg:col-span-2 bg-white rounded-xl shadow-sm border border-gray-100 p-6">
            <div className="flex items-center justify-between mb-6">
              <div>
                <h3 className="text-lg font-semibold text-gray-900">Progreso por Materia</h3>
                <p className="text-sm text-gray-600">Tu avance en cada área de conocimiento</p>
              </div>
              <Book className="w-5 h-5 text-gray-400" />
            </div>
            <div className="space-y-4">
              {subjects.map((subject, index) => (
                <div key={index} className="flex items-center space-x-4 p-4 border border-gray-100 rounded-lg">
                  <div className={`w-10 h-10 ${subject.color} rounded-lg flex items-center justify-center text-white`}>
                    <span>{subject.icon}</span>
                  </div>
                  <div className="flex-1">
                    <div className="flex items-center justify-between mb-2">
                      <h4 className="font-medium text-gray-900">{subject.name}</h4>
                      <span className="text-sm text-gray-500">{subject.progress}%</span>
                    </div>
                    <div className="w-full bg-gray-200 rounded-full h-2">
                      <div 
                        className={`h-2 rounded-full ${subject.color}`}
                        style={{ width: `${subject.progress}%` }}
                      ></div>
                    </div>
                    <p className="text-xs text-gray-500 mt-1">Sin progreso</p>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Recent Achievements & Quick Actions */}
          <div className="space-y-6">
            {/* Recent Achievements */}
            <div className="bg-white rounded-xl shadow-sm border border-gray-100 p-6">
              <div className="flex items-center justify-between mb-4">
                <h3 className="text-lg font-semibold text-gray-900">Logros Recientes</h3>
                <Award className="w-5 h-5 text-gray-400" />
              </div>
              <div className="text-center py-8">
                <div className="w-16 h-16 bg-gray-100 rounded-full flex items-center justify-center mx-auto mb-3">
                  <Award className="w-8 h-8 text-gray-400" />
                </div>
                <p className="text-sm text-gray-500 mb-2">Completa quizzes para obtener logros</p>
                <p className="text-xs text-gray-400">0%</p>
              </div>
            </div>

            {/* Quick Actions */}
            <div className="bg-white rounded-xl shadow-sm border border-gray-100 p-6">
              <h3 className="text-lg font-semibold text-gray-900 mb-4">Acciones Rápidas</h3>
              <div className="space-y-3">
                <button className="w-full flex items-center justify-between p-3 text-left hover:bg-gray-50 rounded-lg transition-colors">
                  <div className="flex items-center space-x-3">
                    <Play className="w-5 h-5 text-blue-600" />
                    <span className="font-medium text-gray-900">Jugar Quiz</span>
                  </div>
                  <ChevronRight className="w-4 h-4 text-gray-400" />
                </button>
              </div>
            </div>
          </div>
        </div>
      </main>
    </div>
  );
};

export default Dashboard;
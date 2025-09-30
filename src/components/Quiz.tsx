import React, { useState } from 'react';
import { 
  Brain, 
  Plus, 
  Edit, 
  Play, 
  Clock, 
  HelpCircle,
  Calculator,
  Atom,
  Globe,
  X,
  Save
} from 'lucide-react';

interface Quiz {
  id: string;
  titulo: string;
  descripcion: string;
  materia: string;
  grado: string;
  nivel: string;
  preguntas: number;
  duracion: number;
  icon: string;
  color: string;
}

const Quiz: React.FC = () => {
  const [showCreateModal, setShowCreateModal] = useState(false);
  const [formData, setFormData] = useState({
    titulo: '',
    descripcion: '',
    materia: 'Matemáticas',
    grado: 'Primero Básico',
    nivel: 'Básico',
    preguntas: 3,
    duracion: 5
  });

  const [quizzes, setQuizzes] = useState<Quiz[]>([
    {
      id: '1',
      titulo: 'Operaciones Básicas',
      descripcion: 'Suma, resta y multiplicación básica',
      materia: 'Matemáticas',
      grado: 'Primero Básico',
      nivel: 'Básico',
      preguntas: 3,
      duracion: 5,
      icon: '📊',
      color: 'bg-blue-500'
    },
    {
      id: '2',
      titulo: 'Sistema Solar',
      descripcion: 'Conocimientos básicos sobre planetas',
      materia: 'Ciencias',
      grado: 'Primero Básico',
      nivel: 'Básico',
      preguntas: 2,
      duracion: 3,
      icon: '🧪',
      color: 'bg-green-500'
    },
    {
      id: '3',
      titulo: 'Guatemala Básico',
      descripcion: 'Conocimientos básicos sobre Guatemala',
      materia: 'Cultura General',
      grado: 'Primero Básico',
      nivel: 'Básico',
      preguntas: 2,
      duracion: 4,
      icon: '🌍',
      color: 'bg-purple-500'
    }
  ]);

  const materias = ['Matemáticas', 'Ciencias', 'Cultura General', 'Tecnología', 'Educación Cívica'];
  const grados = ['Primero Básico', 'Segundo Básico', 'Tercero Básico'];
  const niveles = ['Básico', 'Intermedio', 'Avanzado'];

  const handleCreateQuiz = () => {
    setFormData({
      titulo: '',
      descripcion: '',
      materia: 'Matemáticas',
      grado: 'Primero Básico',
      nivel: 'Básico',
      preguntas: 3,
      duracion: 5
    });
    setShowCreateModal(true);
  };

  const handleSaveQuiz = () => {
    if (!formData.titulo.trim() || !formData.descripcion.trim()) return;

    const iconMap: { [key: string]: string } = {
      'Matemáticas': '📊',
      'Ciencias': '🧪',
      'Cultura General': '🌍',
      'Tecnología': '💻',
      'Educación Cívica': '🏛️'
    };

    const colorMap: { [key: string]: string } = {
      'Matemáticas': 'bg-blue-500',
      'Ciencias': 'bg-green-500',
      'Cultura General': 'bg-purple-500',
      'Tecnología': 'bg-orange-500',
      'Educación Cívica': 'bg-red-500'
    };

    const newQuiz: Quiz = {
      id: Date.now().toString(),
      titulo: formData.titulo,
      descripcion: formData.descripcion,
      materia: formData.materia,
      grado: formData.grado,
      nivel: formData.nivel,
      preguntas: formData.preguntas,
      duracion: formData.duracion,
      icon: iconMap[formData.materia] || '📝',
      color: colorMap[formData.materia] || 'bg-gray-500'
    };

    setQuizzes([...quizzes, newQuiz]);
    setShowCreateModal(false);
  };

  const handlePlayQuiz = (quiz: Quiz) => {
    alert(`¡Iniciando quiz "${quiz.titulo}"! (Funcionalidad de juego pendiente)`);
  };

  return (
    <div className="flex-1 bg-gray-50">
      {/* Header */}
      <header className="bg-white shadow-sm border-b">
        <div className="px-6 py-4">
          <div className="flex items-center justify-between">
            <div>
              <h1 className="text-2xl font-bold text-gray-900">Centro de Quizzes</h1>
              <p className="text-gray-600 mt-1">Gestiona y crea quizzes para tus estudiantes</p>
            </div>
          </div>
        </div>
      </header>

      {/* Main Content */}
      <main className="p-6 space-y-6">
        {/* Quick Actions */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <button
            onClick={handleCreateQuiz}
            className="bg-blue-600 text-white p-6 rounded-xl hover:bg-blue-700 transition-colors flex items-center space-x-4"
          >
            <div className="w-12 h-12 bg-white bg-opacity-20 rounded-lg flex items-center justify-center">
              <Plus className="w-6 h-6" />
            </div>
            <div className="text-left">
              <h3 className="font-semibold text-lg">Crear Quiz</h3>
              <p className="text-blue-100">Nuevo quiz educativo</p>
            </div>
          </button>

          <button className="bg-purple-600 text-white p-6 rounded-xl hover:bg-purple-700 transition-colors flex items-center space-x-4">
            <div className="w-12 h-12 bg-white bg-opacity-20 rounded-lg flex items-center justify-center">
              <Edit className="w-6 h-6" />
            </div>
            <div className="text-left">
              <h3 className="font-semibold text-lg">Mis Quizzes</h3>
              <p className="text-purple-100">Gestionar mis quizzes</p>
            </div>
          </button>
        </div>

        {/* Todos los Quizzes */}
        <div className="bg-white rounded-xl shadow-sm border border-gray-100 p-6">
          <div className="flex items-center space-x-3 mb-6">
            <Brain className="w-6 h-6 text-gray-600" />
            <div>
              <h2 className="text-xl font-semibold text-gray-900">Todos los Quizzes</h2>
              <p className="text-gray-600">Todos los quizzes en el sistema</p>
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {quizzes.map((quiz) => (
              <div key={quiz.id} className="border border-gray-200 rounded-xl p-6 hover:shadow-md transition-shadow">
                <div className="flex items-center space-x-3 mb-4">
                  <div className={`w-10 h-10 ${quiz.color} rounded-lg flex items-center justify-center text-white`}>
                    {quiz.icon}
                  </div>
                  <div className="flex-1">
                    <h3 className="font-semibold text-gray-900">{quiz.titulo}</h3>
                    <p className="text-sm text-gray-500">{quiz.descripcion}</p>
                  </div>
                </div>

                <div className="space-y-2 mb-4">
                  <div className="flex flex-wrap gap-2">
                    <span className="text-xs bg-blue-100 text-blue-800 px-2 py-1 rounded">{quiz.materia}</span>
                    <span className="text-xs bg-green-100 text-green-800 px-2 py-1 rounded">{quiz.grado}</span>
                    <span className="text-xs bg-purple-100 text-purple-800 px-2 py-1 rounded">{quiz.nivel}</span>
                  </div>
                </div>

                <div className="flex items-center justify-between text-sm text-gray-600 mb-4">
                  <div className="flex items-center space-x-1">
                    <HelpCircle className="w-4 h-4" />
                    <span>{quiz.preguntas} preguntas</span>
                  </div>
                  <div className="flex items-center space-x-1">
                    <Clock className="w-4 h-4" />
                    <span>{quiz.duracion} min</span>
                  </div>
                </div>

                <div className="flex space-x-2">
                  <button
                    onClick={() => handlePlayQuiz(quiz)}
                    className="flex-1 bg-green-600 text-white px-4 py-2 rounded-lg text-sm font-medium hover:bg-green-700 transition-colors flex items-center justify-center space-x-2"
                  >
                    <Play className="w-4 h-4" />
                    <span>Vista Previa</span>
                  </button>
                  <button className="px-4 py-2 border border-gray-300 text-gray-700 rounded-lg text-sm font-medium hover:bg-gray-50 transition-colors">
                    <Edit className="w-4 h-4" />
                  </button>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Mis Quizzes Creados */}
        <div className="bg-white rounded-xl shadow-sm border border-gray-100 p-6">
          <div className="flex items-center space-x-3 mb-6">
            <Edit className="w-6 h-6 text-gray-600" />
            <div>
              <h2 className="text-xl font-semibold text-gray-900">Mis Quizzes Creados</h2>
              <p className="text-gray-600">Quizzes que has creado recientemente</p>
            </div>
          </div>
          
          <div className="text-center py-8">
            <div className="w-16 h-16 bg-gray-100 rounded-full flex items-center justify-center mx-auto mb-3">
              <Brain className="w-8 h-8 text-gray-400" />
            </div>
            <p className="text-gray-500 mb-2">Crea tu primer quiz personalizado</p>
            <button
              onClick={handleCreateQuiz}
              className="text-blue-600 hover:text-blue-700 font-medium"
            >
              Crear Quiz Ahora
            </button>
          </div>
        </div>
      </main>

      {/* Create Quiz Modal */}
      {showCreateModal && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50">
          <div className="bg-white rounded-xl p-6 w-full max-w-lg mx-4 max-h-[90vh] overflow-y-auto">
            <div className="flex items-center justify-between mb-4">
              <h3 className="text-lg font-semibold text-gray-900">Crear Nuevo Quiz</h3>
              <button
                onClick={() => setShowCreateModal(false)}
                className="p-2 text-gray-400 hover:text-gray-600 rounded-lg"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            <div className="space-y-4">
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Título del Quiz
                </label>
                <input
                  type="text"
                  value={formData.titulo}
                  onChange={(e) => setFormData(prev => ({ ...prev, titulo: e.target.value }))}
                  className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                  placeholder="Ej: Operaciones Matemáticas Básicas"
                />
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Descripción
                </label>
                <textarea
                  value={formData.descripcion}
                  onChange={(e) => setFormData(prev => ({ ...prev, descripcion: e.target.value }))}
                  className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                  rows={3}
                  placeholder="Describe brevemente el contenido del quiz"
                />
              </div>

              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    Materia
                  </label>
                  <select
                    value={formData.materia}
                    onChange={(e) => setFormData(prev => ({ ...prev, materia: e.target.value }))}
                    className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                  >
                    {materias.map(materia => (
                      <option key={materia} value={materia}>{materia}</option>
                    ))}
                  </select>
                </div>

                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    Grado
                  </label>
                  <select
                    value={formData.grado}
                    onChange={(e) => setFormData(prev => ({ ...prev, grado: e.target.value }))}
                    className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                  >
                    {grados.map(grado => (
                      <option key={grado} value={grado}>{grado}</option>
                    ))}
                  </select>
                </div>
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Nivel de Dificultad
                </label>
                <select
                  value={formData.nivel}
                  onChange={(e) => setFormData(prev => ({ ...prev, nivel: e.target.value }))}
                  className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                >
                  {niveles.map(nivel => (
                    <option key={nivel} value={nivel}>{nivel}</option>
                  ))}
                </select>
              </div>

              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    Número de Preguntas
                  </label>
                  <input
                    type="number"
                    min="1"
                    max="20"
                    value={formData.preguntas}
                    onChange={(e) => setFormData(prev => ({ ...prev, preguntas: parseInt(e.target.value) || 1 }))}
                    className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                  />
                </div>

                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    Duración (minutos)
                  </label>
                  <input
                    type="number"
                    min="1"
                    max="60"
                    value={formData.duracion}
                    onChange={(e) => setFormData(prev => ({ ...prev, duracion: parseInt(e.target.value) || 1 }))}
                    className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                  />
                </div>
              </div>
            </div>

            <div className="flex space-x-3 mt-6">
              <button
                onClick={() => setShowCreateModal(false)}
                className="flex-1 px-4 py-2 border border-gray-300 text-gray-700 rounded-lg hover:bg-gray-50 transition-colors"
              >
                Cancelar
              </button>
              <button
                onClick={handleSaveQuiz}
                className="flex-1 bg-blue-600 text-white px-4 py-2 rounded-lg hover:bg-blue-700 transition-colors flex items-center justify-center space-x-2"
              >
                <Save className="w-4 h-4" />
                <span>Crear Quiz</span>
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default Quiz;
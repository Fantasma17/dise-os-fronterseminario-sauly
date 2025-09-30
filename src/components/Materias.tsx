import React, { useState } from 'react';
import { 
  BookOpen, 
  Users, 
  Plus, 
  Filter,
  Calculator,
  Atom,
  Globe,
  Monitor,
  Scale
} from 'lucide-react';

interface Materia {
  id: string;
  nombre: string;
  descripcion: string;
  icon: string;
  color: string;
  quizzes: number;
  estudiantes: number;
  gradosDisponibles: string[];
}

const Materias: React.FC = () => {
  const [selectedGrado, setSelectedGrado] = useState('Todos los Grados');
  const [showCreateQuizModal, setShowCreateQuizModal] = useState<string | null>(null);

  const grados = ['Todos los Grados', 'Primero Básico', 'Segundo Básico', 'Tercero Básico'];

  const [materias, setMaterias] = useState<Materia[]>([
    {
      id: '1',
      nombre: 'Matemáticas',
      descripcion: 'Aritmética, álgebra y geometría básica',
      icon: '📊',
      color: 'bg-blue-500',
      quizzes: 1,
      estudiantes: 0,
      gradosDisponibles: ['Primero Básico', 'Segundo Básico', 'Tercero Básico']
    },
    {
      id: '2',
      nombre: 'Ciencias',
      descripcion: 'Biología, química y física',
      icon: '🧪',
      color: 'bg-green-500',
      quizzes: 1,
      estudiantes: 0,
      gradosDisponibles: ['Primero Básico', 'Segundo Básico', 'Tercero Básico']
    },
    {
      id: '3',
      nombre: 'Cultura General',
      descripcion: 'Historia, geografía y conocimientos generales',
      icon: '🌍',
      color: 'bg-purple-500',
      quizzes: 1,
      estudiantes: 0,
      gradosDisponibles: ['Primero Básico', 'Segundo Básico', 'Tercero Básico']
    },
    {
      id: '4',
      nombre: 'Tecnología',
      descripcion: 'Informática, tecnología moderna',
      icon: '💻',
      color: 'bg-orange-500',
      quizzes: 0,
      estudiantes: 0,
      gradosDisponibles: ['Segundo Básico', 'Tercero Básico']
    },
    {
      id: '5',
      nombre: 'Educación Cívica',
      descripcion: 'Ciudadanía, derechos y deberes',
      icon: '🏛️',
      color: 'bg-red-500',
      quizzes: 0,
      estudiantes: 0,
      gradosDisponibles: ['Primero Básico', 'Segundo Básico', 'Tercero Básico']
    }
  ]);

  const handleCreateQuiz = (materiaId: string) => {
    setMaterias(materias.map(m => 
      m.id === materiaId 
        ? { ...m, quizzes: m.quizzes + 1 }
        : m
    ));
    setShowCreateQuizModal(null);
    alert('¡Quiz creado exitosamente!');
  };

  const filteredMaterias = selectedGrado === 'Todos los Grados' 
    ? materias 
    : materias.filter(m => m.gradosDisponibles.includes(selectedGrado));

  return (
    <div className="flex-1 bg-gray-50">
      {/* Header */}
      <header className="bg-white shadow-sm border-b">
        <div className="px-6 py-4">
          <div className="flex items-center justify-between">
            <div>
              <h1 className="text-2xl font-bold text-gray-900">Materias</h1>
              <p className="text-gray-600 mt-1">Todas las materias del sistema</p>
            </div>
          </div>
        </div>
      </header>

      {/* Main Content */}
      <main className="p-6 space-y-6">
        {/* Filtros */}
        <div className="bg-white rounded-xl shadow-sm border border-gray-100 p-6">
          <div className="mb-4">
            <h3 className="text-lg font-semibold text-gray-900 mb-2">Filtrar por Grado</h3>
            <p className="text-gray-600 text-sm">Selecciona un grado para ver las materias específicas</p>
          </div>
          
          <div className="flex flex-wrap gap-2">
            {grados.map((grado) => (
              <button
                key={grado}
                onClick={() => setSelectedGrado(grado)}
                className={`px-4 py-2 rounded-lg text-sm font-medium transition-colors ${
                  selectedGrado === grado
                    ? 'bg-slate-800 text-white'
                    : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
                }`}
              >
                {grado}
              </button>
            ))}
          </div>
        </div>

        {/* Materias Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {filteredMaterias.map((materia) => (
            <div key={materia.id} className="bg-white rounded-xl shadow-sm border border-gray-100 p-6 hover:shadow-md transition-shadow">
              <div className="flex items-center space-x-3 mb-4">
                <div className={`w-12 h-12 ${materia.color} rounded-lg flex items-center justify-center text-white text-xl`}>
                  {materia.icon}
                </div>
                <div>
                  <h3 className="font-semibold text-gray-900">{materia.nombre}</h3>
                  <p className="text-sm text-gray-500">{materia.descripcion}</p>
                </div>
              </div>

              <div className="grid grid-cols-2 gap-4 mb-4">
                <div className="flex items-center space-x-2">
                  <BookOpen className="w-4 h-4 text-gray-400" />
                  <div>
                    <p className="text-lg font-semibold text-gray-900">{materia.quizzes}</p>
                    <p className="text-xs text-gray-500">Quizzes</p>
                  </div>
                </div>
                <div className="flex items-center space-x-2">
                  <Users className="w-4 h-4 text-gray-400" />
                  <div>
                    <p className="text-lg font-semibold text-gray-900">{materia.estudiantes}</p>
                    <p className="text-xs text-gray-500">Estudiantes</p>
                  </div>
                </div>
              </div>

              <div className="mb-4">
                <p className="text-sm font-medium text-gray-700 mb-2">Disponible en:</p>
                <div className="flex flex-wrap gap-1">
                  {materia.gradosDisponibles.map((grado, index) => (
                    <span key={index} className="text-xs bg-gray-100 text-gray-600 px-2 py-1 rounded">
                      {grado}
                    </span>
                  ))}
                </div>
              </div>

              <div className="flex space-x-2">
                <button
                  onClick={() => setShowCreateQuizModal(materia.id)}
                  className="flex-1 bg-slate-800 text-white px-4 py-2 rounded-lg text-sm font-medium hover:bg-slate-700 transition-colors flex items-center justify-center space-x-2"
                >
                  <Plus className="w-4 h-4" />
                  <span>Crear Quiz</span>
                </button>
                <button className="px-4 py-2 border border-gray-300 text-gray-700 rounded-lg text-sm font-medium hover:bg-gray-50 transition-colors">
                  Ver Quizzes
                </button>
              </div>
            </div>
          ))}
        </div>
      </main>

      {/* Create Quiz Modal */}
      {showCreateQuizModal && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50">
          <div className="bg-white rounded-xl p-6 w-full max-w-md mx-4">
            <h3 className="text-lg font-semibold text-gray-900 mb-4">Crear Nuevo Quiz</h3>
            <p className="text-gray-600 mb-6">
              ¿Estás seguro de que quieres crear un nuevo quiz para esta materia?
            </p>
            <div className="flex space-x-3">
              <button
                onClick={() => setShowCreateQuizModal(null)}
                className="flex-1 px-4 py-2 border border-gray-300 text-gray-700 rounded-lg hover:bg-gray-50 transition-colors"
              >
                Cancelar
              </button>
              <button
                onClick={() => handleCreateQuiz(showCreateQuizModal)}
                className="flex-1 bg-blue-600 text-white px-4 py-2 rounded-lg hover:bg-blue-700 transition-colors"
              >
                Crear Quiz
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default Materias;
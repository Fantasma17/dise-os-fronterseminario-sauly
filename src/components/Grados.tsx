import React, { useState } from 'react';
import { 
  GraduationCap, 
  Plus, 
  Edit, 
  Users, 
  BookOpen,
  X,
  Save
} from 'lucide-react';

interface Grado {
  id: string;
  nombre: string;
  nivel: number;
  materias: string[];
  estudiantesActivos: number;
}

const Grados: React.FC = () => {
  const [grados, setGrados] = useState<Grado[]>([
    {
      id: '1',
      nombre: 'Primero Básico',
      nivel: 1,
      materias: ['Matemáticas', 'Ciencias', 'Cultura General', 'Educación Cívica'],
      estudiantesActivos: 0
    },
    {
      id: '2',
      nombre: 'Segundo Básico',
      nivel: 2,
      materias: ['Matemáticas', 'Ciencias', 'Cultura General', 'Tecnología', 'Educación Cívica'],
      estudiantesActivos: 0
    },
    {
      id: '3',
      nombre: 'Tercero Básico',
      nivel: 3,
      materias: ['Matemáticas', 'Ciencias', 'Cultura General', 'Tecnología', 'Educación Cívica'],
      estudiantesActivos: 0
    }
  ]);

  const [showModal, setShowModal] = useState(false);
  const [editingGrado, setEditingGrado] = useState<Grado | null>(null);
  const [formData, setFormData] = useState({
    nombre: '',
    nivel: 1,
    materias: [] as string[]
  });

  const materiasDisponibles = [
    'Matemáticas', 'Ciencias', 'Cultura General', 'Tecnología', 
    'Educación Cívica', 'Historia', 'Geografía', 'Arte', 'Música'
  ];

  const handleCreateGrado = () => {
    setEditingGrado(null);
    setFormData({ nombre: '', nivel: 1, materias: [] });
    setShowModal(true);
  };

  const handleEditGrado = (grado: Grado) => {
    setEditingGrado(grado);
    setFormData({
      nombre: grado.nombre,
      nivel: grado.nivel,
      materias: [...grado.materias]
    });
    setShowModal(true);
  };

  const handleSaveGrado = () => {
    if (!formData.nombre.trim()) return;

    if (editingGrado) {
      setGrados(grados.map(g => 
        g.id === editingGrado.id 
          ? { ...g, nombre: formData.nombre, nivel: formData.nivel, materias: formData.materias }
          : g
      ));
    } else {
      const newGrado: Grado = {
        id: Date.now().toString(),
        nombre: formData.nombre,
        nivel: formData.nivel,
        materias: formData.materias,
        estudiantesActivos: 0
      };
      setGrados([...grados, newGrado]);
    }
    setShowModal(false);
  };

  const toggleMateria = (materia: string) => {
    setFormData(prev => ({
      ...prev,
      materias: prev.materias.includes(materia)
        ? prev.materias.filter(m => m !== materia)
        : [...prev.materias, materia]
    }));
  };

  return (
    <div className="flex-1 bg-gray-50">
      {/* Header */}
      <header className="bg-white shadow-sm border-b">
        <div className="px-6 py-4">
          <div className="flex items-center justify-between">
            <div>
              <h1 className="text-2xl font-bold text-gray-900">Gestión de Grados</h1>
              <p className="text-gray-600 mt-1">Administra los grados académicos y sus materias</p>
            </div>
          </div>
        </div>
      </header>

      {/* Main Content */}
      <main className="p-6">
        {/* Grados Académicos Section */}
        <div className="bg-white rounded-xl shadow-sm border border-gray-100 p-6">
          <div className="flex items-center justify-between mb-6">
            <div>
              <h2 className="text-xl font-semibold text-gray-900">Grados Académicos</h2>
              <p className="text-gray-600">Gestiona los grados disponibles en el sistema</p>
            </div>
            <button
              onClick={handleCreateGrado}
              className="bg-slate-800 text-white px-4 py-2 rounded-lg flex items-center space-x-2 hover:bg-slate-700 transition-colors"
            >
              <Plus className="w-4 h-4" />
              <span></span>
            </button>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {grados.map((grado) => (
              <div key={grado.id} className="border border-gray-200 rounded-xl p-6 hover:shadow-md transition-shadow">
                <div className="flex items-center justify-between mb-4">
                  <div className="flex items-center space-x-3">
                    <div className="w-12 h-12 bg-blue-500 rounded-lg flex items-center justify-center">
                      <GraduationCap className="w-6 h-6 text-white" />
                    </div>
                    <div>
                      <h3 className="font-semibold text-gray-900">{grado.nombre}</h3>
                      <p className="text-sm text-gray-500">Nivel {grado.nivel}</p>
                    </div>
                  </div>
                  <button
                    onClick={() => handleEditGrado(grado)}
                    className="p-2 text-gray-400 hover:text-gray-600 hover:bg-gray-100 rounded-lg transition-colors"
                  >
                    <Edit className="w-4 h-4" />
                  </button>
                </div>

                <div className="space-y-3">
                  <div className="flex items-center space-x-2">
                    <BookOpen className="w-4 h-4 text-gray-400" />
                    <span className="text-sm text-gray-600">Materias ({grado.materias.length})</span>
                  </div>
                  <div className="flex flex-wrap gap-1">
                    {grado.materias.slice(0, 3).map((materia, index) => (
                      <span key={index} className="text-xs bg-gray-100 text-gray-700 px-2 py-1 rounded">
                        {materia}
                      </span>
                    ))}
                    {grado.materias.length > 3 && (
                      <span className="text-xs bg-gray-100 text-gray-700 px-2 py-1 rounded">
                        +{grado.materias.length - 3} más
                      </span>
                    )}
                  </div>

                  <div className="flex items-center justify-between pt-3 border-t border-gray-100">
                    <div className="flex items-center space-x-2">
                      <Users className="w-4 h-4 text-gray-400" />
                      <span className="text-sm text-gray-600">Estudiantes activos</span>
                    </div>
                    <span className="font-semibold text-gray-900">{grado.estudiantesActivos}</span>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </main>

      {/* Modal */}
      {showModal && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50">
          <div className="bg-white rounded-xl p-6 w-full max-w-md mx-4">
            <div className="flex items-center justify-between mb-4">
              <h3 className="text-lg font-semibold text-gray-900">
                {editingGrado ? 'Editar Grado' : 'Crear Nuevo Grado'}
              </h3>
              <button
                onClick={() => setShowModal(false)}
                className="p-2 text-gray-400 hover:text-gray-600 rounded-lg"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            <div className="space-y-4">
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Nombre del Grado
                </label>
                <input
                  type="text"
                  value={formData.nombre}
                  onChange={(e) => setFormData(prev => ({ ...prev, nombre: e.target.value }))}
                  className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                  placeholder="Ej: Cuarto Básico"
                />
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Nivel
                </label>
                <select
                  value={formData.nivel}
                  onChange={(e) => setFormData(prev => ({ ...prev, nivel: parseInt(e.target.value) }))}
                  className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                >
                  {[1, 2, 3, 4, 5, 6].map(nivel => (
                    <option key={nivel} value={nivel}>Nivel {nivel}</option>
                  ))}
                </select>
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Materias
                </label>
                <div className="grid grid-cols-2 gap-2 max-h-40 overflow-y-auto">
                  {materiasDisponibles.map((materia) => (
                    <label key={materia} className="flex items-center space-x-2 cursor-pointer">
                      <input
                        type="checkbox"
                        checked={formData.materias.includes(materia)}
                        onChange={() => toggleMateria(materia)}
                        className="rounded border-gray-300 text-blue-600 focus:ring-blue-500"
                      />
                      <span className="text-sm text-gray-700">{materia}</span>
                    </label>
                  ))}
                </div>
              </div>
            </div>

            <div className="flex space-x-3 mt-6">
              <button
                onClick={() => setShowModal(false)}
                className="flex-1 px-4 py-2 border border-gray-300 text-gray-700 rounded-lg hover:bg-gray-50 transition-colors"
              >
                Cancelar
              </button>
              <button
                onClick={handleSaveGrado}
                className="flex-1 bg-blue-600 text-white px-4 py-2 rounded-lg hover:bg-blue-700 transition-colors flex items-center justify-center space-x-2"
              >
                <Save className="w-4 h-4" />
                <span>{editingGrado ? 'Actualizar' : 'Crear'}</span>
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default Grados;
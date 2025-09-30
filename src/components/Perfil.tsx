import React, { useState } from 'react';
import { 
  User, 
  Mail, 
  Calendar, 
  Edit, 
  Save, 
  X,
  Camera,
  Award,
  BookOpen,
  Trophy
} from 'lucide-react';

interface PerfilData {
  nombre: string;
  email: string;
  fechaIngreso: string;
  rol: string;
  avatar: string;
  bio: string;
  telefono: string;
  institucion: string;
}

const Perfil: React.FC = () => {
  const [isEditing, setIsEditing] = useState(false);
  const [perfilData, setPerfilData] = useState<PerfilData>({
    nombre: 'Ana Martínez',
    email: 'ana.martinez@profesor.edu.gt',
    fechaIngreso: '31/12/2023',
    rol: 'Maestro',
    avatar: '👩‍🏫',
    bio: 'Profesora de educación básica con 5 años de experiencia en enseñanza interactiva.',
    telefono: '+502 1234-5678',
    institucion: 'Escuela Nacional de Guatemala'
  });

  const [formData, setFormData] = useState<PerfilData>(perfilData);

  const estadisticas = [
    {
      titulo: 'Quizzes Creados',
      valor: '12',
      icono: BookOpen,
      color: 'bg-blue-500'
    },
    {
      titulo: 'Estudiantes Activos',
      valor: '45',
      icono: User,
      color: 'bg-green-500'
    },
    {
      titulo: 'Logros Obtenidos',
      valor: '8',
      icono: Award,
      color: 'bg-purple-500'
    },
    {
      titulo: 'Ranking Docente',
      valor: '#3',
      icono: Trophy,
      color: 'bg-yellow-500'
    }
  ];

  const handleEdit = () => {
    setFormData(perfilData);
    setIsEditing(true);
  };

  const handleSave = () => {
    setPerfilData(formData);
    setIsEditing(false);
  };

  const handleCancel = () => {
    setFormData(perfilData);
    setIsEditing(false);
  };

  const handleInputChange = (field: keyof PerfilData, value: string) => {
    setFormData(prev => ({
      ...prev,
      [field]: value
    }));
  };

  return (
    <div className="flex-1 bg-gray-50">
      {/* Header */}
      <header className="bg-white shadow-sm border-b">
        <div className="px-6 py-4">
          <div className="flex items-center justify-between">
            <div>
              <h1 className="text-2xl font-bold text-gray-900">Mi Perfil</h1>
              <p className="text-gray-600 mt-1">Gestiona tu información personal y revisa tu progreso</p>
            </div>
          </div>
        </div>
      </header>

      {/* Main Content */}
      <main className="p-6 space-y-6">
        {/* Perfil Principal */}
        <div className="bg-white rounded-xl shadow-sm border border-gray-100 p-8">
          <div className="flex flex-col md:flex-row items-start md:items-center justify-between mb-8">
            <div className="flex items-center space-x-6 mb-4 md:mb-0">
              <div className="relative">
                <div className="w-20 h-20 bg-blue-500 rounded-full flex items-center justify-center text-3xl">
                  {perfilData.avatar}
                </div>
                {isEditing && (
                  <button className="absolute -bottom-2 -right-2 w-8 h-8 bg-blue-600 text-white rounded-full flex items-center justify-center hover:bg-blue-700 transition-colors">
                    <Camera className="w-4 h-4" />
                  </button>
                )}
              </div>
              
              <div>
                {isEditing ? (
                  <input
                    type="text"
                    value={formData.nombre}
                    onChange={(e) => handleInputChange('nombre', e.target.value)}
                    className="text-2xl font-bold text-gray-900 bg-transparent border-b-2 border-blue-500 focus:outline-none mb-2"
                  />
                ) : (
                  <h2 className="text-2xl font-bold text-gray-900 mb-2">{perfilData.nombre}</h2>
                )}
                
                <div className="flex items-center space-x-4 text-sm text-gray-600">
                  <div className="flex items-center space-x-1">
                    <Mail className="w-4 h-4" />
                    {isEditing ? (
                      <input
                        type="email"
                        value={formData.email}
                        onChange={(e) => handleInputChange('email', e.target.value)}
                        className="bg-transparent border-b border-gray-300 focus:outline-none focus:border-blue-500"
                      />
                    ) : (
                      <span>{perfilData.email}</span>
                    )}
                  </div>
                  
                  <div className="flex items-center space-x-1">
                    <span className="bg-blue-100 text-blue-800 px-2 py-1 rounded-full text-xs font-medium">
                      {perfilData.rol}
                    </span>
                  </div>
                  
                  <div className="flex items-center space-x-1">
                    <Calendar className="w-4 h-4" />
                    <span>Desde {perfilData.fechaIngreso}</span>
                  </div>
                </div>
              </div>
            </div>

            <div className="flex space-x-2">
              {isEditing ? (
                <>
                  <button
                    onClick={handleCancel}
                    className="px-4 py-2 border border-gray-300 text-gray-700 rounded-lg hover:bg-gray-50 transition-colors flex items-center space-x-2"
                  >
                    <X className="w-4 h-4" />
                    <span>Cancelar</span>
                  </button>
                  <button
                    onClick={handleSave}
                    className="px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors flex items-center space-x-2"
                  >
                    <Save className="w-4 h-4" />
                    <span>Guardar</span>
                  </button>
                </>
              ) : (
                <button
                  onClick={handleEdit}
                  className="px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors flex items-center space-x-2"
                >
                  <Edit className="w-4 h-4" />
                  <span>Editar Perfil</span>
                </button>
              )}
            </div>
          </div>

          {/* Información Adicional */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Biografía
              </label>
              {isEditing ? (
                <textarea
                  value={formData.bio}
                  onChange={(e) => handleInputChange('bio', e.target.value)}
                  rows={3}
                  className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                />
              ) : (
                <p className="text-gray-600">{perfilData.bio}</p>
              )}
            </div>

            <div className="space-y-4">
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Teléfono
                </label>
                {isEditing ? (
                  <input
                    type="tel"
                    value={formData.telefono}
                    onChange={(e) => handleInputChange('telefono', e.target.value)}
                    className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                  />
                ) : (
                  <p className="text-gray-600">{perfilData.telefono}</p>
                )}
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Institución
                </label>
                {isEditing ? (
                  <input
                    type="text"
                    value={formData.institucion}
                    onChange={(e) => handleInputChange('institucion', e.target.value)}
                    className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                  />
                ) : (
                  <p className="text-gray-600">{perfilData.institucion}</p>
                )}
              </div>
            </div>
          </div>
        </div>

        {/* Estadísticas */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {estadisticas.map((stat, index) => {
            const Icon = stat.icono;
            return (
              <div key={index} className="bg-white rounded-xl shadow-sm border border-gray-100 p-6">
                <div className="flex items-center justify-between mb-4">
                  <div className={`w-10 h-10 ${stat.color} rounded-lg flex items-center justify-center`}>
                    <Icon className="w-5 h-5 text-white" />
                  </div>
                </div>
                <h3 className="text-sm font-medium text-gray-600 mb-1">{stat.titulo}</h3>
                <p className="text-2xl font-bold text-gray-900">{stat.valor}</p>
              </div>
            );
          })}
        </div>

        {/* Actividad Reciente */}
        <div className="bg-white rounded-xl shadow-sm border border-gray-100 p-6">
          <h3 className="text-lg font-semibold text-gray-900 mb-4">Actividad Reciente</h3>
          
          <div className="space-y-4">
            <div className="flex items-center space-x-4 p-4 bg-gray-50 rounded-lg">
              <div className="w-10 h-10 bg-blue-500 rounded-lg flex items-center justify-center">
                <BookOpen className="w-5 h-5 text-white" />
              </div>
              <div className="flex-1">
                <p className="font-medium text-gray-900">Quiz creado: "Operaciones Básicas"</p>
                <p className="text-sm text-gray-500">Hace 2 horas</p>
              </div>
            </div>

            <div className="flex items-center space-x-4 p-4 bg-gray-50 rounded-lg">
              <div className="w-10 h-10 bg-green-500 rounded-lg flex items-center justify-center">
                <User className="w-5 h-5 text-white" />
              </div>
              <div className="flex-1">
                <p className="font-medium text-gray-900">Nuevo estudiante agregado</p>
                <p className="text-sm text-gray-500">Hace 1 día</p>
              </div>
            </div>

            <div className="flex items-center space-x-4 p-4 bg-gray-50 rounded-lg">
              <div className="w-10 h-10 bg-purple-500 rounded-lg flex items-center justify-center">
                <Award className="w-5 h-5 text-white" />
              </div>
              <div className="flex-1">
                <p className="font-medium text-gray-900">Logro desbloqueado: "Creador Activo"</p>
                <p className="text-sm text-gray-500">Hace 3 días</p>
              </div>
            </div>
          </div>
        </div>
      </main>
    </div>
  );
};

export default Perfil;
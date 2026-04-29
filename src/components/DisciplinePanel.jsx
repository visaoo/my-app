import React, { useState } from 'react';
import { AlertCircle, Code2, CheckCircle2, ArrowDown, TrendingUp, X, Plus, BookOpen, Users, Zap, Code, Share2, Mail } from 'lucide-react';

export default function DisciplinePanel() {
  const [showModal, setShowModal] = useState(false);
  const [exercises, setExercises] = useState([
    {
      id: 1,
      title: 'Algoritmo de Ordenação Customizado',
      description: 'Crie ligeira com uma estrutura customizada',
      status: 'Revisão Pendente',
      statusColor: 'bg-amber-100 text-amber-800 border border-amber-200'
    },
    {
      id: 2,
      title: 'Menu Interativo com Lagi White',
      description: 'Estrutura condicional e validação de input',
      status: 'Publicado',
      statusColor: 'bg-emerald-100 text-emerald-800 border border-emerald-200'
    }
  ]);

  const [formData, setFormData] = useState({
    title: '',
    description: '',
    status: 'Rascunho'
  });

  const [stats, setStats] = useState({
    activeStudents: 42,
    resolvedExercises: 1284,
    pendingDoubts: 3
  });

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: value
    }));
  };

  const getStatusColor = (status) => {
    if (status === 'Rascunho') return 'bg-slate-100 text-slate-700 border border-slate-200';
    if (status === 'Revisão Pendente') return 'bg-amber-100 text-amber-800 border border-amber-200';
    return 'bg-emerald-100 text-emerald-800 border border-emerald-200';
  };

  const handlePublish = () => {
    if (formData.title.trim() && formData.description.trim()) {
      const newStatus = formData.status || 'Publicado';
      const newExercise = {
        id: exercises.length + 1,
        title: formData.title,
        description: formData.description,
        status: newStatus,
        statusColor: getStatusColor(newStatus)
      };
      setExercises([newExercise, ...exercises]);
      setFormData({ title: '', description: '', status: 'Publicado' });
      setShowModal(false);
    }
  };

  const handleDelete = (id) => {
    setExercises(exercises.filter(ex => ex.id !== id));
  };

  const handleStatusChange = (id, newStatus) => {
    setExercises(exercises.map(ex => {
      if (ex.id === id) {
        return {
          ...ex,
          status: newStatus,
          statusColor: getStatusColor(newStatus)
        };
      }
      return ex;
    }));
  };

  return (
    <div className="min-h-screen bg-slate-50 font-sans text-slate-800">
      {/* Header */}
      <header className="sticky top-0 z-40 bg-white border-b border-slate-200 shadow-sm">
        <div className="w-full px-4 sm:px-6 lg:px-8 xl:px-12">
          <div className="flex items-center justify-between h-16">
            <div className="flex items-center gap-3">
              <div className="p-2.5 rounded-lg bg-indigo-600 text-white">
                <BookOpen className="w-5 h-5" />
              </div>
              <div>
                <h1 className="text-xl font-bold text-slate-900 tracking-tight">Painel de Disciplina</h1>
              </div>
            </div>
            
            <button 
              onClick={() => setShowModal(true)}
              className="flex items-center gap-2 px-4 py-2 rounded-lg bg-indigo-600 text-white font-medium hover:bg-indigo-700 hover:shadow-md transition-all duration-200 text-sm"
            >
              <Plus size={18} />
              Novo Exercício
            </button>
          </div>
        </div>
      </header>

      {/* Main Content */}
      <main className="w-full px-4 sm:px-6 lg:px-8 xl:px-12 py-10">
        
        {/* Page Header */}
        <div className="mb-10">
          <div>
            <p className="text-indigo-600 font-bold tracking-wider uppercase text-xs mb-2">Gestão de Exercícios</p>
            <h2 className="text-3xl sm:text-4xl font-extrabold text-slate-900 tracking-tight">Painel da Disciplina</h2>
            <p className="text-slate-500 mt-3 text-lg max-w-2xl leading-relaxed">
              Tópico: Estruturas de Repetição e Funções. Organize o banco de questões, publique materiais e acompanhe o desempenho geral da turma.
            </p>
          </div>
        </div>

        {/* Statistics Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-10">
          {/* Active Students */}
          <div className="bg-white rounded-2xl p-6 shadow-sm border border-slate-200 flex flex-col justify-between">
            <div className="flex items-center justify-between mb-4">
              <div>
                <p className="text-slate-500 text-sm font-semibold tracking-wide uppercase">Alunos Ativos</p>
                <p className="text-4xl font-bold text-slate-900 mt-1">{stats.activeStudents}</p>
              </div>
              <div className="p-3 rounded-full bg-indigo-50 text-indigo-600">
                <Users className="w-7 h-7" />
              </div>
            </div>
            <div className="flex items-center text-rose-500 text-sm font-medium">
              <ArrowDown className="w-4 h-4 mr-1" />
              <span>12% desde o último mês</span>
            </div>
          </div>

          {/* Exercises Published */}
          <div className="bg-white rounded-2xl p-6 shadow-sm border border-slate-200 flex flex-col justify-between">
            <div className="flex items-center justify-between mb-4">
              <div>
                <p className="text-slate-500 text-sm font-semibold tracking-wide uppercase">Exercícios</p>
                <p className="text-4xl font-bold text-slate-900 mt-1">{exercises.length}</p>
              </div>
              <div className="p-3 rounded-full bg-emerald-50 text-emerald-600">
                <CheckCircle2 className="w-7 h-7" />
              </div>
            </div>
            <div className="flex items-center text-emerald-600 text-sm font-medium">
              <TrendingUp className="w-4 h-4 mr-1" />
              <span>Adequação: 84%</span>
            </div>
          </div>

          {/* Pending Doubts */}
          <div className="bg-white rounded-2xl p-6 shadow-sm border border-slate-200 flex flex-col justify-between">
            <div className="flex items-center justify-between mb-4">
              <div>
                <p className="text-slate-500 text-sm font-semibold tracking-wide uppercase">Dúvidas</p>
                <p className="text-4xl font-bold text-slate-900 mt-1">{stats.pendingDoubts}</p>
              </div>
              <div className="p-3 rounded-full bg-amber-50 text-amber-600">
                <AlertCircle className="w-7 h-7" />
              </div>
            </div>
            <div className="text-slate-600 text-sm font-medium">
              Tópico atual: <span className="font-bold text-slate-800">Funções & Estruturas</span>
            </div>
          </div>
        </div>

        {/* Exercises Section */}
        <div className="bg-white rounded-2xl shadow-sm border border-slate-200 overflow-hidden">
          {/* Section Header */}
          <div className="px-6 py-5 border-b border-slate-200 bg-slate-50/50">
            <h3 className="text-lg font-bold text-slate-900">Banco de Exercícios</h3>
            <p className="text-slate-500 text-sm mt-1">{exercises.length} exercício{exercises.length !== 1 ? 's' : ''} publicado{exercises.length !== 1 ? 's' : ''}</p>
          </div>

          {/* Exercises List */}
          {exercises.length === 0 ? (
            <div className="p-16 text-center">
              <div className="inline-block p-4 rounded-full bg-slate-50 mb-4 border border-slate-100">
                <Code2 className="w-10 h-10 text-slate-400" />
              </div>
              <p className="text-slate-700 text-lg font-semibold mb-2">Nenhum exercício criado</p>
              <p className="text-slate-500 text-sm mb-6">Comece adicionando seu primeiro exercício para a turma</p>
              <button 
                onClick={() => setShowModal(true)}
                className="inline-flex items-center gap-2 px-5 py-2.5 rounded-lg bg-white border border-slate-300 text-slate-700 font-medium hover:bg-slate-50 transition-colors shadow-sm"
              >
                <Plus size={18} />
                Criar Primeiro Exercício
              </button>
            </div>
          ) : (
            <div className="divide-y divide-slate-100">
              {exercises.map((exercise, index) => (
                <div key={exercise.id} className="p-6 hover:bg-slate-50 transition-colors group">
                  <div className="flex flex-col sm:flex-row sm:items-center gap-4">
                    
                    {/* Number & Main Info aligned left */}
                    <div className="flex items-start gap-4 flex-1 min-w-0">
                      <div className="w-10 h-10 rounded-lg bg-indigo-50 border border-indigo-100 flex items-center justify-center text-indigo-700 font-bold shrink-0 mt-0.5">
                        {index + 1}
                      </div>
                      <div className="flex-1 min-w-0">
                        <div className="flex items-center gap-3 mb-1">
                          <h4 className="text-base font-bold text-slate-900 truncate">{exercise.title}</h4>
                          <span className={`px-2.5 py-0.5 rounded-full text-xs font-semibold shrink-0 ${exercise.statusColor}`}>
                            {exercise.status}
                          </span>
                        </div>
                        <p className="text-slate-500 text-sm truncate">{exercise.description}</p>
                      </div>
                    </div>
                    
                    {/* Action Buttons aligned right on desktop */}
                    <div className="flex items-center gap-2 pl-14 sm:pl-0 shrink-0">
                      <div className="flex bg-white rounded-lg shadow-sm border border-slate-200 overflow-hidden divide-x divide-slate-200">
                        {exercise.status !== 'Publicado' && (
                          <button 
                            onClick={() => handleStatusChange(exercise.id, 'Publicado')}
                            className="px-4 py-2 text-sm font-medium text-slate-700 hover:text-emerald-700 hover:bg-emerald-50 transition-colors"
                          >
                            Publicar
                          </button>
                        )}
                        {exercise.status !== 'Revisão Pendente' && (
                          <button 
                            onClick={() => handleStatusChange(exercise.id, 'Revisão Pendente')}
                            className="px-4 py-2 text-sm font-medium text-slate-700 hover:text-amber-700 hover:bg-amber-50 transition-colors"
                          >
                            Revisar
                          </button>
                        )}
                        <button 
                          onClick={() => handleDelete(exercise.id)}
                          className="px-4 py-2 text-sm font-medium text-slate-700 hover:text-rose-700 hover:bg-rose-50 transition-colors"
                        >
                          Remover
                        </button>
                      </div>
                    </div>

                  </div>
                </div>
              ))}
            </div>
          )}
        </div>
      </main>

      {/* Modal */}
      {showModal && (
        <div className="fixed inset-0 bg-slate-900/40 backdrop-blur-sm flex items-center justify-center p-4 z-50">
          <div className="bg-white rounded-2xl shadow-xl max-w-md w-full overflow-hidden">
            <div className="px-6 py-5 border-b border-slate-200 flex items-center justify-between bg-slate-50/50">
              <div>
                <h3 className="text-lg font-bold text-slate-900">Novo Exercício</h3>
                <p className="text-slate-500 text-sm font-medium mt-0.5">Adicione um exercício à disciplina</p>
              </div>
              <button 
                onClick={() => setShowModal(false)}
                className="text-slate-400 hover:text-slate-600 hover:bg-slate-100 p-2 rounded-lg transition-colors"
              >
                <X size={20} />
              </button>
            </div>

            <div className="p-6 space-y-5">
              <div>
                <label className="block text-sm font-semibold text-slate-700 mb-1.5">
                  Título
                </label>
                <input
                  type="text"
                  name="title"
                  value={formData.title}
                  onChange={handleInputChange}
                  placeholder="Ex: Estruturas de Repetição"
                  className="w-full px-3.5 py-2.5 border border-slate-300 rounded-lg bg-white text-slate-900 placeholder-slate-400 focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500 transition-all text-sm shadow-sm"
                />
              </div>

              <div>
                <label className="block text-sm font-semibold text-slate-700 mb-1.5">
                  Descrição
                </label>
                <textarea
                  name="description"
                  value={formData.description}
                  onChange={handleInputChange}
                  placeholder="Instruções para os alunos..."
                  rows="3"
                  className="w-full px-3.5 py-2.5 border border-slate-300 rounded-lg bg-white text-slate-900 placeholder-slate-400 focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500 transition-all text-sm shadow-sm resize-none"
                />
              </div>

              <div>
                <label className="block text-sm font-semibold text-slate-700 mb-1.5">
                  Status
                </label>
                <select
                  name="status"
                  value={formData.status}
                  onChange={handleInputChange}
                  className="w-full px-3.5 py-2.5 border border-slate-300 rounded-lg bg-white text-slate-900 focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500 transition-all text-sm shadow-sm"
                >
                  <option value="Rascunho">Rascunho</option>
                  <option value="Revisão Pendente">Revisão Pendente</option>
                  <option value="Publicado">Publicado</option>
                </select>
              </div>
            </div>

            <div className="flex gap-3 p-6 border-t border-slate-200 bg-slate-50">
              <button 
                onClick={() => setShowModal(false)}
                className="flex-1 px-4 py-2.5 border border-slate-300 bg-white rounded-lg text-slate-700 font-medium hover:bg-slate-50 transition-colors shadow-sm text-sm"
              >
                Cancelar
              </button>
              <button 
                onClick={handlePublish}
                className="flex-1 px-4 py-2.5 rounded-lg bg-indigo-600 text-white font-medium hover:bg-indigo-700 hover:shadow-md transition-all text-sm"
              >
                Salvar Exercício
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Footer */}
      <footer className="border-t border-slate-200 bg-white mt-10">
        <div className="w-full px-4 sm:px-6 lg:px-8 xl:px-12 py-8">
          <div className="flex flex-col sm:flex-row justify-between items-center gap-4">
            <div className="text-center sm:text-left">
              <p className="text-slate-900 font-semibold text-sm">Plataforma Educacional</p>
              <p className="text-slate-500 text-xs mt-1">© 2026 Todos os direitos reservados</p>
            </div>
            <div className="flex gap-6 text-sm font-medium text-slate-500">
              <a href="#" className="hover:text-indigo-600 transition-colors">Ajuda</a>
              <a href="#" className="hover:text-indigo-600 transition-colors">Termos</a>
              <a href="#" className="hover:text-indigo-600 transition-colors">Privacidade</a>
            </div>
          </div>
        </div>
      </footer>
    </div>
  );
}

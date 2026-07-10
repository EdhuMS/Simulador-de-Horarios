import { useState } from 'react'
import { useSchedule } from '../store'
import type { SavedSchedule } from '../types'
import { IconClose, IconTrash, IconFolder } from './Icons'

interface Props {
  mode: 'save' | 'load'
  onClose: () => void
}

export default function ScheduleModal({ mode, onClose }: Props) {
  const { state, dispatch } = useSchedule()
  const [name, setName] = useState('')

  function handleSave() {
    if (!name.trim()) return
    if (state.selectedCourseIds.length === 0) {
      dispatch({ type: 'SET_ERROR', payload: 'No hay cursos en el horario para guardar' })
      return
    }
    const schedule: SavedSchedule = {
      id: crypto.randomUUID(),
      name: name.trim(),
      courseIds: [...state.selectedCourseIds],
      createdAt: new Date().toISOString(),
    }
    dispatch({ type: 'SAVE_SCHEDULE', payload: schedule })
    onClose()
  }

  function handleLoad(courseIds: string[]) {
    const validIds = courseIds.filter(id => state.courses.some(c => c.id === id))
    dispatch({ type: 'LOAD_SCHEDULE', payload: validIds })
    onClose()
  }

  function handleDelete(id: string) {
    dispatch({ type: 'DELETE_SCHEDULE', payload: id })
  }

  return (
    <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50 backdrop-blur-sm" onClick={onClose}>
      <div className="bg-white rounded-xl shadow-xl p-6 w-full max-w-md mx-4" onClick={e => e.stopPropagation()}>
        <div className="flex items-center justify-between mb-5">
          <h3 className="font-semibold text-slate-800 text-lg">
            {mode === 'save' ? 'Guardar horario' : 'Cargar horario'}
          </h3>
          <button onClick={onClose} className="p-1 text-slate-400 hover:text-slate-600 rounded-lg hover:bg-slate-100 transition-colors">
            <IconClose className="w-5 h-5" />
          </button>
        </div>

        {mode === 'save' ? (
          <div className="space-y-4">
            <input
              type="text"
              value={name}
              onChange={e => setName(e.target.value)}
              placeholder="Nombre del horario"
              className="w-full border border-slate-200 rounded-lg px-3 py-2.5 text-sm focus:outline-none focus:ring-2 focus:ring-indigo-500/20 focus:border-indigo-500 transition-all"
              autoFocus
            />
            <div className="flex gap-2">
              <button
                onClick={onClose}
                className="flex-1 px-4 py-2.5 text-sm font-medium text-slate-600 bg-slate-100 hover:bg-slate-200 rounded-lg transition-colors"
              >
                Cancelar
              </button>
              <button
                onClick={handleSave}
                className="flex-1 px-4 py-2.5 text-sm font-medium text-white bg-indigo-600 hover:bg-indigo-700 rounded-lg transition-colors shadow-xs"
              >
                Guardar
              </button>
            </div>
          </div>
        ) : (
          <div className="space-y-2 max-h-80 overflow-y-auto">
            {state.savedSchedules.length === 0 ? (
              <p className="text-sm text-slate-400 italic text-center py-8">No hay horarios guardados</p>
            ) : (
              state.savedSchedules.map(s => (
                <div key={s.id} className="flex items-center gap-3 p-3 rounded-lg border border-slate-200 hover:bg-slate-50 transition-colors group">
                  <IconFolder className="w-5 h-5 text-slate-400 shrink-0" />
                  <div className="flex-1 min-w-0">
                    <div className="text-sm font-medium text-slate-700 truncate">{s.name}</div>
                    <div className="text-xs text-slate-400">
                      {s.courseIds.length} curso{s.courseIds.length !== 1 ? 's' : ''} · {new Date(s.createdAt).toLocaleDateString()}
                    </div>
                  </div>
                  <button
                    onClick={() => handleLoad(s.courseIds)}
                    className="text-xs font-medium bg-indigo-600 text-white rounded-lg px-3 py-1.5 hover:bg-indigo-700 transition-colors opacity-0 group-hover:opacity-100"
                  >
                    Cargar
                  </button>
                  <button
                    onClick={() => handleDelete(s.id)}
                    className="p-1.5 text-slate-400 hover:text-red-500 hover:bg-red-50 rounded-lg transition-colors"
                    title="Eliminar"
                  >
                    <IconTrash className="w-4 h-4" />
                  </button>
                </div>
              ))
            )}
            <button
              onClick={onClose}
              className="w-full text-sm font-medium text-slate-500 border border-slate-200 rounded-lg py-2 hover:text-slate-700 hover:bg-slate-50 transition-colors mt-2"
            >
              Cancelar
            </button>
          </div>
        )}
      </div>
    </div>
  )
}

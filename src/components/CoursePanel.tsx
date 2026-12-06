import { useState } from 'react'
import { useSchedule } from '../store'
import CourseForm from './CourseForm'
import CourseGroupList from './CourseGroupList'
import { IconPlus, IconClose } from './Icons'

type Shift = 'all' | 'morning' | 'afternoon' | 'night'

const SHIFTS: { value: Shift; label: string }[] = [
  { value: 'all', label: 'Todos' },
  { value: 'morning', label: 'Mañana' },
  { value: 'afternoon', label: 'Tarde' },
  { value: 'night', label: 'Noche' },
]

interface Props {
  onClose?: () => void
}

export default function CoursePanel({ onClose }: Props) {
  const { state, dispatch } = useSchedule()
  const [shift, setShift] = useState<Shift>('all')
  const showForm = state.editingCourseId != null
  const editingCourse = state.editingCourseId
    ? state.courses.find(c => c.id === state.editingCourseId) ?? null
    : null

  function handleCloseForm() {
    dispatch({ type: 'SET_EDITING_COURSE', payload: null })
  }

  function handleNewCourse() {
    dispatch({ type: 'SET_EDITING_COURSE', payload: '' })
  }

  return (
    <aside className="course-library w-full shrink-0 flex flex-col h-full overflow-hidden">
      <div className="p-4 border-b border-indigo-100 bg-white flex items-center gap-2">
        <h2 className="text-base font-bold tracking-tight text-indigo-950">Cursos</h2>
        {onClose && (
          <button
            onClick={onClose} aria-label="Cerrar cursos"
            className="p-1 text-slate-400 hover:text-slate-600 hover:bg-slate-100 rounded-lg transition-colors md:hidden"
          >
            <IconClose className="w-4 h-4" />
          </button>
        )}
        {!showForm && (
          <button
            onClick={handleNewCourse}
            className="ml-auto inline-flex items-center gap-1 text-xs font-medium bg-indigo-600 text-white rounded-lg px-2.5 py-1.5 hover:bg-indigo-700 transition-colors shadow-xs"
          >
            <IconPlus className="w-3 h-3" />
            Nuevo
          </button>
        )}
      </div>

      {!showForm && (
        <div className="px-2.5 pt-2.5 pb-0 flex gap-1 overflow-x-auto scrollbar-none">
          {SHIFTS.map(s => (
            <button
              key={s.value}
              onClick={() => setShift(s.value)} aria-pressed={shift === s.value}
              className={`shrink-0 text-xs px-2.5 py-1 rounded-full font-medium transition-colors ${
                shift === s.value
                  ? 'bg-indigo-600 text-white shadow-xs'
                  : 'bg-white text-slate-500 border border-slate-200 hover:bg-slate-100'
              }`}
            >
              {s.label}
            </button>
          ))}
        </div>
      )}

      <div className="flex-1 overflow-y-auto overscroll-contain p-2.5 space-y-2.5">
        {showForm ? (
          <CourseForm editingCourse={editingCourse} onClose={handleCloseForm} />
        ) : (
          <CourseGroupList shiftFilter={shift} />
        )}
      </div>
    </aside>
  )
}

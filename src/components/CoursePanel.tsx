import { useSchedule } from '../store'
import CourseForm from './CourseForm'
import CourseGroupList from './CourseGroupList'
import { IconPlus, IconClose } from './Icons'

interface Props {
  onClose?: () => void
}

export default function CoursePanel({ onClose }: Props) {
  const { state, dispatch } = useSchedule()
  const showForm = state.editingCourseId !== null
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
    <aside className="w-full shrink-0 border-r border-slate-200 bg-slate-50 flex flex-col h-full overflow-hidden">
      <div className="p-2.5 border-b border-slate-200 bg-white flex items-center gap-2">
        <h2 className="text-xs font-semibold text-slate-500 uppercase tracking-wider">Cursos</h2>
        {onClose && (
          <button
            onClick={onClose}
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

      <div className="flex-1 overflow-y-auto overscroll-contain p-2.5 space-y-2.5">
        {showForm ? (
          <CourseForm editingCourse={editingCourse} onClose={handleCloseForm} />
        ) : (
          <CourseGroupList />
        )}
      </div>
    </aside>
  )
}

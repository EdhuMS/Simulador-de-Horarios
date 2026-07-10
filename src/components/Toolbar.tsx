import { useSchedule } from '../store'
import { IconSave, IconFolder, IconTrash, IconMenu } from './Icons'

interface Props {
  onSave: () => void
  onLoad: () => void
  onToggleSidebar: () => void
  sidebarOpen: boolean
}

export default function Toolbar({ onSave, onLoad, onToggleSidebar }: Props) {
  const { state, dispatch } = useSchedule()

  return (
    <div className="flex items-center gap-1 px-2 md:px-3 py-2 border-b border-slate-200 bg-white shadow-xs shrink-0">
      <button
        onClick={onToggleSidebar}
        className="p-1.5 text-slate-500 hover:text-slate-700 hover:bg-slate-100 rounded-lg transition-colors"
        title="Mostrar panel"
      >
        <IconMenu className="w-5 h-5" />
      </button>

      <div className="w-px h-5 md:h-6 bg-slate-200 mx-1 md:mx-2" />

      <h1 className="text-sm md:text-base font-bold text-slate-800 mr-1 md:mr-3 tracking-tight truncate">Simulador de Horarios</h1>

      <div className="w-px h-5 md:h-6 bg-slate-200 mx-0.5 md:mx-1" />

      <button
        onClick={onSave}
        disabled={state.selectedCourseIds.length === 0}
        className="inline-flex items-center gap-1 md:gap-1.5 text-xs font-medium bg-emerald-600 text-white rounded-lg px-2 md:px-3 py-1.5 hover:bg-emerald-700 transition-colors disabled:opacity-40 disabled:cursor-not-allowed shadow-xs"
      >
        <IconSave className="w-3.5 h-3.5" />
        <span className="hidden md:inline">Guardar</span>
      </button>
      <button
        onClick={onLoad}
        className="inline-flex items-center gap-1 md:gap-1.5 text-xs font-medium bg-indigo-600 text-white rounded-lg px-2 md:px-3 py-1.5 hover:bg-indigo-700 transition-colors shadow-xs"
      >
        <IconFolder className="w-3.5 h-3.5" />
        <span className="hidden md:inline">Cargar</span>
      </button>
      <button
        onClick={() => dispatch({ type: 'CLEAR_SCHEDULE' })}
        disabled={state.selectedCourseIds.length === 0}
        className="inline-flex items-center gap-1 md:gap-1.5 text-xs font-medium bg-red-500 text-white rounded-lg px-2 md:px-3 py-1.5 hover:bg-red-600 transition-colors disabled:opacity-40 disabled:cursor-not-allowed shadow-xs"
      >
        <IconTrash className="w-3.5 h-3.5" />
        <span className="hidden md:inline">Limpiar</span>
      </button>

      <div className="flex-1" />

      <span className="hidden md:inline text-xs text-slate-400 font-medium tabular-nums">
        {state.selectedCourseIds.length} curso{state.selectedCourseIds.length !== 1 ? 's' : ''}
      </span>
    </div>
  )
}

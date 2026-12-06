import { useSchedule } from '../store'
import { IconSave, IconFolder, IconTrash, IconMenu } from './Icons'

interface Props {
  onSave: () => void
  onLoad: () => void
  onToggleSidebar: () => void
  sidebarOpen: boolean
}

export default function Toolbar({ onSave, onLoad, onToggleSidebar, sidebarOpen }: Props) {
  const { state, dispatch } = useSchedule()

  return (
    <div className="schedule-toolbar flex shrink-0 items-center gap-2 px-2 py-3 md:gap-3 md:px-6">
      <button
        onClick={onToggleSidebar}
        className="p-1.5 text-white hover:bg-white/15 rounded-lg transition-colors"
        aria-label={sidebarOpen ? "Ocultar cursos" : "Mostrar cursos"} aria-expanded={sidebarOpen}
      >
        <IconMenu className="w-5 h-5" />
      </button>


      <h1 className="min-w-0 flex-1 text-sm font-bold tracking-tight text-white md:text-xl">Simulador de Horarios</h1>


      <button
        onClick={onSave} aria-label="Guardar horario"
        disabled={state.selectedCourseIds.length === 0}
        className="inline-flex items-center gap-1 md:gap-1.5 text-xs font-medium bg-violet-200 text-indigo-950 rounded-lg px-2 md:px-3 min-h-10 py-1.5 hover:bg-violet-100 transition-colors disabled:opacity-40 disabled:cursor-not-allowed shadow-xs"
      >
        <IconSave className="w-3.5 h-3.5" />
        <span className="hidden md:inline">Guardar</span>
      </button>
      <button
        onClick={onLoad} aria-label="Cargar horario"
        className="inline-flex items-center gap-1 md:gap-1.5 text-xs font-medium bg-white/10 text-white rounded-lg px-2 md:px-3 min-h-10 py-1.5 hover:bg-white/20 transition-colors shadow-xs"
      >
        <IconFolder className="w-3.5 h-3.5" />
        <span className="hidden md:inline">Cargar</span>
      </button>
      <button
        onClick={() => dispatch({ type: 'CLEAR_SCHEDULE' })}
        aria-label="Limpiar horario"
        disabled={state.selectedCourseIds.length === 0}
        className="inline-flex items-center gap-1 md:gap-1.5 text-xs font-medium bg-white/10 text-rose-100 rounded-lg px-2 md:px-3 min-h-10 py-1.5 hover:bg-white/20 transition-colors disabled:opacity-40 disabled:cursor-not-allowed shadow-xs"
      >
        <IconTrash className="w-3.5 h-3.5" />
        <span className="hidden md:inline">Limpiar</span>
      </button>

    </div>
  )
}

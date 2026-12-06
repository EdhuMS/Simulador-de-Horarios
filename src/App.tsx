import { useState } from 'react'
import { ScheduleProvider, useSchedule } from './store'
import CoursePanel from './components/CoursePanel'
import ResizableSidebar from './components/ResizableSidebar'
import ScheduleBoard from './components/ScheduleBoard'
import Toolbar from './components/Toolbar'
import ScheduleModal from './components/ScheduleModal'
import { IconAlert, IconClose } from './components/Icons'

function AppContent() {
  const { state, dispatch } = useSchedule()
  const [modal, setModal] = useState<'save' | 'load' | null>(null)
  const [sidebarOpen, setSidebarOpen] = useState(() => window.matchMedia('(min-width: 768px)').matches)

  return (
    <div className="schedule-app flex h-dvh flex-col">
      <Toolbar
        onSave={() => setModal('save')}
        onLoad={() => setModal('load')}
        onToggleSidebar={() => setSidebarOpen(prev => !prev)}
        sidebarOpen={sidebarOpen}
      />

      {state.error && (
        <div className="bg-amber-50 border-b border-amber-200 text-amber-700 px-3 md:px-4 py-2 md:py-2.5 text-sm flex items-center gap-2 shrink-0">
          <IconAlert className="w-4 h-4 shrink-0 text-amber-500" />
          <span className="flex-1 text-xs md:text-sm">{state.error}</span>
          <button
            onClick={() => dispatch({ type: 'SET_ERROR', payload: null })}
            className="p-0.5 text-amber-400 hover:text-amber-600 rounded transition-colors"
          >
            <IconClose className="w-4 h-4" />
          </button>
        </div>
      )}

      <div className="schedule-workspace flex min-h-0 flex-1 overflow-hidden">
        {/* Mobile drawer */}
        {sidebarOpen && (
          <div className="md:hidden fixed inset-0 z-40">
            <div className="fixed inset-0 bg-black/50" onClick={() => setSidebarOpen(false)} />
            <aside className="fixed inset-y-0 left-0 w-[min(88vw,22rem)] bg-white z-50 shadow-xl">
              <CoursePanel onClose={() => setSidebarOpen(false)} />
            </aside>
          </div>
        )}

        {/* Desktop sidebar (resizable) */}
        {sidebarOpen && <ResizableSidebar />}

        <ScheduleBoard />
      </div>

      {modal === 'save' && <ScheduleModal mode="save" onClose={() => setModal(null)} />}
      {modal === 'load' && <ScheduleModal mode="load" onClose={() => setModal(null)} />}
    </div>
  )
}

export default function App() {
  return (
    <ScheduleProvider>
      <AppContent />
    </ScheduleProvider>
  )
}

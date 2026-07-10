import { createContext, useContext, useReducer, useEffect, type ReactNode } from 'react'
import type { Course, SavedSchedule } from './types'
import { SEED_COURSES } from './data/seed'

interface ScheduleState {
  courses: Course[]
  selectedCourseIds: string[]
  savedSchedules: SavedSchedule[]
  editingCourseId: string | null
  error: string | null
}

type ScheduleAction =
  | { type: 'ADD_COURSE'; payload: Course }
  | { type: 'UPDATE_COURSE'; payload: Course }
  | { type: 'DELETE_COURSE'; payload: string }
  | { type: 'ADD_TO_SCHEDULE'; payload: string }
  | { type: 'REMOVE_FROM_SCHEDULE'; payload: string }
  | { type: 'CLEAR_SCHEDULE' }
  | { type: 'SAVE_SCHEDULE'; payload: SavedSchedule }
  | { type: 'DELETE_SCHEDULE'; payload: string }
  | { type: 'LOAD_SCHEDULE'; payload: string[] }
  | { type: 'SET_EDITING_COURSE'; payload: string | null }
  | { type: 'SET_ERROR'; payload: string | null }
  | { type: 'INIT'; payload: ScheduleState }

function reducer(state: ScheduleState, action: ScheduleAction): ScheduleState {
  switch (action.type) {
    case 'INIT':
      return action.payload
    case 'ADD_COURSE':
      return { ...state, courses: [...state.courses, action.payload] }
    case 'UPDATE_COURSE':
      return {
        ...state,
        courses: state.courses.map(c => c.id === action.payload.id ? action.payload : c),
        selectedCourseIds: state.selectedCourseIds.filter(id => id !== action.payload.id),
      }
    case 'DELETE_COURSE':
      return {
        ...state,
        courses: state.courses.filter(c => c.id !== action.payload),
        selectedCourseIds: state.selectedCourseIds.filter(id => id !== action.payload),
      }
    case 'ADD_TO_SCHEDULE': {
      if (state.selectedCourseIds.includes(action.payload)) return state
      const course = state.courses.find(c => c.id === action.payload)
      if (!course) return state
      const sameCodeSelected = state.selectedCourseIds.some(id => {
        const c = state.courses.find(c2 => c2.id === id)
        return c && c.code === course.code
      })
      if (sameCodeSelected) {
        return { ...state, error: `Ya tienes una sección de "${course.code}" en el horario. Solo una sección por curso.` }
      }
      return { ...state, selectedCourseIds: [...state.selectedCourseIds, action.payload] }
    }
    case 'REMOVE_FROM_SCHEDULE':
      return { ...state, selectedCourseIds: state.selectedCourseIds.filter(id => id !== action.payload) }
    case 'CLEAR_SCHEDULE':
      return { ...state, selectedCourseIds: [] }
    case 'SAVE_SCHEDULE':
      return { ...state, savedSchedules: [...state.savedSchedules, action.payload] }
    case 'DELETE_SCHEDULE':
      return { ...state, savedSchedules: state.savedSchedules.filter(s => s.id !== action.payload) }
    case 'LOAD_SCHEDULE':
      return { ...state, selectedCourseIds: action.payload }
    case 'SET_EDITING_COURSE':
      return { ...state, editingCourseId: action.payload }
    case 'SET_ERROR':
      return { ...state, error: action.payload }
    default:
      return state
  }
}

const STORAGE_KEY = 'creador-horarios-state'

function loadState(): ScheduleState {
  try {
    const raw = localStorage.getItem(STORAGE_KEY)
    if (raw) {
      const parsed = JSON.parse(raw) as ScheduleState
      if (parsed.courses && parsed.courses.length > 0) return { ...parsed, editingCourseId: null, error: null }
    }
  } catch { /* ignore */ }
  return { courses: SEED_COURSES, selectedCourseIds: [], savedSchedules: [], editingCourseId: null, error: null }
}

function persistState(state: ScheduleState): void {
  try {
    const { error: _err, editingCourseId: _editId, ...toSave } = state
    localStorage.setItem(STORAGE_KEY, JSON.stringify(toSave))
  } catch { /* ignore */ }
}

interface ScheduleContextValue {
  state: ScheduleState
  dispatch: React.Dispatch<ScheduleAction>
}

const ScheduleContext = createContext<ScheduleContextValue | null>(null)

export function ScheduleProvider({ children }: { children: ReactNode }) {
  const [state, dispatch] = useReducer(reducer, null, loadState)

  useEffect(() => {
    persistState(state)
  }, [state])

  return (
    <ScheduleContext.Provider value={{ state, dispatch }}>
      {children}
    </ScheduleContext.Provider>
  )
}

export function useSchedule() {
  const ctx = useContext(ScheduleContext)
  if (!ctx) throw new Error('useSchedule must be used within ScheduleProvider')
  return ctx
}

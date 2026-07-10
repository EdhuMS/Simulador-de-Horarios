export type Day = 'LUNES' | 'MARTES' | 'MIÉRCOLES' | 'JUEVES' | 'VIERNES' | 'SÁBADO'

export const DAYS: Day[] = ['LUNES', 'MARTES', 'MIÉRCOLES', 'JUEVES', 'VIERNES', 'SÁBADO']

export interface Session {
  day: Day
  startTime: string
  endTime: string
}

export interface Course {
  id: string
  name: string
  code: string
  section: string
  professor: string
  color: string
  sessions: Session[]
}

export interface SavedSchedule {
  id: string
  name: string
  courseIds: string[]
  createdAt: string
}

export const COURSE_COLORS = [
  '#3B82F6', '#EF4444', '#10B981', '#F59E0B', '#8B5CF6',
  '#EC4899', '#06B6D4', '#F97316', '#14B8A6', '#6366F1',
  '#0EA5E9', '#84CC16', '#FB923C', '#DD4B3E', '#D946EF',
]

import { useState } from 'react'
import type { Course, Day } from '../types'
import { useSchedule } from '../store'
import { hasConflict } from '../utils/conflicts'
import { IconChevron, IconEdit, IconTrash } from './Icons'

const DAY_ABB: Record<Day, string> = {
  LUNES: 'Lun', MARTES: 'Mar', MIÉRCOLES: 'Mié',
  JUEVES: 'Jue', VIERNES: 'Vie', SÁBADO: 'Sáb',
}

export default function CourseGroupList({ shiftFilter }: { shiftFilter: 'all' | 'morning' | 'afternoon' | 'night' }) {
  const { state, dispatch } = useSchedule()
  const [expanded, setExpanded] = useState<Set<string>>(new Set())

  const filteredCourses = shiftFilter === 'all'
    ? state.courses
    : state.courses.filter(c =>
        c.sessions.some(s => {
          const [h, m] = s.startTime.split(':').map(Number)
          const minutes = h * 60 + m
          switch (shiftFilter) {
            case 'morning': return minutes >= 480 && minutes <= 720
            case 'afternoon': return minutes > 720 && minutes <= 1080
            case 'night': return minutes > 1080
          }
        })
      )

  const groups = filteredCourses.reduce<Record<string, { name: string; courses: Course[] }>>((acc, c) => {
    if (!acc[c.code]) acc[c.code] = { name: c.name, courses: [] }
    acc[c.code].courses.push(c)
    return acc
  }, {})

  const selectedIds = new Set(state.selectedCourseIds)

  const selectedCourses = state.selectedCourseIds
    .map(id => state.courses.find(c => c.id === id))
    .filter((c): c is Course => c !== undefined)

  function selectedInGroup(code: string): string | null {
    return state.courses.find(c => c.code === code && selectedIds.has(c.id))?.id ?? null
  }

  function isConflicting(course: Course): boolean {
    if (selectedIds.has(course.id)) return false
    const otherSelected = selectedCourses.filter(c => c.code !== course.code)
    if (otherSelected.length === 0) return false
    const { conflict } = hasConflict(course, otherSelected)
    return conflict
  }

  function toggleSection(course: Course) {
    if (selectedIds.has(course.id)) {
      dispatch({ type: 'REMOVE_FROM_SCHEDULE', payload: course.id })
      return
    }
    if (selectedInGroup(course.code) || isConflicting(course)) return
    dispatch({ type: 'ADD_TO_SCHEDULE', payload: course.id })
  }

  function toggleGroup(code: string) {
    setExpanded(prev => {
      const next = new Set(prev)
      if (next.has(code)) next.delete(code)
      else next.add(code)
      return next
    })
  }

  function sessionLabel(s: { day: Day; startTime: string; endTime: string }): string {
    return `${DAY_ABB[s.day]} ${s.startTime}-${s.endTime}`
  }

  const sortedCodes = Object.keys(groups).sort()

  return (
    <div className="space-y-1.5">
      {sortedCodes.map(code => {
        const group = groups[code]
        const isExpanded = expanded.has(code)
        const selectedId = selectedInGroup(code)
        const sectionCount = group.courses.length

        return (
          <div key={code} className="bg-white rounded-lg border border-slate-200 shadow-sm overflow-hidden">
            <button
              onClick={() => toggleGroup(code)}
              className={`w-full flex items-center gap-2 px-3 py-2.5 text-left transition-colors ${
                selectedId
                  ? 'bg-emerald-50 border-l-3 border-emerald-500'
                  : 'hover:bg-slate-50'
              }`}
            >
              <IconChevron className={`w-3.5 h-3.5 text-slate-400 transition-transform ${isExpanded ? 'rotate-90' : ''}`} />
              <div className="flex-1 min-w-0">
                <div className={`text-sm font-semibold truncate ${selectedId ? 'text-emerald-700' : 'text-slate-800'}`}>{group.name}</div>
                <div className="text-[11px] text-slate-400">{code} · {sectionCount} seccion{sectionCount !== 1 ? 'es' : ''}</div>
              </div>
            </button>

            {isExpanded && (
              <div className="border-t border-slate-100 divide-y divide-slate-50">
                {group.courses.map(course => {
                  const isSelected = selectedIds.has(course.id)
                  const conflicts = isConflicting(course)
                  const sameGroupSelected = selectedId !== null
                  const isDisabled = !isSelected && (sameGroupSelected || conflicts)
                  const firstColor = group.courses[0]?.color ?? '#6366f1'
                  const disabledTitle = sameGroupSelected
                    ? 'Ya tienes otra sección de este curso seleccionada'
                    : conflicts
                      ? 'Este horario choca con otro curso en el tablero'
                      : undefined

                  return (
                    <div
                      key={course.id}
                      onClick={() => !isDisabled && toggleSection(course)}
                      className={`group relative flex items-start gap-2.5 px-3 py-2.5 transition-colors ${
                        isSelected
                          ? 'bg-indigo-50/70 cursor-pointer'
                          : isDisabled
                            ? 'opacity-40 cursor-not-allowed'
                            : 'cursor-pointer hover:bg-slate-50'
                      }`}
                      title={disabledTitle}
                    >
                      <div
                        className={`w-3 h-3 rounded-full mt-0.5 shrink-0 ${isSelected ? 'ring-2 ring-indigo-300 ring-offset-1' : ''}`}
                        style={{ backgroundColor: firstColor }}
                      />
                      <div className="flex-1 min-w-0">
                        <div className="flex items-center gap-1.5">
                          <span className={`text-xs font-semibold ${isSelected ? 'text-indigo-700' : 'text-slate-700'}`}>
                            Sec {course.section}
                          </span>
                          {isSelected && (
                            <span className="text-[10px] bg-indigo-100 text-indigo-600 px-1.5 py-0.5 rounded-full font-medium whitespace-nowrap">
                              En tablero
                            </span>
                          )}
                          {!isDisabled && (
                            <div className="ml-auto flex gap-1 opacity-0 touch:opacity-100 group-hover:opacity-100 transition-opacity">
                              <span
                                onClick={e => { e.stopPropagation(); dispatch({ type: 'SET_EDITING_COURSE', payload: course.id }) }}
                                className="p-1.5 text-slate-400 hover:text-indigo-600 hover:bg-indigo-50 rounded transition-colors cursor-pointer"
                                title="Editar"
                              >
                                <IconEdit className="w-4 h-4" />
                              </span>
                              <span
                                onClick={e => { e.stopPropagation(); dispatch({ type: 'DELETE_COURSE', payload: course.id }) }}
                                className="p-1.5 text-slate-400 hover:text-red-600 hover:bg-red-50 rounded transition-colors cursor-pointer"
                                title="Eliminar"
                              >
                                <IconTrash className="w-4 h-4" />
                              </span>
                            </div>
                          )}
                        </div>
                        <div className="text-[11px] text-slate-500 mt-0.5">
                          {course.sessions.map((s, i) => (
                            <span key={i}>{i > 0 && ' · '}{sessionLabel(s)}</span>
                          ))}
                        </div>
                        {course.professor && (
                          <div className="text-[11px] text-slate-400 truncate mt-0.5">{course.professor}</div>
                        )}
                      </div>
                    </div>
                  )
                })}
              </div>
            )}
          </div>
        )
      })}
      {sortedCodes.length === 0 && (
        <p className="text-xs text-slate-400 italic text-center py-8">No hay cursos. Crea uno nuevo.</p>
      )}
    </div>
  )
}

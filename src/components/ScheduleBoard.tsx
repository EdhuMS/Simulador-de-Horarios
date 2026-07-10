import { useState } from 'react'
import type { Course } from '../types'
import { DAYS } from '../types'
import { useSchedule } from '../store'
import ConfirmModal from './ConfirmModal'

const PX_PER_HOUR = 84
const START_HOUR = 8
const END_HOUR = 22
const TOTAL_HOURS = END_HOUR - START_HOUR
const COL_WIDTH = 150

function timeToY(time: string): number {
  const [h, m] = time.split(':').map(Number)
  return ((h - START_HOUR) + m / 60) * PX_PER_HOUR
}

function durationInPx(start: string, end: string): number {
  return timeToY(end) - timeToY(start)
}

function totalAcademicHours(courses: Course[]): number {
  let totalMinutes = 0
  for (const c of courses) {
    for (const s of c.sessions) {
      const [h1, m1] = s.startTime.split(':').map(Number)
      const [h2, m2] = s.endTime.split(':').map(Number)
      totalMinutes += (h2 * 60 + m2) - (h1 * 60 + m1)
    }
  }
  return Math.round((totalMinutes / 45) * 10) / 10
}

interface CourseBlockProps {
  course: Course
  day: string
  onClick: () => void
}

function CourseBlock({ course, day, onClick }: CourseBlockProps) {
  const session = course.sessions.find(s => s.day === day)
  if (!session) return null

  const top = timeToY(session.startTime)
  const height = durationInPx(session.startTime, session.endTime)
  const minHeight = 28
  const finalHeight = Math.max(height, minHeight)

  return (
    <div
      onClick={onClick}
      className="absolute inset-x-0 rounded-lg px-1.5 py-0.5 overflow-hidden cursor-pointer hover:brightness-110 hover:shadow-lg transition-all z-10 border border-white/20 text-white shadow-md mx-0.5"
      style={{
        top: `${top}px`,
        height: `${finalHeight}px`,
        backgroundColor: course.color,
      }}
      title={`${course.name}\nSec ${course.section}\n${session.startTime}-${session.endTime}\n${course.professor}`}
    >
      <div className="font-bold text-sm leading-tight truncate">{course.name}</div>
      <div className="font-semibold text-xs leading-tight opacity-90">Sec {course.section}</div>
      {finalHeight > 36 && (
        <div className="text-[11px] leading-tight opacity-80">{session.startTime} - {session.endTime}</div>
      )}
      {finalHeight > 50 && (
        <div className="text-[11px] leading-tight opacity-70 truncate">{course.professor}</div>
      )}
    </div>
  )
}

export default function ScheduleBoard() {
  const { state, dispatch } = useSchedule()
  const [confirming, setConfirming] = useState<string | null>(null)

  const selectedCourses = state.selectedCourseIds
    .map(id => state.courses.find(c => c.id === id))
    .filter((c): c is Course => c !== undefined)

  function handleConfirmRemove() {
    if (confirming) {
      dispatch({ type: 'REMOVE_FROM_SCHEDULE', payload: confirming })
      setConfirming(null)
    }
  }

  function hourLabels(): string[] {
    const labels: string[] = []
    for (let h = START_HOUR; h <= END_HOUR; h++) {
      labels.push(`${h.toString().padStart(2, '0')}:00`)
    }
    return labels
  }

  const courseToRemove = confirming
    ? selectedCourses.find(c => c.id === confirming)
    : null

  return (
    <div className="flex-1 overflow-auto bg-slate-50">
      <div className="min-w-max p-2 md:p-4">
        {state.selectedCourseIds.length === 0 ? (
          <div className="flex items-center justify-center h-64 md:h-80 border-2 border-dashed border-slate-300 rounded-xl bg-white mx-2 md:mx-0">
            <div className="text-center px-4">
              <svg className="mx-auto h-10 w-10 md:h-12 md:w-12 text-slate-300" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
                <rect x="3" y="4" width="18" height="18" rx="2" ry="2" />
                <line x1="16" y1="2" x2="16" y2="6" />
                <line x1="8" y1="2" x2="8" y2="6" />
                <line x1="3" y1="10" x2="21" y2="10" />
              </svg>
              <p className="mt-2 md:mt-3 text-xs md:text-sm text-slate-400">Selecciona un curso del panel para agregarlo al horario</p>
            </div>
          </div>
        ) : (
          <div className="bg-white rounded-xl border border-slate-200 shadow-sm overflow-hidden">
            <div className="flex items-center justify-end gap-1.5 px-4 py-1.5 border-b border-slate-200 bg-slate-50/80 text-xs text-slate-500">
              <span className="font-medium text-slate-700">
                Total: <span className="text-indigo-600 font-bold">{totalAcademicHours(selectedCourses)}</span> h académicas
              </span>
              <span className="text-slate-300">·</span>
              <span>{selectedCourses.length} curso{selectedCourses.length !== 1 ? 's' : ''}</span>
            </div>
            <div className="flex">
              <div className="w-12 md:w-14 shrink-0 border-r border-slate-200 bg-slate-50/50">
                <div className="h-10 border-b border-slate-200" />
                {hourLabels().map(h => (
                  <div
                    key={h}
                    className="text-[10px] md:text-[11px] text-slate-400 text-right pr-1.5 md:pr-2 font-medium"
                    style={{ height: `${PX_PER_HOUR}px`, lineHeight: `${PX_PER_HOUR}px` }}
                  >
                    {h}
                  </div>
                ))}
              </div>

              {DAYS.map(day => (
                <div key={day} className="relative border-r border-slate-200 last:border-r-0" style={{ width: `${COL_WIDTH}px`, minWidth: `${COL_WIDTH}px` }}>
                  <div className="h-10 border-b border-slate-200 flex items-center justify-center bg-slate-50/50 text-[11px] md:text-xs font-semibold text-slate-600 uppercase tracking-wider">
                    {day.slice(0, 3)}
                  </div>
                  <div className="relative" style={{ height: `${TOTAL_HOURS * PX_PER_HOUR}px` }}>
                    {hourLabels().map(h => (
                      <div
                        key={h}
                        className="border-b border-slate-100"
                        style={{ height: `${PX_PER_HOUR}px` }}
                      />
                    ))}
                    {selectedCourses.map(course => (
                      <CourseBlock
                        key={course.id}
                        course={course}
                        day={day}
                        onClick={() => setConfirming(course.id)}
                      />
                    ))}
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}
      </div>

      {courseToRemove && (
        <ConfirmModal
          title="Retirar curso"
          message={`¿Estás seguro de retirar "${courseToRemove.name} (Sec ${courseToRemove.section})" del horario?`}
          onConfirm={handleConfirmRemove}
          onCancel={() => setConfirming(null)}
        />
      )}
    </div>
  )
}

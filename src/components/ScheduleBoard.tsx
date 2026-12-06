import { useState } from 'react'
import type { Course } from '../types'
import { DAYS } from '../types'
import { useSchedule } from '../store'
import ConfirmModal from './ConfirmModal'

const PX_PER_HOUR = 64
const START_HOUR = 8
const END_HOUR = 22
const TOTAL_HOURS = END_HOUR - START_HOUR
const COL_WIDTH = 112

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
    <button
      type="button"
      onClick={onClick}
      className="schedule-block"
      style={{
        top: `${top}px`,
        height: `${finalHeight}px`,
        backgroundColor: `color-mix(in srgb, ${course.color} 15%, white)`,
        borderInlineStartColor: course.color,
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
    </button>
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
    <main className="schedule-main">
      <div className="schedule-overview">
        <h2>Mi horario</h2>
        <dl>
          <div><dt>Cursos</dt><dd>{selectedCourses.length}</dd></div>
          <div><dt>Horas académicas</dt><dd>{totalAcademicHours(selectedCourses)}</dd></div>
        </dl>
      </div>
      {selectedCourses.length === 0 && <p className="schedule-hint">Abre el panel de cursos y elige una sección para empezar.</p>}
      <div className="schedule-scroll" tabIndex={0} aria-label="Tablero semanal">
        <div className="min-w-max">
            <div className="flex">
              <div className="w-12 md:w-14 shrink-0 border-r border-slate-200 bg-slate-50/50">
                <div className="h-12 border-b border-slate-200" />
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
                <div key={day} className="relative border-r border-slate-200 last:border-r-0" style={{ flex: 1, minWidth: COL_WIDTH }}>
                  <div className="h-12 border-b border-slate-200 flex items-center justify-center bg-slate-50/50 text-[11px] md:text-xs font-semibold text-slate-600 uppercase tracking-wider">
                    {day}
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
      </div>

      {courseToRemove && (
        <ConfirmModal
          title="Retirar curso"
          message={`¿Estás seguro de retirar "${courseToRemove.name} (Sec ${courseToRemove.section})" del horario?`}
          onConfirm={handleConfirmRemove}
          onCancel={() => setConfirming(null)}
        />
      )}
    </main>
  )
}

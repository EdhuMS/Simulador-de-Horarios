import { useState, useEffect, type FormEvent } from 'react'
import type { Course, Day, Session } from '../types'
import { DAYS, COURSE_COLORS } from '../types'
import { useSchedule } from '../store'
import { IconClose } from './Icons'

interface Props {
  editingCourse: Course | null
  onClose: () => void
}

const emptySession = (): Session => ({ day: 'LUNES', startTime: '07:00', endTime: '08:30' })

export default function CourseForm({ editingCourse, onClose }: Props) {
  const { state, dispatch } = useSchedule()
  const isEdit = editingCourse !== null

  const [name, setName] = useState(editingCourse?.name ?? '')
  const [code, setCode] = useState(editingCourse?.code ?? '')
  const [section, setSection] = useState(editingCourse?.section ?? '')
  const [professor, setProfessor] = useState(editingCourse?.professor ?? '')
  const [color, setColor] = useState(editingCourse?.color ?? COURSE_COLORS[0])
  const [sessions, setSessions] = useState<Session[]>(editingCourse?.sessions ?? [emptySession()])

  useEffect(() => {
    if (isEdit) return
    if (!name.trim()) return
    const existing = state.courses.find(c => c.name.toLowerCase() === name.toLowerCase())
    if (existing) {
      setCode(existing.code)
    }
  }, [name, isEdit, state.courses])

  function addSession() {
    setSessions([...sessions, emptySession()])
  }

  function removeSession(index: number) {
    if (sessions.length <= 1) return
    setSessions(sessions.filter((_, i) => i !== index))
  }

  function updateSession(index: number, field: keyof Session, value: string) {
    const updated = sessions.map((s, i) => i === index ? { ...s, [field]: value } : s)
    setSessions(updated)
  }

  function handleSubmit(e: FormEvent) {
    e.preventDefault()
    if (!name.trim() || !code.trim() || !section.trim()) return
    if (!isEdit) {
      const existing = state.courses.find(
        c => c.code.toLowerCase() === code.toLowerCase() && c.section.toLowerCase() === section.toLowerCase()
      )
      if (existing) {
        dispatch({ type: 'SET_ERROR', payload: `Ya existe un curso con código "${code}" y sección "${section}"` })
        return
      }
    }
    const course: Course = {
      id: editingCourse?.id ?? crypto.randomUUID(),
      name: name.trim(),
      code: code.trim().toUpperCase(),
      section: section.trim().toUpperCase(),
      professor: professor.trim(),
      color,
      sessions,
    }
    dispatch({ type: isEdit ? 'UPDATE_COURSE' : 'ADD_COURSE', payload: course })
    if (!isEdit) {
      dispatch({ type: 'ADD_TO_SCHEDULE', payload: course.id })
    }
    dispatch({ type: 'SET_EDITING_COURSE', payload: null })
    onClose()
  }

  function timeOptions(): string[] {
    const times: string[] = []
    for (let h = 6; h <= 22; h++) {
      times.push(`${h.toString().padStart(2, '0')}:00`)
      if (h < 22) times.push(`${h.toString().padStart(2, '0')}:30`)
    }
    return times
  }

  return (
    <form onSubmit={handleSubmit} className="bg-white rounded-lg border border-slate-200 p-4 space-y-3 shadow-sm">
      <div className="flex items-center justify-between mb-1">
        <h3 className="font-semibold text-slate-700 text-sm">{isEdit ? 'Editar Curso' : 'Nuevo Curso'}</h3>
        <button type="button" onClick={onClose} className="p-1 text-slate-400 hover:text-slate-600 rounded hover:bg-slate-100 transition-colors">
          <IconClose className="w-4 h-4" />
        </button>
      </div>

      <div>
        <label className="block text-xs font-medium text-slate-500 mb-1">Nombre del curso</label>
        <input
          type="text"
          value={name}
          onChange={e => { setName(e.target.value); if (!isEdit) setCode('') }}
          className="w-full border border-slate-200 rounded-lg px-2.5 py-1.5 text-sm focus:outline-none focus:ring-2 focus:ring-indigo-500/20 focus:border-indigo-500 transition-all"
          placeholder="Ej: Programación I"
          required
        />
      </div>

      <div className="flex gap-2">
        <div className="flex-1">
          <label className="block text-xs font-medium text-slate-500 mb-1">Código</label>
          <input
            type="text"
            value={code}
            onChange={e => setCode(e.target.value)}
            className="w-full border border-slate-200 rounded-lg px-2.5 py-1.5 text-sm focus:outline-none focus:ring-2 focus:ring-indigo-500/20 focus:border-indigo-500 transition-all"
            placeholder="Ej: 100000I62N"
            readOnly={!isEdit && name.trim() !== '' && state.courses.some(c => c.name.toLowerCase() === name.toLowerCase())}
            required
          />
        </div>
        <div className="w-24">
          <label className="block text-xs font-medium text-slate-500 mb-1">Sección</label>
          <input
            type="text"
            value={section}
            onChange={e => setSection(e.target.value)}
            className="w-full border border-slate-200 rounded-lg px-2.5 py-1.5 text-sm focus:outline-none focus:ring-2 focus:ring-indigo-500/20 focus:border-indigo-500 transition-all"
            placeholder="35076"
            required
          />
        </div>
      </div>

      <div>
        <label className="block text-xs font-medium text-slate-500 mb-1">Profesor</label>
        <input
          type="text"
          value={professor}
          onChange={e => setProfessor(e.target.value)}
          className="w-full border border-slate-200 rounded-lg px-2.5 py-1.5 text-sm focus:outline-none focus:ring-2 focus:ring-indigo-500/20 focus:border-indigo-500 transition-all"
          placeholder="Ej: Dr. Pérez"
        />
      </div>

      <div>
        <label className="block text-xs font-medium text-slate-500 mb-1.5">Color</label>
        <div className="flex gap-1.5 flex-wrap">
          {COURSE_COLORS.map(c => (
            <button
              key={c}
              type="button"
              onClick={() => setColor(c)}
              className={`w-6 h-6 rounded-full transition-all ${color === c ? 'ring-2 ring-offset-1 ring-slate-700 scale-110' : 'hover:scale-110'}`}
              style={{ backgroundColor: c }}
            />
          ))}
        </div>
      </div>

      <div>
        <label className="block text-xs font-medium text-slate-500 mb-1.5">Sesiones</label>
        <div className="space-y-1.5">
          {sessions.map((session, i) => (
            <div key={i} className="flex gap-1 items-center">
              <select
                value={session.day}
                onChange={e => updateSession(i, 'day', e.target.value as Day)}
                className="flex-1 border border-slate-200 rounded-lg px-1.5 py-1.5 text-xs focus:outline-none focus:ring-2 focus:ring-indigo-500/20 focus:border-indigo-500 transition-all bg-white"
              >
                {DAYS.map(d => <option key={d} value={d}>{d}</option>)}
              </select>
              <select
                value={session.startTime}
                onChange={e => updateSession(i, 'startTime', e.target.value)}
                className="w-20 border border-slate-200 rounded-lg px-1.5 py-1.5 text-xs focus:outline-none focus:ring-2 focus:ring-indigo-500/20 focus:border-indigo-500 transition-all bg-white"
              >
                {timeOptions().map(t => <option key={t} value={t}>{t}</option>)}
              </select>
              <span className="text-xs text-slate-400">a</span>
              <select
                value={session.endTime}
                onChange={e => updateSession(i, 'endTime', e.target.value)}
                className="w-20 border border-slate-200 rounded-lg px-1.5 py-1.5 text-xs focus:outline-none focus:ring-2 focus:ring-indigo-500/20 focus:border-indigo-500 transition-all bg-white"
              >
                {timeOptions().map(t => <option key={t} value={t}>{t}</option>)}
              </select>
              {sessions.length > 1 && (
                <button type="button" onClick={() => removeSession(i)} className="p-1 text-slate-400 hover:text-red-500 hover:bg-red-50 rounded transition-colors">
                  <IconClose className="w-3.5 h-3.5" />
                </button>
              )}
            </div>
          ))}
        </div>
        <button type="button" onClick={addSession} className="text-xs text-indigo-600 hover:text-indigo-700 font-medium mt-1.5 transition-colors">
          + Añadir sesión
        </button>
      </div>

      <div className="flex gap-2 pt-1">
        <button
          type="submit"
          className="flex-1 text-sm font-medium bg-indigo-600 text-white rounded-lg py-2 hover:bg-indigo-700 transition-colors shadow-xs"
        >
          {isEdit ? 'Guardar cambios' : 'Crear curso'}
        </button>
      </div>
    </form>
  )
}

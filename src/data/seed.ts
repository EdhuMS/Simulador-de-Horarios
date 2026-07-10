import type { Course, Day } from '../types'
import { COURSE_COLORS } from '../types'

function t(raw: string): string {
  const m = raw.match(/(\d{2}:\d{2})/)
  return m ? m[1] : raw
}

function d(raw: string): Day {
  const map: Record<string, Day> = {
    'Lunes': 'LUNES', 'Martes': 'MARTES', 'Miércoles': 'MIÉRCOLES',
    'Jueves': 'JUEVES', 'Viernes': 'VIERNES', 'Sábado': 'SÁBADO',
  }
  return map[raw] ?? 'LUNES'
}

function s(day: string, start: string, end: string) {
  return { day: d(day), startTime: t(start), endTime: t(end) }
}

let colorIdx = 0
function nextColor(): string {
  const c = COURSE_COLORS[colorIdx % COURSE_COLORS.length]
  colorIdx++
  return c
}

function course(name: string, code: string, sections: { section: string; sessions: { day: string; start: string; end: string }[]; professor: string }[]): Course[] {
  const groupColor = nextColor()
  return sections.map(sec => ({
    id: crypto.randomUUID(),
    name,
    code,
    section: sec.section,
    professor: sec.professor,
    color: groupColor,
    sessions: sec.sessions.map(sess => s(sess.day, sess.start, sess.end)),
  }))
}

export const SEED_COURSES: Course[] = [
  ...course('Inteligencia de negocios', '100000I62N', [
    { section: '35076', sessions: [{ day: 'Miércoles', start: '18:30 p.m', end: '20:00 p.m' }, { day: 'Viernes', start: '18:30 p.m', end: '20:00 p.m' }], professor: 'Gomez Lozano, Pedro Jesus Alberto' },
    { section: '35118', sessions: [{ day: 'Lunes', start: '18:30 p.m', end: '20:00 p.m' }, { day: 'Sábado', start: '18:30 p.m', end: '20:00 p.m' }], professor: 'Nuñez Huerta, Jose Adrian' },
    { section: '35126', sessions: [{ day: 'Lunes', start: '18:30 p.m', end: '20:00 p.m' }, { day: 'Viernes', start: '20:15 p.m', end: '21:45 p.m' }], professor: 'Yalan Soria, Victor Hugo' },
    { section: '35108', sessions: [{ day: 'Miércoles', start: '18:30 p.m', end: '20:00 p.m' }, { day: 'Sábado', start: '18:30 p.m', end: '20:00 p.m' }], professor: 'Yalan Soria, Victor Hugo' },
    { section: '35017', sessions: [{ day: 'Lunes', start: '08:30 a.m', end: '10:00 a.m' }, { day: 'Miércoles', start: '08:30 a.m', end: '10:00 a.m' }], professor: 'Yalan Soria, Victor Hugo' },
  ]),
  ...course('Negociación y narrativa', '100000S71T', [
    { section: '35065', sessions: [{ day: 'Lunes', start: '13:45 p.m', end: '15:15 p.m' }], professor: 'Gutierrez Silva, Rocio Victoria' },
    { section: '35115', sessions: [{ day: 'Martes', start: '20:15 p.m', end: '21:45 p.m' }], professor: 'Joaquin Hernandez, Edson Javier' },
    { section: '35104', sessions: [{ day: 'Sábado', start: '20:15 p.m', end: '21:45 p.m' }], professor: 'Mallqui Vitor, Carlos' },
    { section: '35058', sessions: [{ day: 'Miércoles', start: '08:30 a.m', end: '10:00 a.m' }], professor: 'Mallqui Vitor, Carlos' },
    { section: '35088', sessions: [{ day: 'Lunes', start: '18:30 p.m', end: '20:00 p.m' }], professor: 'Palacios Jimenez, Alberto Salvador' },
    { section: '35051', sessions: [{ day: 'Martes', start: '10:15 a.m', end: '11:45 a.m' }], professor: 'Palacios Jimenez, Alberto Salvador' },
    { section: '35044', sessions: [{ day: 'Viernes', start: '12:00 p.m', end: '13:30 p.m' }], professor: 'Palacios Jimenez, Alberto Salvador' },
    { section: '35033', sessions: [{ day: 'Viernes', start: '10:15 a.m', end: '11:45 a.m' }], professor: 'Palacios Jimenez, Alberto Salvador' },
  ]),
  ...course('Herramientas para la comunicación efectiva', '100000H01C', [
    { section: '46792', sessions: [{ day: 'Sábado', start: '20:15 p.m', end: '22:30 p.m' }], professor: 'Alvarado Caldas, Juan' },
    { section: '46787', sessions: [{ day: 'Sábado', start: '15:45 p.m', end: '18:00 p.m' }], professor: 'Alvarado Rojas, Fernando Eugenio' },
    { section: '35009', sessions: [{ day: 'Viernes', start: '13:30 p.m', end: '15:45 p.m' }], professor: 'Garcia de la Cruz, Leliz Magally' },
    { section: '35122', sessions: [{ day: 'Sábado', start: '15:45 p.m', end: '18:00 p.m' }], professor: 'Huaman Diaz, Oscar Adrian' },
    { section: '35112', sessions: [{ day: 'Lunes', start: '20:15 p.m', end: '22:30 p.m' }], professor: 'Huaman Diaz, Oscar Adrian' },
    { section: '35069', sessions: [{ day: 'Miércoles', start: '20:15 p.m', end: '22:30 p.m' }], professor: 'Huaman Diaz, Oscar Adrian' },
    { section: '35055', sessions: [{ day: 'Jueves', start: '11:00 a.m', end: '13:15 p.m' }], professor: 'Huaman Diaz, Oscar Adrian' },
    { section: '34801', sessions: [{ day: 'Lunes', start: '11:00 a.m', end: '13:15 p.m' }], professor: 'Huaman Diaz, Oscar Adrian' },
    { section: '35048', sessions: [{ day: 'Lunes', start: '08:30 a.m', end: '10:45 a.m' }], professor: 'Rodriguez Vasquez, Eufemia Erika' },
    { section: '35092', sessions: [{ day: 'Sábado', start: '15:45 p.m', end: '18:00 p.m' }], professor: 'Vega Ramos, Juan Guillermo' },
    { section: '35062', sessions: [{ day: 'Martes', start: '11:00 a.m', end: '13:15 p.m' }], professor: 'Vega Ramos, Juan Guillermo' },
  ]),
  ...course('Innovación y transformación digital', '100000TD09', [
    { section: '46790', sessions: [{ day: 'Martes', start: '18:30 p.m', end: '20:00 p.m' }, { day: 'Jueves', start: '20:15 p.m', end: '21:45 p.m' }], professor: 'Balcazar Briceño, Victor Alfredo' },
    { section: '46785', sessions: [{ day: 'Lunes', start: '08:30 a.m', end: '10:00 a.m' }, { day: 'Miércoles', start: '08:30 a.m', end: '10:00 a.m' }], professor: 'Caman Sanchez, Richard Enrique' },
    { section: '35036', sessions: [{ day: 'Martes', start: '10:15 a.m', end: '11:45 a.m' }, { day: 'Jueves', start: '13:45 p.m', end: '15:15 p.m' }], professor: 'Caman Sanchez, Richard Enrique' },
    { section: '35024', sessions: [{ day: 'Jueves', start: '08:30 a.m', end: '10:00 a.m' }, { day: 'Sábado', start: '11:30 a.m', end: '13:00 p.m' }], professor: 'Caman Sanchez, Richard Enrique' },
    { section: '35099', sessions: [{ day: 'Martes', start: '20:15 p.m', end: '21:45 p.m' }, { day: 'Viernes', start: '18:30 p.m', end: '20:00 p.m' }], professor: 'Chilet Najera, Fernando Enrique Gibson' },
  ]),
  ...course('Diseño e implementación de arquitectura empresarial', '100000S06I', [
    { section: '35096', sessions: [{ day: 'Martes', start: '18:30 p.m', end: '20:00 p.m' }, { day: 'Miércoles', start: '20:15 p.m', end: '21:45 p.m' }], professor: 'Sotelo Castro, Briseida Danitza' },
    { section: '35072', sessions: [{ day: 'Jueves', start: '18:30 p.m', end: '20:00 p.m' }, { day: 'Sábado', start: '16:45 p.m', end: '18:15 p.m' }], professor: 'Sotelo Castro, Briseida Danitza' },
    { section: '46784', sessions: [{ day: 'Jueves', start: '08:30 a.m', end: '10:00 a.m' }, { day: 'Sábado', start: '08:00 a.m', end: '09:30 a.m' }], professor: 'Sotelo Castro, Briseida Danitza' },
    { section: '35013', sessions: [{ day: 'Miércoles', start: '10:15 a.m', end: '11:45 a.m' }, { day: 'Sábado', start: '09:45 a.m', end: '11:15 a.m' }], professor: 'Sotelo Castro, Briseida Danitza' },
  ]),
  ...course('Herramientas de prototipado', '100000S73T', [
    { section: '35085', sessions: [{ day: 'Martes', start: '20:15 p.m', end: '21:45 p.m' }, { day: 'Sábado', start: '15:00 p.m', end: '16:30 p.m' }], professor: 'Silva Huarcaya, Joselyn Gloria' },
    { section: '35029', sessions: [{ day: 'Martes', start: '08:30 a.m', end: '10:00 a.m' }, { day: 'Viernes', start: '08:30 a.m', end: '10:00 a.m' }], professor: 'Silva Huarcaya, Joselyn Gloria' },
    { section: '35041', sessions: [{ day: 'Martes', start: '08:30 a.m', end: '10:00 a.m' }, { day: 'Jueves', start: '12:00 p.m', end: '13:30 p.m' }], professor: 'Villalta Flores, Claudia Yolanda' },
  ]),
  ...course('Gestión del servicio TI', '100000S72T', [
    { section: '35021', sessions: [{ day: 'Martes', start: '10:15 a.m', end: '11:45 a.m' }, { day: 'Jueves', start: '10:15 a.m', end: '11:45 a.m' }], professor: 'Cribillero Cordova, Dante Wilder' },
    { section: '35080', sessions: [{ day: 'Lunes', start: '20:15 p.m', end: '21:45 p.m' }, { day: 'Sábado', start: '20:15 p.m', end: '21:45 p.m' }], professor: 'Silva Huarcaya, Joselyn Gloria' },
  ]),
]

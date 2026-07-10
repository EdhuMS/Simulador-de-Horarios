import type { Course, Session } from '../types'

function timesOverlap(start1: string, end1: string, start2: string, end2: string): boolean {
  return start1 < end2 && start2 < end1
}

function sessionsOverlap(a: Session, b: Session): boolean {
  return a.day === b.day && timesOverlap(a.startTime, a.endTime, b.startTime, b.endTime)
}

export function hasConflict(course: Course, existingCourses: Course[]): { conflict: boolean; withCourse: Course | null } {
  for (const existing of existingCourses) {
    for (const sessionA of course.sessions) {
      for (const sessionB of existing.sessions) {
        if (sessionsOverlap(sessionA, sessionB)) {
          return { conflict: true, withCourse: existing }
        }
      }
    }
  }
  return { conflict: false, withCourse: null }
}

import { useState, useEffect, useRef } from 'react'
import CoursePanel from './CoursePanel'

const MIN_WIDTH = 200

export default function ResizableSidebar() {
  const [width, setWidth] = useState(() => {
    const saved = localStorage.getItem('sidebar-width')
    if (!saved) return 256
    const parsed = Number(saved)
    return Math.min(parsed, window.innerWidth / 3, window.innerWidth - MIN_WIDTH)
  })
  const isResizing = useRef(false)
  const startX = useRef(0)
  const startW = useRef(0)
  const widthRef = useRef(width)
  widthRef.current = width

  useEffect(() => {
    function onResize() {
      setWidth(prev => Math.min(prev, window.innerWidth / 3, window.innerWidth - MIN_WIDTH))
    }
    window.addEventListener('resize', onResize)
    return () => window.removeEventListener('resize', onResize)
  }, [])

  function handleMouseDown(e: React.MouseEvent) {
    isResizing.current = true
    startX.current = e.clientX
    startW.current = width
    e.preventDefault()
    document.body.style.cursor = 'col-resize'
    document.body.style.userSelect = 'none'
    document.addEventListener('mousemove', handleMouseMove)
    document.addEventListener('mouseup', handleMouseUp)
  }

  function handleMouseMove(e: MouseEvent) {
    if (!isResizing.current) return
    const maxW = Math.min(window.innerWidth / 3, window.innerWidth - MIN_WIDTH)
    const newWidth = Math.max(MIN_WIDTH, Math.min(startW.current + (e.clientX - startX.current), maxW))
    setWidth(newWidth)
    widthRef.current = newWidth
  }

  function handleMouseUp() {
    isResizing.current = false
    document.body.style.cursor = ''
    document.body.style.userSelect = ''
    document.removeEventListener('mousemove', handleMouseMove)
    document.removeEventListener('mouseup', handleMouseUp)
    localStorage.setItem('sidebar-width', String(widthRef.current))
  }

  return (
    <div className="relative h-full hidden md:flex" style={{ width: `${width}px`, minWidth: `${MIN_WIDTH}px` }}>
      <CoursePanel />
      {/* Drag handle */}
      <div
        className="absolute right-0 top-0 bottom-0 w-1 cursor-col-resize z-30 group"
        onMouseDown={handleMouseDown}
      >
        <div className="absolute inset-y-0 -left-1 -right-1" />
        <div className="absolute inset-y-0 left-0 w-0.5 bg-transparent group-hover:bg-indigo-400 group-active:bg-indigo-500 transition-colors" />
      </div>
    </div>
  )
}

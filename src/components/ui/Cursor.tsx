import { useEffect, useRef } from 'react'

export function Cursor() {
  const dotWrapRef  = useRef<HTMLDivElement>(null)
  const dotRef      = useRef<HTMLDivElement>(null)
  const ringWrapRef = useRef<HTMLDivElement>(null)
  const ringRef     = useRef<HTMLDivElement>(null)
  const glowRef     = useRef<HTMLDivElement>(null)

  useEffect(() => {
    if (!window.matchMedia('(hover: hover) and (pointer: fine)').matches) return

    let mouseX = -200, mouseY = -200
    let ringX  = -200, ringY  = -200
    let glowX  = -200, glowY  = -200
    let raf: number

    const setVisible = (v: boolean) => {
      const o = v ? '1' : '0'
      if (dotWrapRef.current)  dotWrapRef.current.style.opacity  = o
      if (ringWrapRef.current) ringWrapRef.current.style.opacity = o
      if (glowRef.current)     glowRef.current.style.opacity     = v ? '1' : '0'
    }

    const onMove = (e: MouseEvent) => {
      mouseX = e.clientX
      mouseY = e.clientY
    }

    const onOver = (e: MouseEvent) => {
      const interactive = (e.target as HTMLElement).closest('a, button, [role="button"], input, label, select')
      const hover = !!interactive
      ringRef.current?.toggleAttribute('data-hover', hover)
      dotRef.current?.toggleAttribute('data-hover', hover)
    }

    const onDown = () => {
      ringRef.current?.setAttribute('data-click', 'true')
      dotRef.current?.setAttribute('data-click', 'true')
    }

    const onUp = () => {
      ringRef.current?.removeAttribute('data-click')
      dotRef.current?.removeAttribute('data-click')
    }

    const animate = () => {
      
      if (dotWrapRef.current)
        dotWrapRef.current.style.transform = `translate(${mouseX}px,${mouseY}px)`

      
      ringX += (mouseX - ringX) * 0.12
      ringY += (mouseY - ringY) * 0.12
      if (ringWrapRef.current)
        ringWrapRef.current.style.transform = `translate(${ringX}px,${ringY}px)`

      
      glowX += (mouseX - glowX) * 0.06
      glowY += (mouseY - glowY) * 0.06
      if (glowRef.current)
        glowRef.current.style.transform = `translate(${glowX}px,${glowY}px)`

      raf = requestAnimationFrame(animate)
    }

    raf = requestAnimationFrame(animate)
    window.addEventListener('mousemove', onMove, { passive: true })
    document.addEventListener('mouseover', onOver)
    document.addEventListener('mousedown', onDown)
    document.addEventListener('mouseup', onUp)
    document.documentElement.addEventListener('mouseleave', () => setVisible(false))
    document.documentElement.addEventListener('mouseenter', () => setVisible(true))

    
    setVisible(false)
    const firstMove = () => { setVisible(true); window.removeEventListener('mousemove', firstMove) }
    window.addEventListener('mousemove', firstMove)

    return () => {
      cancelAnimationFrame(raf)
      window.removeEventListener('mousemove', onMove)
      document.removeEventListener('mouseover', onOver)
      document.removeEventListener('mousedown', onDown)
      document.removeEventListener('mouseup', onUp)
    }
  }, [])

  return (
    <>      
      <div ref={glowRef} className="cursor-glow" aria-hidden="true" />      
      <div ref={ringWrapRef} className="cursor-ring-wrap" aria-hidden="true">
        <div ref={ringRef} className="cursor-ring" />
      </div>
      <div ref={dotWrapRef} className="cursor-dot-wrap" aria-hidden="true">
        <div ref={dotRef} className="cursor-dot" />
      </div>
    </>
  )
}

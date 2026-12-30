import React, { useCallback, useEffect } from 'react'
import Card from './components/Card'
import SparkleCanvas from './components/SparkleCanvas'
import { ThemeToggle, useTheme } from '@gqz/theme'

export default function App() {
  const { activeTheme, themeColors: theme } = useTheme()

  const { canvasRef, particleCount, burst } = SparkleCanvas({
    theme: activeTheme,
  })

  // every press bursts at its own point — two fingers, two bursts at once
  // (pointer events fire per touch point, so multi-touch just works)
  useEffect(() => {
    const onPress = (e: PointerEvent) => burst(e.clientX, e.clientY)
    window.addEventListener('pointerdown', onPress)
    return () => window.removeEventListener('pointerdown', onPress)
  }, [burst])

  const makeAppClick = useCallback(
    (url: string) => (e: React.MouseEvent) => {
      e.preventDefault()
      setTimeout(() => {
        window.location.href = url
      }, 160)
    },
    []
  )

  return (
    <div
      className="relative w-full min-h-screen flex items-center justify-center overflow-hidden bg-bg"
      style={{
        paddingTop: 'env(safe-area-inset-top)',
        paddingRight: 'env(safe-area-inset-right)',
        paddingBottom: 'env(safe-area-inset-bottom)',
        paddingLeft: 'env(safe-area-inset-left)',
      }}
    >
      <div
        className="absolute z-30"
        style={{
          top: 'max(24px, calc(env(safe-area-inset-top) + 24px))',
          right: 'max(24px, calc(env(safe-area-inset-right) + 24px))',
        }}
      >
        <ThemeToggle />
      </div>

      <div
        className="absolute rounded-full pointer-events-none"
        style={{
          width: 'min(480px, 100vw)',
          height: 'min(480px, 100vw)',
          background: theme.glow,
          transform: 'translate(-50%, -50%)',
          top: '50%',
          left: '50%',
        }}
      />

      <canvas ref={canvasRef} className="absolute inset-0 pointer-events-none" style={{ zIndex: 10 }} />

      <div
        className="relative flex flex-col items-center gap-6 px-6"
        style={{
          zIndex: 20,
          position: 'absolute',
          top: '40%',
          left: '50%',
          transform: 'translate(-50%, -50%)',
        }}
      >
        <p className="text-sm tracking-widest select-none text-text">
          apps
        </p>

        <Card title="Pickleball" onClick={makeAppClick('https://pickleball.gqz.app')} />
        <Card title="Shrine" onClick={makeAppClick('https://shrine.gqz.app')} />
        <Card title="Writing" onClick={makeAppClick('https://writing.gqz.app')} />
        <Card title="432" onClick={makeAppClick('https://432.gqz.app')} />

        <p className="text-xs tracking-wide select-none text-subtext">
          {particleCount} particles
        </p>
      </div>
    </div>
  )
}

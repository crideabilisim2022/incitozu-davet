'use client'

import { useState, useEffect } from 'react'

export default function LoadingScreen({ onComplete }) {
  const [progress, setProgress] = useState(0)
  const [isVisible, setIsVisible] = useState(true)

  useEffect(() => {
    const timer = setInterval(() => {
      setProgress(prev => {
        if (prev >= 100) {
          clearInterval(timer)
          setTimeout(() => {
            setIsVisible(false)
            onComplete?.()
          }, 500)
          return 100
        }
        return prev + 2
      })
    }, 30)

    return () => clearInterval(timer)
  }, [onComplete])

  if (!isVisible) return null

  return (
    <div 
      className={`fixed inset-0 z-50 flex flex-col items-center justify-center bg-foreground transition-opacity duration-500 ${
        progress >= 100 ? 'opacity-0' : 'opacity-100'
      }`}
    >
      <div className="flex flex-col items-center gap-8">
        {/* Logo */}
        <div className="relative">
          <h1 className="text-5xl md:text-7xl font-serif text-primary-foreground tracking-wider">
            İncitozu
          </h1>
          <p className="text-center text-primary-foreground/60 text-sm tracking-[0.3em] mt-2 uppercase">
            Organizasyon & Davet
          </p>
        </div>

        {/* Progress Bar */}
        <div className="w-64 md:w-80">
          <div className="h-0.5 bg-primary-foreground/20 overflow-hidden">
            <div 
              className="h-full bg-primary transition-all duration-300 ease-out"
              style={{ width: `${progress}%` }}
            />
          </div>
          <p className="text-primary-foreground/40 text-xs text-center mt-4 tracking-wider">
            {progress}%
          </p>
        </div>

        {/* Decorative Elements */}
        <div className="absolute bottom-12 left-1/2 -translate-x-1/2">
          <div className="flex items-center gap-3">
            <div className="w-12 h-px bg-primary-foreground/30" />
            <div className="w-2 h-2 rotate-45 border border-primary-foreground/30" />
            <div className="w-12 h-px bg-primary-foreground/30" />
          </div>
        </div>
      </div>
    </div>
  )
}

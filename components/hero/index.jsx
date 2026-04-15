'use client'

import Image from 'next/image'
import { useEffect, useRef } from 'react'

export default function Hero() {
  const heroRef = useRef(null)

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add('animate-fade-in')
          }
        })
      },
      { threshold: 0.1 }
    )

    if (heroRef.current) {
      observer.observe(heroRef.current)
    }

    return () => observer.disconnect()
  }, [])

  const handleScroll = (href) => {
    const element = document.querySelector(href)
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' })
    }
  }

  return (
    <section 
      id="hero" 
      ref={heroRef}
      className="relative min-h-screen flex items-center justify-center overflow-hidden opacity-0"
    >
      {/* Background Image Placeholder */}
      <div className="absolute inset-0 bg-muted">
        <div className="absolute inset-0 bg-foreground/40" />
        {/* Placeholder for background image - Add your image here */}
<div className="absolute inset-0">
  
  <Image
    src={"img/nisan/nisan1.jpeg"} // ← sen vereceksin
    alt="Hero Görsel"
    fill
    className="object-cover"
    priority
  />

  {/* opsiyonel karartma */}
  <div className="absolute inset-0 bg-black/40" />

</div>
      </div>

      {/* Content */}
      <div className="relative z-10 container mx-auto px-4 text-center">
        <div className="max-w-4xl mx-auto">
          {/* Decorative Line */}
          <div className="flex items-center justify-center gap-4 mb-8">
            <div className="w-16 md:w-24 h-px bg-primary-foreground/50" />
            <div className="w-2 h-2 rotate-45 border border-primary-foreground/50" />
            <div className="w-16 md:w-24 h-px bg-primary-foreground/50" />
          </div>

          {/* Main Title */}
          <h1 className="text-4xl md:text-6xl lg:text-7xl font-serif text-primary-foreground mb-6 leading-tight animate-slide-up">
            Hayallerinizi
            <br />
            <span className="text-primary">Gerçeğe</span> Dönüştürüyoruz
          </h1>

          {/* Subtitle */}
          <p className="text-primary-foreground/80 text-lg md:text-xl max-w-2xl mx-auto mb-12 leading-relaxed animate-slide-up animation-delay-200">
            Her anınızı özel kılmak için buradayız. Düğün, nişan, kına ve 
            kurumsal etkinlikleriniz için profesyonel organizasyon hizmetleri.
          </p>

          {/* CTA Buttons */}
          <div className="flex flex-col sm:flex-row items-center justify-center gap-4 animate-slide-up animation-delay-300">
            <button 
              onClick={() => handleScroll('#projects')}
              className="px-8 py-4 bg-primary text-primary-foreground text-sm tracking-wider uppercase hover:bg-primary/90 transition-all duration-300"
            >
              Projelerimizi İnceleyin
            </button>
            <button 
              onClick={() => handleScroll('#contact')}
              className="px-8 py-4 border border-primary-foreground text-primary-foreground text-sm tracking-wider uppercase hover:bg-primary-foreground hover:text-foreground transition-all duration-300"
            >
              İletişime Geçin
            </button>
          </div>
        </div>
      </div>

      {/* Scroll Indicator */}
      <div className="absolute bottom-8 left-1/2 -translate-x-1/2 animate-bounce">
        <button 
          onClick={() => handleScroll('#about')}
          className="flex flex-col items-center gap-2 text-primary-foreground/60 hover:text-primary-foreground transition-colors"
        >
          <span className="text-xs tracking-wider uppercase">Keşfet</span>
          <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
            <path d="M12 5v14M19 12l-7 7-7-7" />
          </svg>
        </button>
      </div>
    </section>
  )
}

'use client'

import { useEffect, useRef } from 'react'

const values = [
  {
    id: 1,
    title: 'Misyonumuz',
    description: 'Her müşterimizin hayallerini en ince detayına kadar anlayarak, kusursuz organizasyonlar tasarlamak ve unutulmaz anlar yaratmak için var gücümüzle çalışmak.',
    icon: (
      <svg className="w-8 h-8" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
        <path d="M12 2l3.09 6.26L22 9.27l-5 4.87 1.18 6.88L12 17.77l-6.18 3.25L7 14.14 2 9.27l6.91-1.01L12 2z" />
      </svg>
    ),
  },
  {
    id: 2,
    title: 'Vizyonumuz',
    description: 'Türkiye&apos;nin en güvenilir ve yenilikçi organizasyon şirketi olarak, sektörde standartları belirleyen, ilham veren ve her zaman bir adım önde olan bir marka olmak.',
    icon: (
      <svg className="w-8 h-8" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
        <circle cx="12" cy="12" r="10" />
        <path d="M12 6v6l4 2" />
      </svg>
    ),
  },
  {
    id: 3,
    title: 'Değerlerimiz',
    description: 'Güven, şeffaflık, yaratıcılık ve mükemmeliyetçilik temel değerlerimizdir. Her projede bu değerleri yaşatarak, müşterilerimizle uzun vadeli ilişkiler kuruyoruz.',
    icon: (
      <svg className="w-8 h-8" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
        <path d="M20.84 4.61a5.5 5.5 0 0 0-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 0 0-7.78 7.78l1.06 1.06L12 21.23l7.78-7.78 1.06-1.06a5.5 5.5 0 0 0 0-7.78z" />
      </svg>
    ),
  },
]

export default function MissionVision() {
  const sectionRef = useRef(null)

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.querySelectorAll('.animate-on-scroll').forEach((el, i) => {
              setTimeout(() => {
                el.classList.add('animate-fade-in')
              }, i * 150)
            })
          }
        })
      },
      { threshold: 0.2 }
    )

    if (sectionRef.current) {
      observer.observe(sectionRef.current)
    }

    return () => observer.disconnect()
  }, [])

  return (
    <section ref={sectionRef} className="py-24 md:py-32 bg-secondary">
      <div className="container mx-auto px-4 md:px-8">
        {/* Section Header */}
        <div className="text-center mb-16 md:mb-20">
          <span className="text-primary text-sm tracking-[0.3em] uppercase animate-on-scroll opacity-0">
            Bizi Tanıyın
          </span>
          <h2 className="text-3xl md:text-5xl font-serif text-foreground mt-4 mb-6 animate-on-scroll opacity-0">
            Misyon & Vizyon
          </h2>
          <div className="w-16 h-px bg-primary mx-auto animate-on-scroll opacity-0" />
        </div>

        {/* Values Grid */}
        <div className="grid md:grid-cols-3 gap-8 lg:gap-12">
          {values.map((value, index) => (
            <div 
              key={value.id}
              className="animate-on-scroll opacity-0 group"
              style={{ animationDelay: `${index * 150}ms` }}
            >
              <div className="bg-card p-8 lg:p-10 h-full border border-border hover:border-primary/50 transition-all duration-500 hover:shadow-lg">
                {/* Icon */}
                <div className="text-primary mb-6 group-hover:scale-110 transition-transform duration-300">
                  {value.icon}
                </div>

                {/* Number */}
                <span className="text-6xl font-serif text-border group-hover:text-primary/20 transition-colors duration-300">
                  0{value.id}
                </span>

                {/* Content */}
                <h3 className="text-xl font-serif text-foreground mt-4 mb-4">
                  {value.title}
                </h3>
                <p className="text-muted-foreground leading-relaxed">
                  {value.description}
                </p>

                {/* Decorative Line */}
                <div className="w-0 h-px bg-primary mt-6 group-hover:w-16 transition-all duration-500" />
              </div>
            </div>
          ))}
        </div>

        {/* Quote */}
        <div className="mt-20 text-center animate-on-scroll opacity-0">
          <blockquote className="text-xl md:text-2xl font-serif text-foreground italic max-w-3xl mx-auto">
            &ldquo;Her organizasyon bir hikaye anlatır. Biz o hikayeyi unutulmaz kılmak için buradayız.&rdquo;
          </blockquote>
          <cite className="text-muted-foreground text-sm mt-4 block not-italic">
            — İncitozu Ekibi
          </cite>
        </div>
      </div>
    </section>
  )
}

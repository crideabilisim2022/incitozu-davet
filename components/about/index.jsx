'use client'

import Image from 'next/image'
import { useEffect, useRef } from 'react'

const stats = [
  { number: '500+', label: 'Mutlu Müşteri' },
  { number: '12+', label: 'Yıllık Deneyim' },
  { number: '1000+', label: 'Başarılı Etkinlik' },
  { number: '50+', label: 'Uzman Ekip' },
]

export default function About() {
  const sectionRef = useRef(null)

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.querySelectorAll('.animate-on-scroll').forEach((el, i) => {
              setTimeout(() => {
                el.classList.add('animate-fade-in')
              }, i * 100)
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
    <section id="about" ref={sectionRef} className="py-24 md:py-32 bg-background">
      <div className="container mx-auto px-4 md:px-8">
        {/* Section Header */}
        <div className="text-center mb-16 md:mb-24">
          <span className="text-primary text-sm tracking-[0.3em] uppercase animate-on-scroll opacity-0">
            Hakkımızda
          </span>
          <h2 className="text-3xl md:text-5xl font-serif text-foreground mt-4 mb-6 animate-on-scroll opacity-0">
            Biz Kimiz?
          </h2>
          <div className="w-16 h-px bg-primary mx-auto animate-on-scroll opacity-0" />
        </div>

        {/* Content Grid */}
        <div className="grid lg:grid-cols-2 gap-12 lg:gap-20 items-center">
          {/* Image */}
         <div className="animate-on-scroll opacity-0">
  <div className="relative">
    
    <div className="aspect-[4/5] bg-muted overflow-hidden relative">
      
      {/* IMAGE */}
      <Image
        src={"img/dugun/dugun1.jpg"} // ← sen buraya path vereceksin
        alt="Hakkımızda"
        fill
        className="object-cover"
      />

    </div>

    {/* Decorative Frame */}
    <div className="absolute -bottom-4 -right-4 w-full h-full border border-primary -z-10" />
    
  </div>
</div>

          {/* Text Content */}
          <div className="space-y-6">
            <p className="text-lg text-foreground leading-relaxed animate-on-scroll opacity-0">
              <span className="text-3xl font-serif text-primary">İ</span>ncitozu olarak, 
              2012 yılından bu yana hayallerinizi gerçeğe dönüştürüyoruz. Her etkinliği 
              benzersiz kılmak için tutkuyla çalışan profesyonel ekibimizle, 
              organizasyon sektörünün öncü firmalarından biri olmayı başardık.
            </p>
            <p className="text-muted-foreground leading-relaxed animate-on-scroll opacity-0">
              Düğün, nişan, kına gecesi, doğum günü partileri ve kurumsal etkinlikler 
              gibi özel anlarınızda yanınızda olmaktan gurur duyuyoruz. Detaylara 
              gösterdiğimiz özen ve yaratıcı yaklaşımımızla, unutulmaz anılar 
              biriktirmenize yardımcı oluyoruz.
            </p>
            <p className="text-muted-foreground leading-relaxed animate-on-scroll opacity-0">
              Müşteri memnuniyetini her şeyin üstünde tutan anlayışımızla, 
              her projeye aynı özveri ve profesyonellikle yaklaşıyoruz.
            </p>

            {/* Signature */}
            <div className="pt-6 animate-on-scroll opacity-0">
              <div className="w-32 h-px bg-border mb-4" />
              <p className="font-serif text-foreground">İncitozu Ailesi</p>
              <p className="text-sm text-muted-foreground">Kurucu Ekip</p>
            </div>
          </div>
        </div>

        {/* Stats */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-8 mt-24 pt-16 border-t border-border">
          {stats.map((stat, index) => (
            <div 
              key={index} 
              className="text-center animate-on-scroll opacity-0"
              style={{ animationDelay: `${index * 100}ms` }}
            >
              <p className="text-4xl md:text-5xl font-serif text-primary mb-2">
                {stat.number}
              </p>
              <p className="text-sm text-muted-foreground tracking-wider uppercase">
                {stat.label}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}

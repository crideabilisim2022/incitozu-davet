'use client'

import { useEffect, useRef, useState } from 'react'

const services = [
  {
    id: 1,
    title: 'Düğün Organizasyonu',
    description: 'Hayalinizdeki düğünü gerçeğe dönüştürüyoruz. Mekan seçiminden dekorasyona, catering&apos;den eğlenceye kadar her detayı titizlikle planlıyoruz.',
    features: ['Mekan Seçimi', 'Dekorasyon', 'Catering', 'Müzik & Eğlence', 'Fotoğraf & Video'],
  },
  {
    id: 2,
    title: 'Nişan & Söz',
    description: 'İki ailenin bir araya geldiği bu özel günü, zarif ve şık organizasyonlarla taçlandırıyoruz.',
    features: ['Mekan Düzenleme', 'Çiçek Aranjmanları', 'İkram Hizmetleri', 'Takı Töreni'],
  },
  {
    id: 3,
    title: 'Kına Gecesi',
    description: 'Geleneksel kına gecelerinizi modern dokunuşlarla zenginleştiriyoruz. Unutulmaz bir gece için her şey hazır.',
    features: ['Tema Tasarımı', 'Kına Takımı', 'Müzik & Dans', 'Geleneksel Ritüeller'],
  },
  {
    id: 4,
    title: 'Doğum Günü & Parti',
    description: 'Yaş fark etmez, her doğum günü özeldir. Konsept partilerden surprise kutlamalara kadar her türlü organizasyon.',
    features: ['Konsept Tasarım', 'Balon & Süsleme', 'Pasta & İkram', 'Animasyon'],
  },
  {
    id: 5,
    title: 'Kurumsal Etkinlikler',
    description: 'Şirket toplantıları, lansman etkinlikleri, gala geceleri ve daha fazlası için profesyonel çözümler.',
    features: ['Toplantı Organizasyonu', 'Lansman Etkinlikleri', 'Gala Geceleri', 'Team Building'],
  },
  {
    id: 6,
    title: 'Özel Günler',
    description: 'Baby shower, mezuniyet, yıl dönümü gibi her türlü özel gününüzü kutlamak için yaratıcı çözümler sunuyoruz.',
    features: ['Baby Shower', 'Mezuniyet Töreni', 'Yıl Dönümü', 'Sürpriz Organizasyonlar'],
  },
]

export default function Services() {
  const sectionRef = useRef(null)
  const [activeService, setActiveService] = useState(null)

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
      { threshold: 0.1 }
    )

    if (sectionRef.current) {
      observer.observe(sectionRef.current)
    }

    return () => observer.disconnect()
  }, [])

  return (
    <section id="services" ref={sectionRef} className="py-24 md:py-32 bg-background">
      <div className="container mx-auto px-4 md:px-8">
        {/* Section Header */}
        <div className="text-center mb-16 md:mb-20">
          <span className="text-primary text-sm tracking-[0.3em] uppercase animate-on-scroll opacity-0">
            Hizmetlerimiz
          </span>
          <h2 className="text-3xl md:text-5xl font-serif text-foreground mt-4 mb-6 animate-on-scroll opacity-0">
            Neler Yapıyoruz?
          </h2>
          <p className="text-muted-foreground max-w-2xl mx-auto animate-on-scroll opacity-0">
            Her türlü özel gününüz için profesyonel organizasyon hizmetleri sunuyoruz.
          </p>
          <div className="w-16 h-px bg-primary mx-auto mt-6 animate-on-scroll opacity-0" />
        </div>

        {/* Services Grid */}
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6 lg:gap-8">
          {services.map((service, index) => (
            <div 
              key={service.id}
              className="animate-on-scroll opacity-0 group cursor-pointer"
              style={{ animationDelay: `${index * 100}ms` }}
              onMouseEnter={() => setActiveService(service.id)}
              onMouseLeave={() => setActiveService(null)}
            >
              <div className="relative bg-card border border-border p-8 h-full transition-all duration-500 hover:border-primary hover:shadow-xl">
                {/* Service Number */}
                <span className="absolute top-4 right-4 text-5xl font-serif text-border group-hover:text-primary/20 transition-colors duration-300">
                  0{service.id}
                </span>

                {/* Content */}
                <div className="relative z-10">
                  <h3 className="text-xl font-serif text-foreground mb-4 group-hover:text-primary transition-colors duration-300">
                    {service.title}
                  </h3>
                  <p className="text-muted-foreground text-sm leading-relaxed mb-6">
                    {service.description}
                  </p>

                  {/* Features */}
                  <ul className={`space-y-2 overflow-hidden transition-all duration-500 ${
                    activeService === service.id ? 'max-h-40 opacity-100' : 'max-h-0 opacity-0'
                  }`}>
                    {service.features.map((feature, idx) => (
                      <li key={idx} className="flex items-center gap-2 text-sm text-muted-foreground">
                        <span className="w-1 h-1 bg-primary rounded-full" />
                        {feature}
                      </li>
                    ))}
                  </ul>

                  {/* Arrow */}
                  <div className="flex items-center gap-2 mt-6 text-primary opacity-0 group-hover:opacity-100 transition-all duration-300 transform translate-x-0 group-hover:translate-x-2">
                    <span className="text-sm tracking-wider">Detaylı Bilgi</span>
                    <svg className="w-4 h-4" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                      <path d="M5 12h14M12 5l7 7-7 7" />
                    </svg>
                  </div>
                </div>

                {/* Hover Background */}
                <div className="absolute inset-0 bg-primary/5 opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
              </div>
            </div>
          ))}
        </div>

        {/* CTA */}
        <div className="text-center mt-16 animate-on-scroll opacity-0">
          <p className="text-muted-foreground mb-6">
            Özel bir isteğiniz mi var? Size özel çözümler üretebiliriz.
          </p>
          <a 
            href="#contact"
            className="inline-block px-8 py-4 bg-primary text-primary-foreground text-sm tracking-wider uppercase hover:bg-primary/90 transition-all duration-300"
          >
            Bizimle İletişime Geçin
          </a>
        </div>
      </div>
    </section>
  )
}

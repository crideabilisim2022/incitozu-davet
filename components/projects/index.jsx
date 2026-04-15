'use client'

import { useEffect, useRef, useState } from 'react'
import Link from 'next/link'
import Image from 'next/image'

export const projects = [
  {
    id: 1,
    slug: 'ayse-mehmet-dugunu',
    title: 'Ayşe & Mehmet Düğünü',
    category: 'Düğün',
    location: 'İstanbul, Çırağan Sarayı',
    date: 'Haziran 2024',
    description: 'Boğaz manzaralı unutulmaz bir düğün organizasyonu. 350 davetli, canlı orkestra ve muhteşem dekorasyon.',
    fullDescription: 'Ayşe ve Mehmet&apos;in hayallerindeki düğünü Çırağan Sarayı&apos;nın eşsiz atmosferinde gerçekleştirdik. Boğaz&apos;ın büyüleyici manzarası eşliğinde, 350 davetlinin katıldığı bu özel gecede her detay titizlikle planlandı. Beyaz ve altın renklerin hakim olduğu dekorasyon, taze çiçeklerle süslenen masalar ve zarif aydınlatma ile masalsı bir atmosfer yaratıldı.',
    highlights: ['350 Davetli', 'Canlı Orkestra', 'Özel Dekorasyon', 'Havai Fişek Gösterisi'],
    gallery: ['/img/dugun/dugun1.jpg', '/img/dugun/dugun2.jpg', '/img/dugun/dugun3.webp', '/img/dugun/dugun4.jpg'],
    image: '/img/dugun/dugun1.jpg',
  },
  {
    id: 2,
    slug: 'elif-can-nisani',
    title: 'Elif & Can Nişanı',
    category: 'Nişan',
    location: 'Ankara, Sheraton Hotel',
    date: 'Mayıs 2024',
    description: 'Şık ve zarif bir nişan töreni. Modern tasarım ve geleneksel dokunuşların mükemmel uyumu.',
    fullDescription: 'Elif ve Can&apos;ın nişan töreni, modern ve geleneksel unsurların zarif bir şekilde harmanlandığı unutulmaz bir gece oldu. Sheraton Hotel&apos;in balo salonunda gerçekleştirilen törende, 200 davetli çiftin mutluluğuna şahitlik etti.',
    highlights: ['200 Davetli', 'Canlı Müzik', 'Özel Menü', 'Profesyonel Fotoğraf'],
    gallery: ['/img/nisan/nisan1.jpeg', '/img/nisan/nisan2.jpeg', '/img/nisan/nisan3.jpeg', ],
    image: '/img/nisan/nisan1.jpeg',

  },
  {
    id: 3,
    slug: 'zeynep-kina-gecesi',
    title: 'Zeynep Kına Gecesi',
    category: 'Kına',
    location: 'İzmir, Swissotel',
    date: 'Nisan 2024',
    description: 'Geleneksel bir kına gecesi organizasyonu. Otantik dekor, profesyonel kına ekibi ve eğlence dolu bir gece.',
    fullDescription: 'Zeynep&apos;in kına gecesi, geleneksel Türk kültürünün en güzel örneklerinden biri oldu. Kırmızı ve altın renklerin hakim olduğu dekorasyon, profesyonel kına ekibi ve eğlenceli oyunlarla dolu bir gece yaşandı.',
    highlights: ['150 Davetli', 'Profesyonel Kına Ekibi', 'Geleneksel Oyunlar', 'Özel Kına Takımı'],
    gallery: ['/img/kına/kına1.webp', '/img/kına/kına2.webp', '/img/kına/kına3.avif', '/img/kına/kına4.webp'],
    image: '/img/kına/kına1.webp',

  },
 
  {
    id: 4,
    slug: 'defne-dogum-gunu',
    title: 'Defne 1 Yaş Partisi',
    category: 'Doğum Günü',
    location: 'Antalya, Özel Mekan',
    date: 'Şubat 2024',
    description: 'Masalsı bir 1 yaş kutlaması. Pembe ve altın tema, balon süslemeler ve özel animasyonlar.',
    fullDescription: 'Küçük Defne&apos;nin 1 yaş partisi, pembe ve altın renklerin hakim olduğu masalsı bir kutlama oldu. 80 davetlinin katıldığı partide, özel balon süslemeler, profesyonel animasyon ekibi ve tasarım pasta ile unutulmaz anılar biriktirdik.',
    highlights: ['80 Davetli', 'Balon Süsleme', 'Animasyon Ekibi', 'Tasarım Pasta'],
    gallery: ['/img/dogum-gunu/dogum-gunu1.jpg', '/img/dogum-gunu/dogum-gunu2.webp', '/img/dogum-gunu/dogum-gunu3.jpg'],
    image: '/img/dogum-gunu/dogum-gunu1.jpg',

  },
  {
    id: 5,
    slug: 'selin-baby-shower',
    title: 'Selin Baby Shower',
    category: 'Baby Shower',
    location: 'İstanbul, The Marmara',
    date: 'Ocak 2024',
    description: 'Şık ve zarif bir baby shower organizasyonu. Pastel tonlar, çiçek düzenlemeleri ve özel ikramlar.',
    fullDescription: 'Selin&apos;in baby shower partisi, pastel tonların ve zarif çiçek düzenlemelerinin hakim olduğu şık bir kutlama oldu. The Marmara&apos;nın özel salonunda gerçekleştirilen etkinlikte, 50 davetli anne adayının mutluluğunu paylaştı.',
    highlights: ['50 Davetli', 'Çiçek Düzenlemeleri', 'Özel İkramlar', 'Bebek Oyunları'],
    gallery: ['/img/baby-shower/baby-shower1.webp', '/img/baby-shower/baby-shower2.webp', '/img/baby-shower/baby-shower3.jpg','/img/baby-shower/baby-shower4.jpeg'],
    image: '/img/baby-shower/baby-shower1.webp',

  },
]

const categories = ['Tümü', 'Düğün', 'Nişan', 'Kına', 'Doğum Günü', 'Baby Shower']

export default function Projects() {
  const sectionRef = useRef(null)
  const [activeCategory, setActiveCategory] = useState('Tümü')
  const [filteredProjects, setFilteredProjects] = useState(projects)

  useEffect(() => {
    if (activeCategory === 'Tümü') {
      setFilteredProjects(projects)
    } else {
      setFilteredProjects(projects.filter(p => p.category === activeCategory))
    }
  }, [activeCategory])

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
    <section id="projects" ref={sectionRef} className="py-24 md:py-32 bg-secondary">
      <div className="container mx-auto px-4 md:px-8">
        {/* Section Header */}
        <div className="text-center mb-12 md:mb-16">
          <span className="text-primary text-sm tracking-[0.3em] uppercase animate-on-scroll opacity-0">
            Projelerimiz
          </span>
          <h2 className="text-3xl md:text-5xl font-serif text-foreground mt-4 mb-6 animate-on-scroll opacity-0">
            Başarılı Organizasyonlarımız
          </h2>
          <p className="text-muted-foreground max-w-2xl mx-auto animate-on-scroll opacity-0">
            Her biri özenle hazırlanmış, mutlu anılarla dolu projelerimizi inceleyin.
          </p>
          <div className="w-16 h-px bg-primary mx-auto mt-6 animate-on-scroll opacity-0" />
        </div>

        {/* Category Filter */}
        <div className="flex flex-wrap justify-center gap-3 mb-12 animate-on-scroll opacity-0">
          {categories.map((category) => (
            <button
              key={category}
              onClick={() => setActiveCategory(category)}
              className={`px-4 py-2 text-sm tracking-wide transition-all duration-300 border ${
                activeCategory === category
                  ? 'bg-foreground text-background border-foreground'
                  : 'bg-transparent text-foreground border-border hover:border-foreground'
              }`}
            >
              {category}
            </button>
          ))}
        </div>

        {/* Projects Grid */}
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6 lg:gap-8">
          {filteredProjects.map((project, index) => (
            <Link
              key={project.id}
              href={`/projeler/${project.slug}`}
              className="animate-on-scroll opacity-0 group block"
              style={{ animationDelay: `${index * 100}ms` }}
            >
              <div className="relative overflow-hidden bg-card">
                {/* Image */}
              <div className="aspect-[4/3] bg-muted overflow-hidden relative">
  <Image
    src={project.image}
    alt={project.title}
    fill
    className="object-cover group-hover:scale-110 transition-transform duration-700"
  />

  {/* Overlay */}
  <div className="absolute inset-0 bg-black/0 group-hover:bg-black/40 transition-all duration-500" />

  {/* Hover Content */}
  <div className="absolute inset-0 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-all duration-500">
    <div className="text-center text-white transform translate-y-4 group-hover:translate-y-0 transition-transform duration-500">
      <span className="text-sm tracking-wider uppercase">Detayları Gör</span>
      <div className="w-8 h-px bg-white mx-auto mt-2" />
    </div>
  </div>
</div>

                {/* Content */}
                <div className="p-6">
                  <span className="text-primary text-xs tracking-wider uppercase">
                    {project.category}
                  </span>
                  <h3 className="text-lg font-serif text-foreground mt-2 mb-2 group-hover:text-primary transition-colors duration-300">
                    {project.title}
                  </h3>
                  <p className="text-muted-foreground text-sm mb-3">
                    {project.location}
                  </p>
                  <p className="text-muted-foreground text-sm line-clamp-2">
                    {project.description}
                  </p>
                </div>
              </div>
            </Link>
          ))}
        </div>

        {/* View All Button */}
        <div className="text-center mt-12 animate-on-scroll opacity-0">
          <Link 
            href="/projeler"
            className="inline-flex items-center gap-2 px-8 py-4 border border-foreground text-foreground text-sm tracking-wider uppercase hover:bg-foreground hover:text-background transition-all duration-300"
          >
            Tüm Projeler
            <svg className="w-4 h-4" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
              <path d="M5 12h14M12 5l7 7-7 7" />
            </svg>
          </Link>
        </div>
      </div>
    </section>
  )
}

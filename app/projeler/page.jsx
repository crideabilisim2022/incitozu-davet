'use client'

import { useState, useEffect } from 'react'
import Link from 'next/link'
import Header from '@/components/header'
import Footer from '@/components/footer'
import { projects } from '@/components/projects'
import Image from 'next/image'

const categories = ['Tümü', 'Düğün', 'Nişan', 'Kına', 'Doğum Günü', 'Baby Shower']

export default function ProjectsPage() {
  const [activeCategory, setActiveCategory] = useState('Tümü')
  const [filteredProjects, setFilteredProjects] = useState(projects)
  const [isVisible, setIsVisible] = useState(false)

  useEffect(() => {
    setIsVisible(true)
  }, [])

  useEffect(() => {
    if (activeCategory === 'Tümü') {
      setFilteredProjects(projects)
    } else {
      setFilteredProjects(projects.filter(p => p.category === activeCategory))
    }
  }, [activeCategory])

  return (
    <>
      <Header />
      <main className="pt-24 pb-16 bg-background min-h-screen">
        <div className="container mx-auto px-4 md:px-8">
          {/* Page Header */}
          <div className={`text-center mb-16 transition-all duration-700 ${isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'}`}>
            <span className="text-primary text-sm tracking-[0.3em] uppercase">
              Portfolyo
            </span>
            <h1 className="text-4xl md:text-6xl font-serif text-foreground mt-4 mb-6">
              Tüm Projelerimiz
            </h1>
            <p className="text-muted-foreground max-w-2xl mx-auto">
              Yıllar içinde gerçekleştirdiğimiz başarılı organizasyonları inceleyin.
            </p>
            <div className="w-16 h-px bg-primary mx-auto mt-6" />
          </div>

          {/* Category Filter */}
          <div className={`flex flex-wrap justify-center gap-3 mb-12 transition-all duration-700 delay-200 ${isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'}`}>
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
                className={`group block transition-all duration-700 ${isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'}`}
                style={{ transitionDelay: `${300 + index * 100}ms` }}
              >
                <div className="relative overflow-hidden bg-card border border-border hover:border-primary transition-all duration-500">
                  {/* Image */}
             <div className="aspect-[4/3] bg-muted overflow-hidden relative">
  
  {/* IMAGE */}
  <Image
    src={project.image}
    alt={project.title}
    fill
    className="object-cover"
  />

  {/* Overlay (karanlık efekt varsa burada kontrol et) */}
  <div className="absolute inset-0 bg-foreground/0 group-hover:bg-foreground/60 transition-all duration-500" />
  
  {/* Placeholder text (istersen kaldırabilirsin) */}
  <div className="absolute inset-0 flex items-center justify-center text-muted-foreground/50 group-hover:scale-110 transition-transform duration-700">
    <span className="text-xs tracking-wider">PROJE GÖRSELİ</span>
  </div>

  {/* Hover Content */}
  <div className="absolute inset-0 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-all duration-500">
    <div className="text-center text-primary-foreground transform translate-y-4 group-hover:translate-y-0 transition-transform duration-500">
      <span className="text-sm tracking-wider uppercase">Detayları Gör</span>
      <div className="w-8 h-px bg-primary-foreground mx-auto mt-2" />
    </div>
  </div>
</div>

                  {/* Content */}
                  <div className="p-6">
                    <div className="flex items-center justify-between mb-2">
                      <span className="text-primary text-xs tracking-wider uppercase">
                        {project.category}
                      </span>
                      <span className="text-muted-foreground text-xs">
                        {project.date}
                      </span>
                    </div>
                    <h3 className="text-lg font-serif text-foreground mb-2 group-hover:text-primary transition-colors duration-300">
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

          {/* Back to Home */}
          <div className="text-center mt-16">
            <Link 
              href="/"
              className="inline-flex items-center gap-2 text-muted-foreground hover:text-foreground transition-colors duration-300"
            >
              <svg className="w-4 h-4" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                <path d="M19 12H5M12 19l-7-7 7-7" />
              </svg>
              Ana Sayfaya Dön
            </Link>
          </div>
        </div>
      </main>
      <Footer />
    </>
  )
}

'use client'

import { useState, useEffect } from 'react'
import Link from 'next/link'
import { useParams } from 'next/navigation'
import Header from '@/components/header'
import Footer from '@/components/footer'
import Modal from '@/components/modal'
import { projects } from '@/components/projects'
import Image from 'next/image'

export default function ProjectDetailPage() {
  const params = useParams()
  const [project, setProject] = useState(null)
  const [isVisible, setIsVisible] = useState(false)
  const [selectedImage, setSelectedImage] = useState(null)
  const [relatedProjects, setRelatedProjects] = useState([])

  useEffect(() => {
    const foundProject = projects.find(p => p.slug === params.slug)
    if (foundProject) {
      setProject(foundProject)
      setRelatedProjects(
        projects
          .filter(p => p.category === foundProject.category && p.id !== foundProject.id)
          .slice(0, 3)
      )
    }
    setIsVisible(true)
  }, [params.slug])

  if (!project) {
    return (
      <>
        <Header />
        <main className="pt-24 pb-16 bg-background min-h-screen flex items-center justify-center">
          <div className="text-center">
            <h1 className="text-2xl font-serif text-foreground mb-4">Proje Bulunamadı</h1>
            <Link href="/projeler" className="text-primary hover:underline">
              Tüm Projelere Dön
            </Link>
          </div>
        </main>
        <Footer />
      </>
    )
  }

  return (
    <>
      <Header />
      <main className="pt-24 pb-16 bg-background min-h-screen">
        {/* Hero Section */}
    <section className={`relative h-[50vh] md:h-[60vh] bg-muted transition-all duration-700 ${isVisible ? 'opacity-100' : 'opacity-0'}`}>

  {/* IMAGE */}
  <Image
    src={project.image}
    alt={project.title}
    fill
    priority
    className="object-cover"
  />

  {/* Overlay (seninki aynen duruyor) */}
  <div className="absolute inset-0 bg-foreground/50" />

  {/* Content Overlay */}
  <div className="absolute inset-0 flex items-end">
    <div className="container mx-auto px-4 md:px-8 pb-12">
      <span className="inline-block px-4 py-1 bg-primary text-primary-foreground text-xs tracking-wider uppercase mb-4">
        {project.category}
      </span>

      <h1 className="text-3xl md:text-5xl font-serif text-primary-foreground mb-4">
        {project.title}
      </h1>

      <div className="flex flex-wrap items-center gap-4 text-primary-foreground/80 text-sm">
        <span className="flex items-center gap-2">
          <svg className="w-4 h-4" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
            <path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0 1 18 0z" />
            <circle cx="12" cy="10" r="3" />
          </svg>
          {project.location}
        </span>

        <span className="flex items-center gap-2">
          <svg className="w-4 h-4" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
            <rect x="3" y="4" width="18" height="18" rx="2" ry="2" />
            <line x1="16" y1="2" x2="16" y2="6" />
            <line x1="8" y1="2" x2="8" y2="6" />
            <line x1="3" y1="10" x2="21" y2="10" />
          </svg>
          {project.date}
        </span>
      </div>
    </div>
  </div>
</section>

        {/* Content */}
        <div className="container mx-auto px-4 md:px-8">
          <div className={`py-16 md:py-20 transition-all duration-700 delay-200 ${isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'}`}>
            <div className="grid lg:grid-cols-3 gap-12">
              {/* Main Content */}
              <div className="lg:col-span-2">
                <h2 className="text-2xl font-serif text-foreground mb-6">Proje Hakkında</h2>
                <p className="text-muted-foreground leading-relaxed mb-8">
                  {project.fullDescription}
                </p>

                {/* Gallery */}
        
<h3 className="text-xl font-serif text-foreground mb-6">Galeri</h3>

<div className="grid grid-cols-2 md:grid-cols-3 gap-4 mb-12">
  {project.gallery?.map((image, index) => (
    <button
      key={index}
      onClick={() => setSelectedImage(index)}
      className="aspect-square bg-muted overflow-hidden group cursor-pointer relative"
    >
      <Image
        src={image}
        alt={`${project.title} ${index + 1}`}
        fill
        className="object-cover group-hover:scale-110 transition-transform duration-500"
      />
    </button>
  ))}
</div>

                {/* Back Link */}
                <Link 
                  href="/projeler"
                  className="inline-flex items-center gap-2 text-foreground hover:text-primary transition-colors duration-300"
                >
                  <svg className="w-4 h-4" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                    <path d="M19 12H5M12 19l-7-7 7-7" />
                  </svg>
                  Tüm Projelere Dön
                </Link>
              </div>

              {/* Sidebar */}
              <div className="lg:col-span-1">
                {/* Highlights */}
                <div className="bg-secondary p-6 border border-border mb-8">
                  <h3 className="text-lg font-serif text-foreground mb-4">Öne Çıkanlar</h3>
                  <ul className="space-y-3">
                    {project.highlights.map((highlight, index) => (
                      <li key={index} className="flex items-center gap-3 text-muted-foreground text-sm">
                        <span className="w-1.5 h-1.5 bg-primary rounded-full" />
                        {highlight}
                      </li>
                    ))}
                  </ul>
                </div>

                {/* CTA */}
                <div className="bg-foreground p-6 text-center">
                  <h3 className="text-lg font-serif text-primary-foreground mb-3">
                    Benzer Bir Organizasyon İster misiniz?
                  </h3>
                  <p className="text-primary-foreground/70 text-sm mb-4">
                    Size özel teklif almak için hemen iletişime geçin.
                  </p>
                  <Link 
                    href="/#contact"
                    className="inline-block px-6 py-3 bg-primary text-primary-foreground text-sm tracking-wider uppercase hover:bg-primary/90 transition-all duration-300"
                  >
                    Teklif Al
                  </Link>
                </div>
              </div>
            </div>
          </div>

          {/* Related Projects */}
          {relatedProjects.length > 0 && (
            <div className={`py-16 border-t border-border transition-all duration-700 delay-400 ${isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'}`}>
              <h2 className="text-2xl font-serif text-foreground mb-8 text-center">
                Benzer Projeler
              </h2>
              <div className="grid md:grid-cols-3 gap-6">
                {relatedProjects.map((relatedProject) => (
                  <Link
                    key={relatedProject.id}
                    href={`/projeler/${relatedProject.slug}`}
                    className="group block"
                  >
                    <div className="bg-card border border-border hover:border-primary transition-all duration-300">
                      <div className="aspect-video bg-muted flex items-center justify-center text-muted-foreground/30">
                        <span className="text-xs tracking-wider">PROJE GÖRSELİ</span>
                      </div>
                      <div className="p-4">
                        <span className="text-primary text-xs tracking-wider uppercase">
                          {relatedProject.category}
                        </span>
                        <h3 className="text-foreground font-serif mt-1 group-hover:text-primary transition-colors">
                          {relatedProject.title}
                        </h3>
                      </div>
                    </div>
                  </Link>
                ))}
              </div>
            </div>
          )}
        </div>
      </main>

      {/* Image Modal */}
 <Modal
  isOpen={selectedImage !== null}
  onClose={() => setSelectedImage(null)}
  title={`Görsel ${selectedImage !== null ? selectedImage + 1 : ''}`}
>
  {selectedImage !== null && (
    <div className="space-y-6">
      {/* Büyük Görsel */}
      <div className="relative aspect-video bg-muted overflow-hidden rounded-xl">
        <Image
          src={project.gallery[selectedImage]}
          alt={`Görsel ${selectedImage + 1}`}
          fill
          className="object-cover"
        />
      </div>

      {/* Navigation */}
      <div className="flex justify-center gap-4">
        <button
          onClick={() =>
            setSelectedImage((prev) =>
              prev > 0 ? prev - 1 : project.gallery.length - 1
            )
          }
          className="px-4 py-2 border border-border hover:border-foreground transition-colors rounded-lg"
        >
          Önceki
        </button>

        <button
          onClick={() =>
            setSelectedImage((prev) =>
              prev < project.gallery.length - 1 ? prev + 1 : 0
            )
          }
          className="px-4 py-2 border border-border hover:border-foreground transition-colors rounded-lg"
        >
          Sonraki
        </button>
      </div>
    </div>
  )}
</Modal>

      <Footer />
    </>
  )
}

'use client'

import { useState, useEffect } from 'react'
import Link from 'next/link'
import { usePathname, useRouter } from 'next/navigation'

const navItems = [
  { name: 'Ana Sayfa', href: '#hero' },
  { name: 'Hakkımızda', href: '#about' },
  { name: 'Hizmetlerimiz', href: '#services' },
  { name: 'Projelerimiz', href: '#projects' },
  { name: 'İletişim', href: '#contact' },
]

export default function Header() {
  const [isScrolled, setIsScrolled] = useState(false)
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false)
  const [activeSection, setActiveSection] = useState('hero')
const router = useRouter()
const pathname = usePathname()
 useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 50)

      // Update active section based on scroll position
      const sections = navItems.map((item) => item.href.replace('#', ''))
      for (const section of sections.reverse()) {
        const element = document.getElementById(section)
        if (element) {
          const rect = element.getBoundingClientRect()
          if (rect.top <= 150) {
            setActiveSection(section)
            break
          }
        }
      }
    }

    window.addEventListener('scroll', handleScroll)
    return () => window.removeEventListener('scroll', handleScroll)
  }, [])
  

  useEffect(() => {
  if (window.location.hash) {
    const id = window.location.hash.replace('#', '')
    const el = document.getElementById(id)

    if (el) {
      setTimeout(() => {
        el.scrollIntoView({ behavior: 'smooth' })
      }, 100)
    }
  }
}, [])

const handleNavClick = (e, href) => {
  e.preventDefault()

  const targetId = href.replace('#', '')

  // ANA SAYFA TIKLANDI
  if (targetId === 'hero') {
    if (pathname === '/') {
      window.scrollTo({ top: 0, behavior: 'smooth' })
      history.replaceState(null, '', '/') // URL temizle
    } else {
      router.push('/')
    }
  } else {
    // DİĞERLERİ
    if (pathname === '/') {
      const element = document.getElementById(targetId)
      if (element) {
        element.scrollIntoView({ behavior: 'smooth' })
        history.replaceState(null, '', `/#${targetId}`) // URL güncelle
      }
    } else {
      router.push(`/#${targetId}`)
    }
  }

  setIsMobileMenuOpen(false)
}

  return (
    <header 
      className={`fixed top-0 left-0 right-0 z-40 transition-all duration-500 ${
        isScrolled 
          ? 'bg-background/95 backdrop-blur-md shadow-sm py-3' 
          : 'bg-transparent py-6'
      }`}
    >
      <div className="container mx-auto px-4 md:px-8">
        <nav className="flex items-center justify-between">
          {/* Logo */}
          <Link href="/" className="group">
            <h1 className={`text-2xl md:text-3xl font-serif transition-colors duration-300 ${
              isScrolled ? 'text-foreground' : 'text-foreground'
            }`}>
              İncitozu
            </h1>
            <span className={`text-[10px] tracking-[0.2em] uppercase transition-colors duration-300 ${
              isScrolled ? 'text-muted-foreground' : 'text-muted-foreground'
            }`}>
              Organizasyon & Davet
            </span>
          </Link>

          {/* Desktop Navigation */}
          <ul className="hidden lg:flex items-center gap-8">
            {navItems.map((item) => (
              <li key={item.name}>
                <a 
                  href={item.href}
                  onClick={(e) => handleNavClick(e, item.href)}
                  className={`text-sm tracking-wide transition-colors duration-300 hover:text-primary relative group ${
                    isScrolled ? 'text-foreground' : 'text-foreground'
                  }`}
                >
                  {item.name}
                  <span className="absolute -bottom-1 left-0 w-0 h-px bg-primary transition-all duration-300 group-hover:w-full" />
                </a>
              </li>
            ))}
          </ul>

          {/* CTA Button - Desktop */}
          <a
            href="#contact"
            onClick={(e) => handleNavClick(e, '#contact')}
            className={`hidden lg:block px-6 py-2.5 text-sm tracking-wide transition-all duration-300 border ${
              isScrolled 
                ? 'border-foreground text-foreground hover:bg-foreground hover:text-background' 
                : 'border-foreground text-foreground hover:bg-foreground hover:text-background'
            }`}
          >
            Teklif Al
          </a>

          {/* Mobile Menu Button */}
          <button 
            onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
            className="lg:hidden p-2 relative z-50"
            aria-label="Menu"
          >
            <div className="w-6 h-5 relative flex flex-col justify-between">
              <span className={`w-full h-0.5 bg-foreground transition-all duration-300 ${
                isMobileMenuOpen ? 'rotate-45 translate-y-2' : ''
              }`} />
              <span className={`w-full h-0.5 bg-foreground transition-all duration-300 ${
                isMobileMenuOpen ? 'opacity-0' : ''
              }`} />
              <span className={`w-full h-0.5 bg-foreground transition-all duration-300 ${
                isMobileMenuOpen ? '-rotate-45 -translate-y-2' : ''
              }`} />
            </div>
          </button>
        </nav>
      </div>

      {/* Mobile Menu */}
      <div className={`lg:hidden fixed inset-0 bg-background transition-all duration-500 ${
        isMobileMenuOpen ? 'opacity-100 visible' : 'opacity-0 invisible'
      }`}>
        <div className="flex flex-col items-center justify-center h-full gap-8">
          {navItems.map((item, index) => (
            <a 
              key={item.name}
              href={item.href}
              onClick={(e) => handleNavClick(e, item.href)}
              className="text-2xl font-serif text-foreground hover:text-primary transition-colors duration-300"
              style={{ 
                transitionDelay: isMobileMenuOpen ? `${index * 100}ms` : '0ms',
                opacity: isMobileMenuOpen ? 1 : 0,
                transform: isMobileMenuOpen ? 'translateY(0)' : 'translateY(20px)',
                transition: 'opacity 0.3s ease, transform 0.3s ease'
              }}
            >
              {item.name}
            </a>
          ))}
          <a
            href="#contact"
            onClick={(e) => handleNavClick(e, '#contact')}
            className="mt-4 px-8 py-3 border border-foreground text-foreground hover:bg-foreground hover:text-background transition-all duration-300"
            style={{ 
              transitionDelay: isMobileMenuOpen ? '500ms' : '0ms',
              opacity: isMobileMenuOpen ? 1 : 0,
            }}
          >
            Teklif Al
          </a>
        </div>
      </div>
    </header>
  )
}

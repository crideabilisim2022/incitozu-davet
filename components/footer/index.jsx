'use client'

import Link from 'next/link'
import { Instagram, Facebook, Twitter, Youtube } from 'lucide-react'
const quickLinks = [
  { name: 'Ana Sayfa', href: '#hero' },
  { name: 'Hakkımızda', href: '#about' },
  { name: 'Hizmetlerimiz', href: '#services' },
  { name: 'Projelerimiz', href: '#projects' },
  { name: 'İletişim', href: '#contact' },
]

const services = [
  'Düğün Organizasyonu',
  'Nişan & Söz',
  'Kına Gecesi',
  'Doğum Günü',
  'Kurumsal Etkinlik',
  'Baby Shower',
]

const socialLinks = [
  {
    name: 'Instagram',
    href: 'https://instagram.com/incitozu',
    icon: <Instagram className="w-5 h-5" />,
  },
  {
    name: 'Facebook',
    href: 'https://facebook.com/incitozu',
    icon: <Facebook className="w-5 h-5" />,
  },
  {
    name: 'Twitter',
    href: 'https://twitter.com/incitozu',
    icon: <Twitter className="w-5 h-5" />,
  },
  {
    name: 'Youtube',
    href: 'https://youtube.com/incitozu',
    icon: <Youtube className="w-5 h-5" />,
  },
]

export default function Footer() {
  const handleNavClick = (e, href) => {
    if (href.startsWith('#')) {
      e.preventDefault()
      const element = document.querySelector(href)
      if (element) {
        element.scrollIntoView({ behavior: 'smooth' })
      }
    }
  }

  return (
    <footer className="bg-foreground text-primary-foreground">
      {/* Main Footer */}
      <div className="container mx-auto px-4 md:px-8 py-16 md:py-20">
        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-12">
          {/* Brand */}
          <div className="lg:col-span-1">
            <Link href="/" className="inline-block mb-6">
              <h3 className="text-3xl font-serif">İncitozu</h3>
              <span className="text-xs tracking-[0.2em] uppercase text-primary-foreground/60">
                Organizasyon & Davet
              </span>
            </Link>
            <p className="text-primary-foreground/70 text-sm leading-relaxed mb-6">
              Hayallerinizi gerçeğe dönüştürüyoruz. 12 yılı aşkın deneyimimizle 
              unutulmaz anlar yaratıyoruz.
            </p>
            {/* Social Links */}
         <div className="flex gap-3">
  {socialLinks.map((social) => (
    <a
      key={social.name}
      href={social.href}
      target="_blank"
      rel="noopener noreferrer"
      aria-label={social.name}
      className="w-10 h-10 flex items-center justify-center border border-primary-foreground/30 text-primary-foreground 
                 hover:border-primary hover:bg-primary hover:text-white transition-all duration-300"
    >
      {social.icon}
    </a>
  ))}
</div>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="text-lg font-serif mb-6">Hızlı Linkler</h4>
            <ul className="space-y-3">
              {quickLinks.map((link) => (
                <li key={link.name}>
                  <a 
                    href={link.href}
                    onClick={(e) => handleNavClick(e, link.href)}
                    className="text-primary-foreground/70 text-sm hover:text-primary transition-colors duration-300"
                  >
                    {link.name}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Services */}
          <div>
            <h4 className="text-lg font-serif mb-6">Hizmetlerimiz</h4>
            <ul className="space-y-3">
              {services.map((service) => (
                <li key={service}>
                  <span className="text-primary-foreground/70 text-sm">
                    {service}
                  </span>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h4 className="text-lg font-serif mb-6">İletişim</h4>
            <ul className="space-y-4">
              <li className="flex items-start gap-3">
                <svg className="w-5 h-5 mt-0.5 text-primary" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
                  <path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0 1 18 0z" />
                  <circle cx="12" cy="10" r="3" />
                </svg>
                <span className="text-primary-foreground/70 text-sm">
                  Kavaklı, İstabul Cd. No:66 D13, 34000 l<br />
                 Beylikdüzü/İstanbul
                </span>
              </li>
             <li className="flex items-center gap-3">
  <svg
    className="w-5 h-5 text-primary"
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth="1.5"
  >
    <path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72 12.84 12.84 0 0 0 .7 2.81 2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45 12.84 12.84 0 0 0 2.81.7A2 2 0 0 1 22 16.92z" />
  </svg>

  <a
    href="tel:+905347795238"
    className="text-primary-foreground/70 text-sm hover:text-primary transition-colors"
  >
    +90 534 779 5238
  </a>
</li>
           <li className="flex items-center gap-3">
  <svg
    className="w-5 h-5 text-primary"
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth="1.5"
  >
    <path d="M4 4h16c1.1 0 2 .9 2 2v12c0 1.1-.9 2-2 2H4c-1.1 0-2-.9-2-2V6c0-1.1.9-2 2-2z" />
    <polyline points="22,6 12,13 2,6" />
  </svg>

  <a
    href="mailto:info@incitozu.com"
    className="text-primary-foreground/70 text-sm hover:text-primary transition-colors"
  >
    info@incitozu.com
  </a>
</li>
            </ul>
          </div>
        </div>
      </div>

      {/* Bottom Bar */}
      <div className="border-t border-primary-foreground/10">
        <div className="container mx-auto px-4 md:px-8 py-6">
          <div className="flex flex-col md:flex-row items-center justify-between gap-4">
            <p className="text-primary-foreground/50 text-sm">
              &copy; 2024 İncitozu. Tüm hakları saklıdır.
            </p>
            <div className="flex items-center gap-6">
              <Link href="/gizlilik" className="text-primary-foreground/50 text-sm hover:text-primary transition-colors">
                Gizlilik Politikası
              </Link>
              <Link href="/kullanim-sartlari" className="text-primary-foreground/50 text-sm hover:text-primary transition-colors">
                Kullanım Şartları
              </Link>
            </div>
          </div>
        </div>
      </div>
    </footer>
  )
}

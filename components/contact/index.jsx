'use client'

import { useEffect, useRef, useState } from 'react'
import { Instagram, Facebook, Twitter, Youtube } from 'lucide-react'
const contactInfo = [
  {
    icon: (
      <svg className="w-6 h-6" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
        <path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0 1 18 0z" />
        <circle cx="12" cy="10" r="3" />
      </svg>
    ),
    title: 'Adres',
    info: 'Kavaklı, İstabul Cd. No:66 D13, 34000 Beylikdüzü/İstanbul',
  },
  {
  icon: (
    <svg className="w-6 h-6" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
      <path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72 12.84 12.84 0 0 0 .7 2.81 2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45 12.84 12.84 0 0 0 2.81.7A2 2 0 0 1 22 16.92z" />
    </svg>
  ),
  title: 'Telefon',
  info: (
    <a
      href="tel:+905347795238"
      className="text-muted-foreground hover:text-primary transition-colors"
    >
      +90 534 779 5238
    </a>
  ),
},
  {
    icon: (
      <svg className="w-6 h-6" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
        <path d="M4 4h16c1.1 0 2 .9 2 2v12c0 1.1-.9 2-2 2H4c-1.1 0-2-.9-2-2V6c0-1.1.9-2 2-2z" />
        <polyline points="22,6 12,13 2,6" />
      </svg>
    ),
    title: 'E-posta',
    info: 'info@incitozu.com',
    subInfo: 'destek@incitozu.com',
  },
  {
    icon: (
      <svg className="w-6 h-6" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
        <circle cx="12" cy="12" r="10" />
        <polyline points="12 6 12 12 16 14" />
      </svg>
    ),
    title: 'Çalışma Saatleri',
    info: 'Pazartesi - Cumartesi',
    subInfo: '09:00 - 19:00',
  },
]

export default function Contact() {
  const sectionRef = useRef(null)
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    eventType: '',
    date: '',
    message: '',
  })
  const [isSubmitting, setIsSubmitting] = useState(false)
  const [isSubmitted, setIsSubmitted] = useState(false)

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

  const handleSubmit = async (e) => {
    e.preventDefault()
    setIsSubmitting(true)
    
    // Simulate form submission
    await new Promise(resolve => setTimeout(resolve, 1500))
    
    setIsSubmitting(false)
    setIsSubmitted(true)
    setFormData({
      name: '',
      email: '',
      phone: '',
      eventType: '',
      date: '',
      message: '',
    })

    setTimeout(() => setIsSubmitted(false), 5000)
  }

  const handleChange = (e) => {
    setFormData(prev => ({
      ...prev,
      [e.target.name]: e.target.value
    }))
  }

  return (
    <section id="contact" ref={sectionRef} className="py-24 md:py-32 bg-background">
      <div className="container mx-auto px-4 md:px-8">
        {/* Section Header */}
        <div className="text-center mb-16 md:mb-20">
          <span className="text-primary text-sm tracking-[0.3em] uppercase animate-on-scroll opacity-0">
            İletişim
          </span>
          <h2 className="text-3xl md:text-5xl font-serif text-foreground mt-4 mb-6 animate-on-scroll opacity-0">
            Bizimle İletişime Geçin
          </h2>
          <p className="text-muted-foreground max-w-2xl mx-auto animate-on-scroll opacity-0">
            Hayalinizdeki organizasyon için ilk adımı atın. Size en kısa sürede dönüş yapacağız.
          </p>
          <div className="w-16 h-px bg-primary mx-auto mt-6 animate-on-scroll opacity-0" />
        </div>

        <div className="grid lg:grid-cols-2 gap-12 lg:gap-20">
          {/* Contact Info */}
          <div className="space-y-8">
            <div className="animate-on-scroll opacity-0">
              <h3 className="text-2xl font-serif text-foreground mb-6">
                İletişim Bilgilerimiz
              </h3>
              <p className="text-muted-foreground leading-relaxed mb-8">
                Sorularınız veya özel talepleriniz için bizimle iletişime geçebilirsiniz. 
                Uzman ekibimiz size en kısa sürede yardımcı olacaktır.
              </p>
            </div>

            <div className="grid sm:grid-cols-2 gap-6">
              {contactInfo.map((item, index) => (
                <div 
                  key={index}
                  className="animate-on-scroll opacity-0 p-6 bg-secondary border border-border hover:border-primary/50 transition-all duration-300"
                  style={{ animationDelay: `${index * 100}ms` }}
                >
                  <div className="text-primary mb-4">{item.icon}</div>
                  <h4 className="text-foreground font-medium mb-2">{item.title}</h4>
                  <p className="text-muted-foreground text-sm">{item.info}</p>
                  <p className="text-muted-foreground text-sm">{item.subInfo}</p>
                </div>
              ))}
            </div>

            {/* Social Links */}
           <div className="animate-on-scroll opacity-0 pt-6">
  <h4 className="text-foreground font-medium mb-4">Sosyal Medya</h4>

  <div className="flex gap-4">
    <a
      href="https://instagram.com/incitozu"
      target="_blank"
      rel="noopener noreferrer"
      className="w-10 h-10 flex items-center justify-center border border-border hover:border-primary hover:text-primary transition-all duration-300"
    >
      <Instagram className="w-5 h-5" />
    </a>

    <a
      href="https://facebook.com/incitozu"
      target="_blank"
      rel="noopener noreferrer"
      className="w-10 h-10 flex items-center justify-center border border-border hover:border-primary hover:text-primary transition-all duration-300"
    >
      <Facebook className="w-5 h-5" />
    </a>

    <a
      href="https://twitter.com/incitozu"
      target="_blank"
      rel="noopener noreferrer"
      className="w-10 h-10 flex items-center justify-center border border-border hover:border-primary hover:text-primary transition-all duration-300"
    >
      <Twitter className="w-5 h-5" />
    </a>

    <a
      href="https://youtube.com/incitozu"
      target="_blank"
      rel="noopener noreferrer"
      className="w-10 h-10 flex items-center justify-center border border-border hover:border-primary hover:text-primary transition-all duration-300"
    >
      <Youtube className="w-5 h-5" />
    </a>
  </div>
</div>
          </div>

          {/* Contact Form */}
          <div className="animate-on-scroll opacity-0">
            <div className="bg-secondary p-8 lg:p-10 border border-border">
              <h3 className="text-2xl font-serif text-foreground mb-6">
                Teklif Formu
              </h3>

              {isSubmitted ? (
                <div className="text-center py-12">
                  <div className="w-16 h-16 mx-auto mb-4 rounded-full bg-primary/10 flex items-center justify-center">
                    <svg className="w-8 h-8 text-primary" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                      <polyline points="20 6 9 17 4 12" />
                    </svg>
                  </div>
                  <h4 className="text-xl font-serif text-foreground mb-2">Teşekkürler!</h4>
                  <p className="text-muted-foreground">Mesajınız başarıyla gönderildi. En kısa sürede size dönüş yapacağız.</p>
                </div>
              ) : (
                <form onSubmit={handleSubmit} className="space-y-6">
                  <div className="grid sm:grid-cols-2 gap-6">
                    <div>
                      <label className="block text-sm text-foreground mb-2">Ad Soyad *</label>
                      <input
                        type="text"
                        name="name"
                        value={formData.name}
                        onChange={handleChange}
                        required
                        className="w-full px-4 py-3 bg-background border border-border focus:border-primary outline-none transition-colors duration-300 text-foreground"
                        placeholder="Adınız Soyadınız"
                      />
                    </div>
                    <div>
                      <label className="block text-sm text-foreground mb-2">E-posta *</label>
                      <input
                        type="email"
                        name="email"
                        value={formData.email}
                        onChange={handleChange}
                        required
                        className="w-full px-4 py-3 bg-background border border-border focus:border-primary outline-none transition-colors duration-300 text-foreground"
                        placeholder="ornek@email.com"
                      />
                    </div>
                  </div>

                  <div className="grid sm:grid-cols-2 gap-6">
                    <div>
                      <label className="block text-sm text-foreground mb-2">Telefon *</label>
                      <input
                        type="tel"
                        name="phone"
                        value={formData.phone}
                        onChange={handleChange}
                        required
                        className="w-full px-4 py-3 bg-background border border-border focus:border-primary outline-none transition-colors duration-300 text-foreground"
                        placeholder="0532 123 45 67"
                      />
                    </div>
                    <div>
                      <label className="block text-sm text-foreground mb-2">Etkinlik Türü</label>
                      <select
                        name="eventType"
                        value={formData.eventType}
                        onChange={handleChange}
                        className="w-full px-4 py-3 bg-background border border-border focus:border-primary outline-none transition-colors duration-300 text-foreground"
                      >
                        <option value="">Seçiniz</option>
                        <option value="wedding">Düğün</option>
                        <option value="engagement">Nişan</option>
                        <option value="henna">Kına Gecesi</option>
                        <option value="birthday">Doğum Günü</option>
                        <option value="corporate">Kurumsal Etkinlik</option>
                        <option value="other">Diğer</option>
                      </select>
                    </div>
                  </div>

                  <div>
                    <label className="block text-sm text-foreground mb-2">Tahmini Tarih</label>
                    <input
                      type="date"
                      name="date"
                      value={formData.date}
                      onChange={handleChange}
                      className="w-full px-4 py-3 bg-background border border-border focus:border-primary outline-none transition-colors duration-300 text-foreground"
                    />
                  </div>

                  <div>
                    <label className="block text-sm text-foreground mb-2">Mesajınız *</label>
                    <textarea
                      name="message"
                      value={formData.message}
                      onChange={handleChange}
                      required
                      rows={5}
                      className="w-full px-4 py-3 bg-background border border-border focus:border-primary outline-none transition-colors duration-300 resize-none text-foreground"
                      placeholder="Etkinliğiniz hakkında detay verin..."
                    />
                  </div>

                  <button
                    type="submit"
                    disabled={isSubmitting}
                    className="w-full px-8 py-4 bg-primary text-primary-foreground text-sm tracking-wider uppercase hover:bg-primary/90 transition-all duration-300 disabled:opacity-50 disabled:cursor-not-allowed"
                  >
                    {isSubmitting ? 'Gönderiliyor...' : 'Teklif İste'}
                  </button>
                </form>
              )}
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}

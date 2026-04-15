import { Montserrat } from 'next/font/google'
import { Analytics } from '@vercel/analytics/next'
import './globals.css'

const montserrat = Montserrat({
  subsets: ['latin'],
  variable: '--font-montserrat',
  display: 'swap',
})

export const metadata = {
  title: 'İncitozu | Organizasyon & Davet',
  description:
    'İncitozu - Hayalinizdeki organizasyonları gerçeğe dönüştürüyoruz. Düğün, nişan, kına, doğum günü ve kurumsal etkinlikler için profesyonel organizasyon hizmetleri.',
  keywords:
    'organizasyon, davet, düğün organizasyonu, etkinlik, kutlama, istanbul organizasyon',
}

export const viewport = {
  themeColor: '#a67c52',
  width: 'device-width',
  initialScale: 1,
}

export default function RootLayout({ children }) {
  return (
    <html lang="tr" className={`${montserrat.variable} bg-background`}>
      <body className="font-sans antialiased">
        {children}
        {process.env.NODE_ENV === 'production' && <Analytics />}
      </body>
    </html>
  )
}
'use client'

import { useState } from 'react'
import LoadingScreen from '@/components/loading-screen'
import Header from '@/components/header'
import Hero from '@/components/hero'
import About from '@/components/about'
import MissionVision from '@/components/mission-vision'
import Services from '@/components/services'
import Projects from '@/components/projects'
import Contact from '@/components/contact'
import Footer from '@/components/footer'

export default function Home() {
  const [isLoading, setIsLoading] = useState(true)

  return (
    <>
      {isLoading && <LoadingScreen onComplete={() => setIsLoading(false)} />}
      
      <main className={`transition-opacity duration-500 ${isLoading ? 'opacity-0' : 'opacity-100'}`}>
        <Header />
        <Hero />
        <About />
        <MissionVision />
        <Services />
        <Projects />
        <Contact />
        <Footer />
      </main>
    </>
  )
}

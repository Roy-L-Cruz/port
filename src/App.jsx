import { useEffect } from 'react'
import './App.css'
import Header from './components/Header'
import Hero from './components/Hero'
import About from './components/About'
import Skills from './components/Skills'
import Projects from './components/Projects'
import Contact from './components/Contact'
import Footer from './components/Footer'

function App() {
  useEffect(() => {
    const mobileMenuBtn = document.getElementById('mobile-menu-btn')
    const mobileMenu = document.getElementById('mobile-menu')
    const handleToggle = () => {
      mobileMenu && mobileMenu.classList.toggle('hidden')
    }
    mobileMenuBtn && mobileMenuBtn.addEventListener('click', handleToggle)

    const anchors = Array.from(document.querySelectorAll('a[href^="#"]'))
    const handleClick = (e) => {
      e.preventDefault()
      const href = e.currentTarget.getAttribute('href')
      const target = href ? document.querySelector(href) : null
      if (target) {
        target.scrollIntoView({ behavior: 'smooth', block: 'start' })
        mobileMenu && mobileMenu.classList.add('hidden')
      }
    }
    anchors.forEach((a) => a.addEventListener('click', handleClick))

    const skillCards = Array.from(document.querySelectorAll('.skill-card'))
    skillCards.forEach((card, index) => {
      card.style.animationDelay = `${index * 0.1}s`
    })

    return () => {
      mobileMenuBtn && mobileMenuBtn.removeEventListener('click', handleToggle)
      anchors.forEach((a) => a.removeEventListener('click', handleClick))
    }
  }, [])

  return (
    <div className="bg-gray-50 text-gray-800">
      <Header />
      <Hero />
      <About />
      <Skills />
      <Projects />
      <Contact />
      <Footer />
    </div>
  )
}

export default App



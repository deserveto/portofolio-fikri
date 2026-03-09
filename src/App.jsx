import { useEffect, useState } from 'react'
import About from './components/About'
import Badges from './components/Badges'
import Experience from './components/Experience'
import Footer from './components/Footer'
import Hero from './components/Hero'
import Navbar from './components/Navbar'
import Projects from './components/Projects'
import Skills from './components/Skills'
import { themeConfig } from './data/config'

const isValidPalette = (palette) =>
  Object.prototype.hasOwnProperty.call(themeConfig.palettes, palette)

function App() {
  const [themePalette, setThemePalette] = useState(() => {
    const storedPalette = localStorage.getItem(themeConfig.localStorageKeys.palette)
    return isValidPalette(storedPalette) ? storedPalette : themeConfig.defaultPalette
  })

  useEffect(() => {
    const nodes = document.querySelectorAll('[data-reveal]')
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add('is-visible')
            observer.unobserve(entry.target)
          }
        })
      },
      { threshold: 0.16 },
    )

    nodes.forEach((node) => observer.observe(node))

    return () => observer.disconnect()
  }, [])

  useEffect(() => {
    localStorage.setItem(themeConfig.localStorageKeys.palette, themePalette)
  }, [themePalette])

  useEffect(() => {
    const root = document.documentElement
    const palette = themeConfig.palettes[themePalette] ?? themeConfig.palettes[themeConfig.defaultPalette]

    root.dataset.themePalette = themePalette
    root.style.setProperty('--line', palette.line)
    root.style.setProperty('--muted', palette.muted)
    root.style.setProperty('--shadow-color', palette.shadow)
    root.style.setProperty('--shadow', `4px 4px 0 0 ${palette.shadow}`)
  }, [themePalette])

  return (
    <div className="app-shell">
      <Navbar
        themePalette={themePalette}
        onThemePaletteChange={setThemePalette}
      />
      <main>
        <Hero />
        <About />
        <Projects />
        <Skills />
        <Experience />
        <Badges />
      </main>
      <Footer />
    </div>
  )
}

export default App

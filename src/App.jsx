import { useState, useEffect } from 'react'
import { Analytics } from '@vercel/analytics/react'
import Landing from './components/Landing'
import YoshiSelect from './components/YoshiSelect'
import SectionPage from './components/SectionPage'
import About from './components/About'
import Projects from './components/Projects'
import Skills from './components/Skills'
import Experience from './components/Experience'
import Special from './components/Special'
import { preloadGallery } from './gallery'
import MusicWidget from './components/MusicWidget'

const yoshis = [
  // accent = the page's single highlight colour, taken from its Yoshi
  { id: 'about',      img: '/greenyoshi.png',   label: 'About',      accent: '#16a34a' },
  { id: 'projects',   img: '/blueyoshi.png',    label: 'Projects',   shiny: true, accent: '#2563eb' },
  { id: 'experience', img: '/redyoshi.png',     label: 'Experience', title: 'Experience & Awards', accent: '#dc2626' },
  { id: 'skills',     img: '/orangeyoshi.png',  label: 'Skills',     accent: '#ea580c' },
  { id: 'special',    img: '/specialyoshi.png', label: '???',        shiny: true, accent: '#16a34a' },
]

const THEMES = [
  { id: 'main',     name: "Yoshi's Story - Main Theme",     src: '/bg-main.mp3'     },
  { id: 'ending',   name: "Yoshi's Story - Ending Theme",   src: '/bg-ending.mp3'   },
  { id: 'flower',   name: "Yoshi's Island - Flower Garden", src: '/bg-flower.mp3'   },
  { id: 'athletic', name: "Yoshi's Island - Athletic",      src: '/bg-athletic.mp3' },
]

export default function App() {
  const [view, setView]           = useState('landing')
  const [fading, setFading]       = useState(false)
  const [selectKey, setSelectKey] = useState(0)
  const [selectedTheme, setSelectedTheme] = useState(
    () => THEMES[Math.floor(Math.random() * THEMES.length)]
  )

  // Warm the ??? photos once the visitor reaches the Yoshi select screen.
  useEffect(() => {
    if (view === 'select') preloadGallery()
  }, [view])

  function goTo(target) {
    setFading(true)
    setTimeout(() => {
      setView(target)
      setFading(false)
      if (target === 'select') setSelectKey(k => k + 1)
    }, 300)
  }

  function onFatYoshiDone() {
    setView('select')
    setSelectKey(k => k + 1)
  }

  const isSection    = !['landing', 'select'].includes(view)
  const currentYoshi = isSection ? yoshis.find(y => y.id === view) : null

  return (
    <div className={`min-h-screen bg-white transition-opacity duration-300 ${fading ? 'opacity-0' : 'opacity-100'}`}>
      {view === 'landing' && <Landing onDone={onFatYoshiDone} />}

      {view === 'select' && (
        <YoshiSelect
          key={selectKey}
          yoshis={yoshis}
          onSelect={id => goTo(id)}
          onBack={() => goTo('landing')}
        />
      )}

      {isSection && currentYoshi && (
        <SectionPage yoshi={currentYoshi} onBack={() => goTo('select')}>
          {view === 'about'      && <About />}
          {view === 'projects'   && <Projects />}
          {view === 'skills'     && <Skills />}
          {view === 'experience' && <Experience />}
          {view === 'special'    && (
            <Special
              themes={THEMES}
              selectedTheme={selectedTheme}
              setSelectedTheme={setSelectedTheme}
            />
          )}
        </SectionPage>
      )}

      <MusicWidget themes={THEMES} theme={selectedTheme} setTheme={setSelectedTheme} />
      <Analytics />
    </div>
  )
}

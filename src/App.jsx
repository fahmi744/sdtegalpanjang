import { useState, useEffect } from 'react'
import MainMenu from './MainMenu'
import DuelGame from './DuelGame'
import Settings from './Settings'
import { getQuestions } from './questions'

function App() {
  const [currentView, setCurrentView] = useState('menu')
  const [preloadedQuestions, setPreloadedQuestions] = useState(null)

  useEffect(() => {
    let mounted = true
    const init = async () => {
      try {
        const q = await getQuestions()
        if (!mounted) return
        setPreloadedQuestions(q)
        localStorage.setItem('preloadedQuestions', JSON.stringify(q))
      } catch (e) {
        const saved = localStorage.getItem('preloadedQuestions')
        if (saved) setPreloadedQuestions(JSON.parse(saved))
      }
    }

    const saved = localStorage.getItem('preloadedQuestions')
    if (saved) setPreloadedQuestions(JSON.parse(saved))
    init()
    return () => { mounted = false }
  }, [])

  return (
    <>
      {currentView === 'menu' && <MainMenu onStartDuel={() => setCurrentView('duel')} onOpenSettings={() => setCurrentView('settings')} />}
      {currentView === 'duel' && <DuelGame onBack={() => setCurrentView('menu')} initialQuestions={preloadedQuestions} />}
      {currentView === 'settings' && <Settings onBack={() => setCurrentView('menu')} />}
    </>
  )
}

export default App

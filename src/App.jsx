import { useState } from 'react'
import MainMenu from './MainMenu'
import DuelGame from './DuelGame'
import Settings from './Settings'

function App() {
  const [currentView, setCurrentView] = useState('menu')

  return (
    <>
      {currentView === 'menu' && <MainMenu onStartDuel={() => setCurrentView('duel')} onOpenSettings={() => setCurrentView('settings')} />}
      {currentView === 'duel' && <DuelGame onBack={() => setCurrentView('menu')} />}
      {currentView === 'settings' && <Settings onBack={() => setCurrentView('menu')} />}
    </>
  )
}

export default App

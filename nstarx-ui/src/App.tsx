import { useState } from 'react'
import { Shell } from './components/layout/Shell'
import { PresentationPage } from './components/presentation/PresentationPage'
import './index.css'

type View = 'presentation' | 'dashboard'

function App() {
  const [view, setView] = useState<View>('presentation')

  if (view === 'dashboard') {
    return (
      <div className="relative">
        {/* Back to presentation button */}
        <button
          onClick={() => setView('presentation')}
          className="fixed top-4 right-4 z-50 px-4 py-2 bg-neutral-light hover:bg-neutral-bg text-text-secondary hover:text-text-primary text-sm font-medium rounded-lg border border-border transition-colors"
        >
          ← Back to Website
        </button>
        <Shell />
      </div>
    )
  }

  return <PresentationPage onLaunchDemo={() => setView('dashboard')} />
}

export default App

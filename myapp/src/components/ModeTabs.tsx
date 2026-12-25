import type { GameMode } from '../types'

interface ModeTabsProps {
  mode: GameMode
  onChange: (mode: GameMode) => void
}

const tabs: { mode: GameMode; label: string }[] = [
  { mode: 'two-player', label: 'Two Player' },
  { mode: 'one-player', label: 'One Player' },
]

function ModeTabs({ mode, onChange }: ModeTabsProps) {
  return (
    <nav className="tabs">
      {tabs.map((tab) => (
        <button
          key={tab.mode}
          type="button"
          className={tab.mode === mode ? 'tab tab-active' : 'tab'}
          aria-pressed={tab.mode === mode}
          onClick={() => onChange(tab.mode)}
        >
          {tab.label}
        </button>
      ))}
    </nav>
  )
}

export default ModeTabs

import { useRef, useState, useEffect } from 'react'
import './App.css'
import Header from './components/Header'
import ParticleCloud from './components/ParticleCloud'
import FilterBar from './components/FilterBar'
import BriefInput from './components/BriefInput'
import PersonaCard from './components/PersonaCard'
import JourneyMap from './components/JourneyMap'

function getInitialMode() {
  const saved = localStorage.getItem('persona-engine-mode')
  if (saved === 'light' || saved === 'dark') return saved
  return 'dark'
}

export default function App() {
  const [personas, setPersonas] = useState([])
  const [loading, setLoading] = useState(false)
  const [activeFilters, setActiveFilters] = useState(new Set())
  const [selectedPersona, setSelectedPersona] = useState(null)
  const [mode, setMode] = useState(getInitialMode)
  const fitRef = useRef(null)

  useEffect(() => {
    document.documentElement.className = mode
    localStorage.setItem('persona-engine-mode', mode)
  }, [mode])

  function toggleMode() {
    setMode((m) => (m === 'dark' ? 'light' : 'dark'))
  }

  async function handleGenerate(brief, count) {
    setLoading(true)
    setSelectedPersona(null)
    try {
      const res = await fetch('/api/personas/generate', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ brief, count }),
      })
      if (!res.ok) throw new Error(await res.text())
      const data = await res.json()
      setPersonas(data)
      setActiveFilters(new Set())
    } catch (err) {
      console.error('Generate failed:', err)
    } finally {
      setLoading(false)
    }
  }

  const visiblePersonas =
    activeFilters.size === 0
      ? personas
      : personas.filter((p) => activeFilters.has(p.satisfaction_state))

  return (
    <div id="app">
      <Header mode={mode} onToggleMode={toggleMode} />

      <div id="canvas-section">
        <ParticleCloud
          personas={visiblePersonas}
          onSelect={setSelectedPersona}
          selectedId={selectedPersona?.id}
          fitRef={fitRef}
          mode={mode}
        />
        {personas.length > 0 && (
          <>
            <FilterBar activeFilters={activeFilters} onChange={setActiveFilters} />
            <button
              onClick={() => fitRef.current?.()}
              title="전체 보기"
              style={{
                position: 'absolute',
                top: '16px',
                right: '16px',
                zIndex: 100,
                padding: '8px 16px',
                background: 'var(--surface)',
                border: '1px solid var(--border)',
                borderRadius: 0,
                color: 'var(--text-secondary)',
                fontSize: '11px',
                fontWeight: 500,
                fontFamily: "'Inter', sans-serif",
                letterSpacing: '0.05em',
                textTransform: 'uppercase',
                cursor: 'pointer',
                transition: 'color 0.15s',
              }}
              onMouseEnter={(e) => { e.target.style.color = 'var(--text)' }}
              onMouseLeave={(e) => { e.target.style.color = 'var(--text-secondary)' }}
            >
              전체 보기
            </button>
          </>
        )}
      </div>

      <BriefInput onGenerate={handleGenerate} loading={loading} />

      <JourneyMap personas={visiblePersonas} selectedPersona={selectedPersona} />

      {/* dim overlay behind PersonaCard */}
      {selectedPersona && (
        <div
          onClick={() => setSelectedPersona(null)}
          style={{
            position: 'fixed', inset: 0, zIndex: 199,
            background: 'rgba(0,0,0,0.35)',
            transition: 'opacity 0.3s',
          }}
        />
      )}

      <PersonaCard
        persona={selectedPersona}
        onClose={() => setSelectedPersona(null)}
      />
    </div>
  )
}

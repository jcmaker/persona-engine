const FILTERS = [
  { key: 'satisfied',   label: '만족',   color: '#4ade80' },
  { key: 'neutral',     label: '중립',   color: '#facc15' },
  { key: 'unsatisfied', label: '불만족', color: '#f87171' },
]

function btnStyle(active, color, isFirst, isLast) {
  return {
    padding: '8px 16px',
    border: 'none',
    borderRight: isLast ? 'none' : '1px solid var(--border)',
    borderRadius: 0,
    background: 'transparent',
    color: active ? 'var(--text)' : 'var(--text-secondary)',
    fontSize: '11px',
    fontWeight: 500,
    fontFamily: "'Inter', sans-serif",
    letterSpacing: '0.05em',
    cursor: 'pointer',
    transition: 'color 0.15s',
    display: 'flex',
    alignItems: 'center',
    gap: '6px',
  }
}

export default function FilterBar({ activeFilters, onChange }) {
  function toggle(key) {
    const next = new Set(activeFilters)
    if (next.has(key)) next.delete(key)
    else next.add(key)
    onChange(next)
  }

  return (
    <div style={{
      position: 'absolute',
      bottom: '24px',
      left: '50%',
      transform: 'translateX(-50%)',
      zIndex: 100,
      display: 'flex',
      background: 'var(--surface)',
      border: '1px solid var(--border)',
      borderRadius: '24px',
      overflow: 'hidden',
    }}>
      {FILTERS.map(({ key, label, color }, i) => (
        <button
          key={key}
          style={btnStyle(activeFilters.has(key), color, i === 0, i === FILTERS.length - 1)}
          onClick={() => toggle(key)}
        >
          {activeFilters.has(key) && (
            <span style={{
              width: '6px', height: '6px', borderRadius: '50%',
              background: color, flexShrink: 0,
            }} />
          )}
          {label}
        </button>
      ))}
    </div>
  )
}

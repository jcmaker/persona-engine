export default function Header({ mode, onToggleMode }) {
  return (
    <header style={{
      height: '48px',
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'space-between',
      padding: '0 24px',
      borderBottom: '1px solid var(--border)',
      background: 'var(--bg)',
      flexShrink: 0,
    }}>
      <span style={{
        fontSize: '11px',
        fontWeight: 500,
        letterSpacing: '0.12em',
        textTransform: 'uppercase',
        color: 'var(--text)',
      }}>
        PERSONA ENGINE
      </span>
      <div style={{ display: 'flex', alignItems: 'center', gap: '16px' }}>
        <button
          onClick={onToggleMode}
          title={mode === 'dark' ? '라이트 모드' : '다크 모드'}
          style={{
            background: 'none',
            border: 'none',
            cursor: 'pointer',
            fontSize: '14px',
            padding: '4px',
            lineHeight: 1,
            color: 'var(--text-secondary)',
            transition: 'color 0.15s',
          }}
          onMouseEnter={(e) => { e.target.style.color = 'var(--text)' }}
          onMouseLeave={(e) => { e.target.style.color = 'var(--text-secondary)' }}
        >
          {mode === 'dark' ? '☀️' : '🌙'}
        </button>
        <span style={{ fontSize: '11px', color: 'var(--text-secondary)' }}>
          made by{' '}
          <a
            className="credit-link"
            href="https://justincho.dev"
            target="_blank"
            rel="noopener noreferrer"
          >
            조준형 Justin
          </a>
        </span>
      </div>
    </header>
  )
}

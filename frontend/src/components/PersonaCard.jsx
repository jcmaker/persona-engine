const COLORS = {
  satisfied: '#4ade80',
  neutral: '#facc15',
  unsatisfied: '#f87171',
}

const KO = {
  satisfied: '만족',
  neutral: '중립',
  unsatisfied: '불만족',
}

const TRAIT_LABELS = {
  tech_savviness: '기술 친숙도',
  risk_tolerance: '위험 감수도',
  social_influence: '사회적 영향력',
  price_sensitivity: '가격 민감도',
  trend_adoption: '트렌드 수용도',
}

export default function PersonaCard({ persona, onClose }) {
  const visible = !!persona
  const c = persona ? COLORS[persona.satisfaction_state] : null

  return (
    <div style={{
      position: 'fixed',
      top: 0,
      right: 0,
      bottom: 0,
      width: '320px',
      zIndex: 200,
      background: 'var(--surface)',
      borderLeft: '1px solid var(--border)',
      overflowY: 'auto',
      transform: visible ? 'translateX(0)' : 'translateX(100%)',
      transition: 'transform 0.25s ease',
      padding: '24px',
    }}>
      {persona && (
        <>
          {/* Close */}
          <button
            onClick={onClose}
            aria-label="닫기"
            style={{
              position: 'absolute', top: '16px', right: '16px',
              background: 'none', border: 'none',
              color: 'var(--text-secondary)', fontSize: '16px',
              cursor: 'pointer', lineHeight: 1,
              padding: '4px',
            }}
          >
            ×
          </button>

          {/* Header with badge */}
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', marginBottom: '8px' }}>
            <div style={{ fontSize: '15px', fontWeight: 500, color: 'var(--text)', paddingRight: '32px' }}>
              {persona.name}
            </div>
            <div style={{
              display: 'flex', alignItems: 'center', gap: '4px',
              fontSize: '11px', color: c, flexShrink: 0,
            }}>
              <span style={{ width: '6px', height: '6px', borderRadius: '50%', background: c }} />
              {KO[persona.satisfaction_state]}
            </div>
          </div>

          <div style={{ fontSize: '11px', color: 'var(--text-secondary)', marginBottom: '24px', lineHeight: '1.8' }}>
            {persona.age}세 · {persona.location} · {persona.occupation}
            <br />
            {persona.income_range} · {persona.education}
          </div>

          {/* Traits */}
          <div style={sectionLabel}>특성</div>
          {Object.entries(persona.traits).map(([key, value]) => (
            <div key={key} style={{ marginBottom: '12px' }}>
              <div style={{
                display: 'flex', justifyContent: 'space-between',
                fontSize: '11px', color: 'var(--text-secondary)', marginBottom: '4px',
                letterSpacing: '0.05em', textTransform: 'uppercase',
              }}>
                <span>{TRAIT_LABELS[key] ?? key}</span>
                <span>{Math.round(value * 100)}%</span>
              </div>
              <div style={{ height: '2px', background: 'var(--border)' }}>
                <div style={{
                  height: '2px', background: 'var(--text)',
                  width: `${Math.round(value * 100)}%`,
                  transition: 'width 0.6s ease',
                }} />
              </div>
            </div>
          ))}

          {/* Sections */}
          <div style={sectionLabel}>행동 패턴</div>
          {persona.behaviors.map((b, i) => (
            <div key={i} style={listItem}>{b}</div>
          ))}

          <div style={sectionLabel}>페인 포인트</div>
          {persona.pain_points.map((p, i) => (
            <div key={i} style={listItem}>{p}</div>
          ))}

          <div style={sectionLabel}>기대 / 목표</div>
          {persona.goals.map((g, i) => (
            <div key={i} style={listItem}>{g}</div>
          ))}
        </>
      )}
    </div>
  )
}

const sectionLabel = {
  fontSize: '11px',
  fontWeight: 500,
  letterSpacing: '0.05em',
  textTransform: 'uppercase',
  color: 'var(--text-secondary)',
  marginBottom: '8px',
  marginTop: '24px',
}

const listItem = {
  fontSize: '12px',
  color: 'var(--text)',
  lineHeight: '1.5',
  padding: '8px 0',
  borderBottom: '1px solid var(--border)',
}

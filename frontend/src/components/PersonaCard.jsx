/* eslint-disable react/prop-types */
const ACCENT = '#c0392b'
const ACCENT_LIGHT = 'rgba(192,57,43,0.12)'

const STATE_LABEL = { satisfied: '만족', neutral: '중립', unsatisfied: '불만족' }
const STATE_COLOR = { satisfied: '#27ae60', neutral: '#f39c12', unsatisfied: '#c0392b' }

/* bipolar slider labels */
const TRAIT_POLES = {
  tech_savviness:    { lo: '저기술', hi: '고기술' },
  risk_tolerance:    { lo: '안정 추구', hi: '위험 감수' },
  social_influence:  { lo: '내향적', hi: '외향적' },
  price_sensitivity: { lo: '가격 민감', hi: '가격 무관심' },
  trend_adoption:    { lo: '전통 지향', hi: '트렌드 추구' },
}

/* motivation bar labels */
const MOTIVATION_LABELS = {
  tech_savviness:    '기술 친숙도',
  risk_tolerance:    '도전 의지',
  social_influence:  '사회적 영향력',
  price_sensitivity: '가격 민감도',
  trend_adoption:    '트렌드 수용',
}

/* derive archetype from traits */
function archetype(traits) {
  const { tech_savviness, risk_tolerance, social_influence, trend_adoption } = traits
  const score = tech_savviness + risk_tolerance + social_influence + trend_adoption
  if (score > 3.0) return '얼리 어답터'
  if (tech_savviness > 0.6) return '테크 파워유저'
  if (social_influence > 0.6) return '인플루언서'
  if (risk_tolerance < 0.35) return '신중한 소비자'
  return '실용주의자'
}

/* deterministic avatar background from name */
function avatarGradient(name) {
  const palettes = [
    ['#f7971e', '#ffd200'],
    ['#ee0979', '#ff6a00'],
    ['#4776e6', '#8e54e9'],
    ['#11998e', '#38ef7d'],
    ['#f953c6', '#b91d73'],
    ['#fc4a1a', '#f7b733'],
    ['#1a1a2e', '#16213e'],
    ['#2980b9', '#6dd5fa'],
  ]
  let h = 0
  for (let i = 0; i < name.length; i++) h = (h * 31 + name.charCodeAt(i)) & 0xffffff
  const [a, b] = palettes[h % palettes.length]
  return `linear-gradient(135deg, ${a}, ${b})`
}

function Avatar({ name, size = 100 }) {
  const initials = name
    .split(' ')
    .slice(0, 2)
    .map((w) => w[0])
    .join('')
  return (
    <div style={{
      width: size, height: size, borderRadius: '50%',
      background: avatarGradient(name),
      display: 'flex', alignItems: 'center', justifyContent: 'center',
      fontSize: size * 0.34, fontWeight: 700, color: '#fff',
      flexShrink: 0,
      boxShadow: '0 4px 20px rgba(0,0,0,0.18)',
      letterSpacing: '0.02em',
    }}>
      {initials}
    </div>
  )
}

function MotivationBar({ label, value }) {
  return (
    <div style={{ marginBottom: 10 }}>
      <div style={{ fontSize: 12, color: 'var(--text-secondary)', marginBottom: 4 }}>{label}</div>
      <div style={{ height: 8, borderRadius: 4, background: ACCENT_LIGHT, overflow: 'hidden' }}>
        <div style={{
          height: '100%', borderRadius: 4,
          width: `${Math.round(value * 100)}%`,
          background: ACCENT,
          transition: 'width 0.7s ease',
        }} />
      </div>
    </div>
  )
}

function BipolarSlider({ lo, hi, value }) {
  const pct = Math.round(value * 100)
  return (
    <div style={{ marginBottom: 14 }}>
      <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: 11, color: 'var(--text-secondary)', marginBottom: 5 }}>
        <span>{lo}</span><span>{hi}</span>
      </div>
      <div style={{ position: 'relative', height: 6, borderRadius: 3, background: ACCENT_LIGHT }}>
        <div style={{
          position: 'absolute', left: `calc(${pct}% - 6px)`, top: '50%',
          transform: 'translateY(-50%)',
          width: 12, height: 12, borderRadius: 2,
          background: ACCENT,
          boxShadow: '0 1px 4px rgba(0,0,0,0.25)',
          transition: 'left 0.7s ease',
        }} />
      </div>
    </div>
  )
}

function Tag({ label }) {
  return (
    <span style={{
      display: 'inline-block',
      padding: '4px 10px', borderRadius: 4,
      background: ACCENT, color: '#fff',
      fontSize: 11, fontWeight: 500,
      letterSpacing: '0.02em',
      margin: '2px 3px',
    }}>
      {label}
    </span>
  )
}

function SectionCard({ children, style }) {
  return (
    <div style={{
      background: 'var(--surface)',
      border: '1px solid var(--border)',
      borderRadius: 8,
      padding: '18px 20px',
      ...style,
    }}>
      {children}
    </div>
  )
}

function SectionTitle({ children }) {
  return (
    <div style={{ fontSize: 15, fontWeight: 700, color: 'var(--text)', marginBottom: 12 }}>
      {children}
    </div>
  )
}

function Bullet({ text }) {
  return (
    <div style={{ display: 'flex', alignItems: 'flex-start', gap: 8, marginBottom: 7 }}>
      <span style={{ width: 7, height: 7, borderRadius: '50%', background: ACCENT, flexShrink: 0, marginTop: 5 }} />
      <span style={{ fontSize: 12.5, color: 'var(--text)', lineHeight: 1.55 }}>{text}</span>
    </div>
  )
}

export default function PersonaCard({ persona, onClose }) {
  const visible = !!persona

  return (
    <div
      style={{
        position: 'fixed',
        top: 0, right: 0, bottom: 0,
        width: '800px',
        zIndex: 200,
        background: 'var(--bg)',
        borderLeft: '1px solid var(--border)',
        overflowY: 'auto',
        transform: visible ? 'translateX(0)' : 'translateX(100%)',
        transition: 'transform 0.3s cubic-bezier(0.4,0,0.2,1)',
        boxShadow: '-8px 0 40px rgba(0,0,0,0.18)',
      }}
    >
      {persona && <CardContent persona={persona} onClose={onClose} />}
    </div>
  )
}

function CardContent({ persona, onClose }) {
  const arc = archetype(persona.traits)
  const stateColor = STATE_COLOR[persona.satisfaction_state]
  const stateLabel = STATE_LABEL[persona.satisfaction_state]

  /* derive a short "bio" from behaviors */
  const bio = persona.behaviors.join(' ') + ' ' +
    `${persona.occupation}으로서 ${persona.age}세에 ${persona.location}에 거주 중이며, ` +
    `${persona.income_range} 소득 수준을 유지하고 있습니다.`

  /* trait tags based on high values */
  const traitTags = Object.entries(persona.traits)
    .filter(([, v]) => v > 0.6)
    .map(([k]) => TRAIT_POLES[k]?.hi ?? k)

  return (
    <div style={{ padding: '28px 28px 40px' }}>

      {/* ── close ── */}
      <button
        onClick={onClose}
        aria-label="닫기"
        style={{
          position: 'absolute', top: 18, right: 18,
          background: 'none', border: 'none',
          color: 'var(--text-secondary)', fontSize: 20,
          cursor: 'pointer', lineHeight: 1, padding: 4,
          transition: 'color 0.15s',
        }}
        onMouseEnter={(e) => { e.currentTarget.style.color = 'var(--text)' }}
        onMouseLeave={(e) => { e.currentTarget.style.color = 'var(--text-secondary)' }}
      >
        ×
      </button>

      {/* ══ 3-column grid ══ */}
      <div style={{ display: 'grid', gridTemplateColumns: '220px 1fr 1fr', gap: 14 }}>

        {/* ── COL 1: Profile ── */}
        <div style={{ display: 'flex', flexDirection: 'column', gap: 12 }}>

          {/* avatar + name */}
          <SectionCard style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', textAlign: 'center', paddingTop: 28, paddingBottom: 22 }}>
            <Avatar name={persona.name} size={96} />
            <div style={{ marginTop: 16, fontSize: 17, fontWeight: 700, color: 'var(--text)' }}>
              {persona.name}
            </div>
            <div style={{ fontSize: 12, color: ACCENT, fontWeight: 500, marginTop: 3 }}>
              {persona.occupation}
            </div>
            {/* satisfaction badge */}
            <div style={{
              display: 'flex', alignItems: 'center', gap: 5,
              marginTop: 8, fontSize: 11, color: stateColor,
              background: `${stateColor}18`, borderRadius: 20,
              padding: '3px 10px', fontWeight: 600,
            }}>
              <span style={{ width: 6, height: 6, borderRadius: '50%', background: stateColor, flexShrink: 0 }} />
              {stateLabel}
            </div>

            {/* quote */}
            <div style={{
              marginTop: 14, fontSize: 12, color: 'var(--text-secondary)',
              fontStyle: 'italic', lineHeight: 1.6,
              borderTop: '1px solid var(--border)', paddingTop: 12, width: '100%',
            }}>
              <span style={{ color: ACCENT, fontWeight: 700, fontSize: 18, lineHeight: 1 }}>"</span>
              {persona.goals[0]}
              <span style={{ color: ACCENT, fontWeight: 700, fontSize: 18, lineHeight: 1 }}>"</span>
            </div>
          </SectionCard>

          {/* info box */}
          <SectionCard style={{ background: ACCENT_LIGHT, border: `1px solid rgba(192,57,43,0.18)` }}>
            <InfoRow label="나이" value={`${persona.age}세`} />
            <InfoRow label="거주지" value={persona.location} />
            <InfoRow label="수입" value={persona.income_range} />
            <InfoRow label="학력" value={persona.education} />
            <InfoRow label="유형" value={arc} last />
          </SectionCard>

          {/* trait tags */}
          {traitTags.length > 0 && (
            <div style={{ display: 'flex', flexWrap: 'wrap', gap: 0 }}>
              {traitTags.map((t) => <Tag key={t} label={t} />)}
            </div>
          )}
        </div>

        {/* ── COL 2: Bio + Personality ── */}
        <div style={{ display: 'flex', flexDirection: 'column', gap: 14 }}>

          <SectionCard>
            <SectionTitle>Bio</SectionTitle>
            <p style={{ fontSize: 12.5, color: 'var(--text)', lineHeight: 1.7, margin: 0 }}>
              {bio}
            </p>
          </SectionCard>

          <SectionCard>
            <SectionTitle>Personality</SectionTitle>
            {Object.entries(persona.traits).map(([key, value]) => (
              <BipolarSlider
                key={key}
                lo={TRAIT_POLES[key]?.lo ?? key}
                hi={TRAIT_POLES[key]?.hi ?? key}
                value={value}
              />
            ))}
          </SectionCard>

          <SectionCard>
            <SectionTitle>Goals</SectionTitle>
            {persona.goals.map((g, i) => <Bullet key={i} text={g} />)}
          </SectionCard>
        </div>

        {/* ── COL 3: Motivations + Frustrations ── */}
        <div style={{ display: 'flex', flexDirection: 'column', gap: 14 }}>

          <SectionCard>
            <SectionTitle>Motivations</SectionTitle>
            {Object.entries(persona.traits).map(([key, value]) => (
              <MotivationBar key={key} label={MOTIVATION_LABELS[key]} value={value} />
            ))}
          </SectionCard>

          <SectionCard>
            <SectionTitle>Frustrations</SectionTitle>
            {persona.pain_points.map((p, i) => <Bullet key={i} text={p} />)}
          </SectionCard>

          <SectionCard>
            <SectionTitle>행동 패턴</SectionTitle>
            {persona.behaviors.map((b, i) => <Bullet key={i} text={b} />)}
          </SectionCard>
        </div>
      </div>
    </div>
  )
}

function InfoRow({ label, value, last }) {
  return (
    <div style={{
      display: 'flex', justifyContent: 'space-between',
      fontSize: 12, color: 'var(--text)',
      paddingBottom: last ? 0 : 8,
      marginBottom: last ? 0 : 8,
      borderBottom: last ? 'none' : '1px solid rgba(192,57,43,0.15)',
      gap: 8,
    }}>
      <span style={{ fontWeight: 600, flexShrink: 0 }}>{label}</span>
      <span style={{ color: 'var(--text-secondary)', textAlign: 'right' }}>{value}</span>
    </div>
  )
}

import { STAGES, EMOTION_CURVES, buildJourneyData } from '../utils/journeyBuilder'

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

const COL_W = 200
const LABEL_W = 96
const CHART_H = 120
const PAD = 16
const SCORE_MIN = 2
const SCORE_MAX = 9

function scoreToY(score) {
  return PAD + ((SCORE_MAX - score) / (SCORE_MAX - SCORE_MIN)) * (CHART_H - PAD * 2)
}

// Convert points to a smooth cubic bezier path
function smoothPath(points) {
  if (points.length < 2) return ''
  let d = `M ${points[0][0]},${points[0][1]}`
  for (let i = 1; i < points.length; i++) {
    const cpx = (points[i - 1][0] + points[i][0]) / 2
    d += ` C ${cpx},${points[i - 1][1]} ${cpx},${points[i][1]} ${points[i][0]},${points[i][1]}`
  }
  return d
}

function EmotionCurve({ personas }) {
  const present = {
    satisfied: personas.some((p) => p.satisfaction_state === 'satisfied'),
    neutral: personas.some((p) => p.satisfaction_state === 'neutral'),
    unsatisfied: personas.some((p) => p.satisfaction_state === 'unsatisfied'),
  }
  const totalW = STAGES.length * COL_W

  return (
    <div style={{ borderBottom: '1px solid var(--border)' }}>
      <div style={{
        display: 'flex', alignItems: 'center',
        padding: '8px 16px', gap: '16px',
      }}>
        <span style={{
          fontSize: '11px', fontWeight: 500, letterSpacing: '0.05em',
          textTransform: 'uppercase', color: 'var(--text-secondary)',
        }}>
          감정 곡선
        </span>
        {Object.entries(KO).map(([key, label]) =>
          present[key] && (
            <span key={key} style={{
              display: 'flex', alignItems: 'center', gap: '4px',
              fontSize: '11px', color: COLORS[key],
            }}>
              <span style={{
                width: '16px', height: '1px', background: COLORS[key],
              }} />
              {label}
            </span>
          )
        )}
        <span style={{ marginLeft: 'auto', fontSize: '11px', color: 'var(--text-muted)' }}>
          매우 긍정 — 매우 부정
        </span>
      </div>

      <svg width={totalW + LABEL_W} height={CHART_H} style={{ display: 'block' }}>
        {/* Grid */}
        {[9, 7, 5, 3, 2].map((score) => (
          <line key={score}
            x1={LABEL_W} y1={scoreToY(score)}
            x2={totalW + LABEL_W} y2={scoreToY(score)}
            stroke="var(--border)" strokeDasharray="2 4"
          />
        ))}

        {/* Vertical stage lines */}
        {STAGES.map((_, i) => (
          <line key={i}
            x1={LABEL_W + i * COL_W} y1={0}
            x2={LABEL_W + i * COL_W} y2={CHART_H}
            stroke="var(--border)"
          />
        ))}

        {/* Curves */}
        {Object.entries(EMOTION_CURVES).map(([state, scores]) => {
          if (!present[state]) return null
          const color = COLORS[state]
          const points = scores.map((s, i) => [LABEL_W + i * COL_W + COL_W / 2, scoreToY(s)])
          return (
            <g key={state}>
              <path d={smoothPath(points)} fill="none" stroke={color} strokeWidth={1.5} opacity={0.8} />
              {points.map(([x, y], i) => (
                <circle key={i} cx={x} cy={y} r={2.5} fill={color} opacity={0.9} />
              ))}
            </g>
          )
        })}
      </svg>
    </div>
  )
}

const ROW_DEFS = [
  { key: 'behavior',    label: '행동',        borderColor: null },
  { key: 'emotion',     label: '감정',        borderColor: null,      isQuote: true },
  { key: 'painPoint',   label: '페인 포인트',  borderColor: '#f87171' },
  { key: 'expectation', label: '기대',         borderColor: '#4ade80' },
  { key: 'needs',       label: '니즈',         borderColor: '#facc15' },
]

function StageCard({ content, rowDef }) {
  const hasBorder = !!rowDef.borderColor
  return (
    <div style={{
      background: 'var(--surface)',
      border: '1px solid var(--border)',
      borderLeft: hasBorder ? `2px solid ${rowDef.borderColor}` : '1px solid var(--border)',
      borderRadius: '2px',
      padding: '12px',
      fontSize: '12px',
      lineHeight: '1.6',
      color: rowDef.isQuote ? 'var(--text-secondary)' : 'var(--text)',
      fontStyle: rowDef.isQuote ? 'italic' : 'normal',
      minHeight: '48px',
    }}>
      {rowDef.isQuote ? `"${content}"` : content || '—'}
    </div>
  )
}

export default function JourneyMap({ personas, selectedPersona }) {
  if (!personas.length) return null

  const journeyStages = selectedPersona ? buildJourneyData(selectedPersona) : null
  const c = selectedPersona ? COLORS[selectedPersona.satisfaction_state] : null
  const totalW = LABEL_W + STAGES.length * COL_W

  return (
    <div style={{
      borderTop: '1px solid var(--border)',
      background: 'var(--bg)',
      paddingBottom: '64px',
    }}>
      {/* Header */}
      <div style={{
        display: 'flex', alignItems: 'center', justifyContent: 'space-between',
        padding: '16px 24px',
        borderBottom: '1px solid var(--border)',
      }}>
        <div>
          <div style={{ fontSize: '15px', fontWeight: 500, color: 'var(--text)', marginBottom: '4px' }}>
            UX 여정 지도
          </div>
          <div style={{ fontSize: '11px', color: 'var(--text-secondary)' }}>
            {selectedPersona
              ? <><span style={{ color: c }}>{selectedPersona.name}</span> 의 여정</>
              : '페르소나를 클릭하여 상세 여정을 확인하세요'}
          </div>
        </div>
        {selectedPersona && (
          <div style={{
            display: 'flex', alignItems: 'center', gap: '4px',
            fontSize: '11px', color: c,
          }}>
            <span style={{ width: '6px', height: '6px', borderRadius: '50%', background: c }} />
            {KO[selectedPersona.satisfaction_state]}
          </div>
        )}
      </div>

      <div style={{ overflowX: 'auto' }}>
        <div style={{ minWidth: `${totalW}px` }}>
          <EmotionCurve personas={personas} />

          {/* Stage headers */}
          <div style={{
            display: 'grid',
            gridTemplateColumns: `${LABEL_W}px repeat(${STAGES.length}, ${COL_W}px)`,
            borderBottom: '1px solid var(--border)',
          }}>
            <div />
            {STAGES.map((stage, i) => (
              <div key={i} style={{
                padding: '8px 12px',
                fontSize: '11px',
                fontWeight: 500,
                letterSpacing: '0.05em',
                textTransform: 'uppercase',
                color: 'var(--text-secondary)',
                borderLeft: '1px solid var(--border)',
              }}>
                <span style={{ fontSize: '10px', color: 'var(--text-muted)', display: 'block', marginBottom: '2px' }}>
                  {String(i + 1).padStart(2, '0')}
                </span>
                {stage}
              </div>
            ))}
          </div>

          {/* Card rows */}
          {journeyStages ? (
            ROW_DEFS.map((rowDef) => (
              <div key={rowDef.key} style={{
                display: 'grid',
                gridTemplateColumns: `${LABEL_W}px repeat(${STAGES.length}, ${COL_W}px)`,
                borderBottom: '1px solid var(--line-color)',
              }}>
                <div style={{
                  padding: '12px',
                  fontSize: '11px',
                  fontWeight: 500,
                  letterSpacing: '0.05em',
                  textTransform: 'uppercase',
                  color: rowDef.borderColor || 'var(--text-secondary)',
                  display: 'flex',
                  alignItems: 'flex-start',
                }}>
                  {rowDef.label}
                </div>
                {journeyStages.map((stage, i) => (
                  <div key={i} style={{
                    padding: '8px',
                    borderLeft: '1px solid var(--line-color)',
                  }}>
                    <StageCard content={stage[rowDef.key]} rowDef={rowDef} />
                  </div>
                ))}
              </div>
            ))
          ) : (
            <div style={{
              display: 'flex', alignItems: 'center', justifyContent: 'center',
              height: '120px', color: 'var(--text-muted)', fontSize: '13px',
            }}>
              페르소나를 클릭하면 여정 카드가 표시됩니다
            </div>
          )}
        </div>
      </div>
    </div>
  )
}

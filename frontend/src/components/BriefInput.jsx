import { useState, useEffect } from 'react'

const AGE_OPTIONS = ['10대', '20대', '30대', '40대', '50대', '60대+']
const REGION_OPTIONS = ['한국', '일본', '미국', '유럽', '동남아', '기타']

const labelStyle = {
  fontSize: '11px',
  fontWeight: 500,
  letterSpacing: '0.05em',
  textTransform: 'uppercase',
  color: 'var(--text-secondary)',
  marginBottom: '8px',
  display: 'block',
}

const inputBase = {
  background: 'var(--surface)',
  border: '1px solid var(--border)',
  borderRadius: '4px',
  padding: '12px 16px',
  color: 'var(--text)',
  fontSize: '13px',
  fontFamily: "'Inter', sans-serif",
  lineHeight: '1.6',
  transition: 'border-color 0.2s',
  width: '100%',
}

function focusBorder(e) { e.target.style.borderColor = 'var(--text)' }
function blurBorder(e) { e.target.style.borderColor = 'var(--border)' }

function PillSelect({ options, selected, onToggle }) {
  return (
    <div style={{ display: 'flex', flexWrap: 'wrap', gap: '6px' }}>
      {options.map((opt) => {
        const active = selected.has(opt)
        return (
          <button
            key={opt}
            type="button"
            onClick={() => onToggle(opt)}
            style={{
              padding: '6px 14px',
              fontSize: '12px',
              fontFamily: "'Inter', sans-serif",
              border: '1px solid',
              borderColor: active ? 'var(--text)' : 'var(--border)',
              borderRadius: '20px',
              background: active ? 'var(--text)' : 'transparent',
              color: active ? 'var(--bg)' : 'var(--text-secondary)',
              cursor: 'pointer',
              transition: 'all 0.15s',
              lineHeight: 1,
            }}
          >
            {opt}
          </button>
        )
      })}
    </div>
  )
}

function TagInput({ tags, onChange, max = 6 }) {
  const [input, setInput] = useState('')

  function addTag(raw) {
    const tag = raw.trim()
    if (!tag || tags.includes(tag) || tags.length >= max) return
    onChange([...tags, tag])
  }

  function handleKeyDown(e) {
    if (e.key === 'Enter' || e.key === ',') {
      e.preventDefault()
      addTag(input)
      setInput('')
    } else if (e.key === 'Backspace' && !input && tags.length) {
      onChange(tags.slice(0, -1))
    }
  }

  return (
    <div
      style={{
        ...inputBase,
        display: 'flex',
        flexWrap: 'wrap',
        gap: '6px',
        padding: '8px 12px',
        minHeight: '42px',
        alignItems: 'center',
        cursor: 'text',
      }}
      onClick={(e) => e.currentTarget.querySelector('input')?.focus()}
    >
      {tags.map((tag) => (
        <span
          key={tag}
          style={{
            display: 'inline-flex',
            alignItems: 'center',
            gap: '4px',
            padding: '4px 10px',
            fontSize: '12px',
            background: 'var(--border)',
            color: 'var(--text)',
            borderRadius: '12px',
            lineHeight: 1,
          }}
        >
          {tag}
          <button
            type="button"
            onClick={(e) => { e.stopPropagation(); onChange(tags.filter((t) => t !== tag)) }}
            style={{
              background: 'none',
              border: 'none',
              color: 'var(--text-secondary)',
              cursor: 'pointer',
              fontSize: '14px',
              lineHeight: 1,
              padding: 0,
            }}
          >
            ×
          </button>
        </span>
      ))}
      <input
        value={input}
        onChange={(e) => setInput(e.target.value)}
        onKeyDown={handleKeyDown}
        onBlur={() => { if (input.trim()) { addTag(input); setInput('') } }}
        placeholder={tags.length === 0 ? 'Enter로 추가 (최대 6개)' : ''}
        style={{
          background: 'none',
          border: 'none',
          color: 'var(--text)',
          fontSize: '13px',
          fontFamily: "'Inter', sans-serif",
          flex: 1,
          minWidth: '80px',
          padding: '4px 0',
        }}
      />
    </div>
  )
}

function Stepper({ value, onChange, min = 10, max = 20 }) {
  const btnStyle = {
    width: '32px',
    height: '32px',
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
    background: 'var(--surface)',
    border: '1px solid var(--border)',
    color: 'var(--text-secondary)',
    fontSize: '16px',
    cursor: 'pointer',
    fontFamily: "'Inter', sans-serif",
    transition: 'color 0.15s',
    lineHeight: 1,
  }

  return (
    <div style={{ display: 'flex', alignItems: 'center', gap: '0' }}>
      <button
        type="button"
        style={{ ...btnStyle, borderRadius: '4px 0 0 4px', borderRight: 'none' }}
        onClick={() => onChange(Math.max(min, value - 1))}
        onMouseEnter={(e) => { e.target.style.color = 'var(--text)' }}
        onMouseLeave={(e) => { e.target.style.color = 'var(--text-secondary)' }}
      >
        −
      </button>
      <div style={{
        width: '48px',
        height: '32px',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        background: 'var(--surface)',
        borderTop: '1px solid var(--border)',
        borderBottom: '1px solid var(--border)',
        color: 'var(--text)',
        fontSize: '13px',
        fontFamily: "'Inter', sans-serif",
      }}>
        {value}
      </div>
      <button
        type="button"
        style={{ ...btnStyle, borderRadius: '0 4px 4px 0', borderLeft: 'none' }}
        onClick={() => onChange(Math.min(max, value + 1))}
        onMouseEnter={(e) => { e.target.style.color = 'var(--text)' }}
        onMouseLeave={(e) => { e.target.style.color = 'var(--text-secondary)' }}
      >
        +
      </button>
    </div>
  )
}

export default function BriefInput({ onGenerate, loading }) {
  const [description, setDescription] = useState('')
  const [ages, setAges] = useState(new Set())
  const [jobs, setJobs] = useState([])
  const [regions, setRegions] = useState(new Set())
  const [extra, setExtra] = useState('')
  const [count, setCount] = useState(15)
  const [dots, setDots] = useState('')

  useEffect(() => {
    if (!loading) { setDots(''); return }
    const id = setInterval(() => setDots((d) => (d.length >= 3 ? '' : d + '.')), 400)
    return () => clearInterval(id)
  }, [loading])

  function toggleSet(set, key) {
    const next = new Set(set)
    if (next.has(key)) next.delete(key)
    else next.add(key)
    return next
  }

  function handleSubmit(e) {
    e.preventDefault()
    if (!description.trim() || loading) return

    const parts = [`서비스: ${description.trim()}`]
    if (ages.size > 0) parts.push(`나이대: ${[...ages].join(', ')}`)
    if (jobs.length > 0) parts.push(`직업: ${jobs.join(', ')}`)
    if (regions.size > 0) parts.push(`거주 국가: ${[...regions].join(', ')}`)
    if (extra.trim()) parts.push(`추가조건: ${extra.trim()}`)

    onGenerate(parts.join('\n'), count)
  }

  return (
    <form onSubmit={handleSubmit} style={{
      padding: '32px 40px',
      borderBottom: '1px solid var(--border)',
      background: 'var(--bg)',
    }}>
      {/* Row 1: Description */}
      <div style={{ marginBottom: '20px' }}>
        <label style={labelStyle}>서비스/제품 설명</label>
        <textarea
          rows={3}
          style={{ ...inputBase, resize: 'vertical', minHeight: '80px' }}
          onFocus={focusBorder}
          onBlur={blurBorder}
          placeholder="제품 또는 서비스 아이디어를 입력하세요..."
          value={description}
          onChange={(e) => setDescription(e.target.value)}
        />
      </div>

      {/* Row 2: Age + Region */}
      <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '24px', marginBottom: '20px' }}>
        <div>
          <label style={labelStyle}>나이대</label>
          <PillSelect
            options={AGE_OPTIONS}
            selected={ages}
            onToggle={(opt) => setAges((s) => toggleSet(s, opt))}
          />
        </div>
        <div>
          <label style={labelStyle}>거주 국가</label>
          <PillSelect
            options={REGION_OPTIONS}
            selected={regions}
            onToggle={(opt) => setRegions((s) => toggleSet(s, opt))}
          />
        </div>
      </div>

      {/* Row 3: Jobs */}
      <div style={{ marginBottom: '20px' }}>
        <label style={labelStyle}>직업</label>
        <TagInput tags={jobs} onChange={setJobs} />
      </div>

      {/* Row 4: Extra conditions */}
      <div style={{ marginBottom: '20px' }}>
        <label style={labelStyle}>추가 조건</label>
        <textarea
          rows={2}
          style={{ ...inputBase, resize: 'vertical', minHeight: '48px' }}
          onFocus={focusBorder}
          onBlur={blurBorder}
          placeholder="선택 사항: 추가 조건을 입력하세요..."
          value={extra}
          onChange={(e) => setExtra(e.target.value)}
        />
      </div>

      {/* Row 5: Count + Submit */}
      <div style={{ display: 'flex', alignItems: 'flex-end', justifyContent: 'space-between' }}>
        <div>
          <label style={labelStyle}>페르소나 수</label>
          <Stepper value={count} onChange={setCount} />
        </div>
        <button
          type="submit"
          disabled={loading}
          style={{
            background: loading ? 'var(--text-secondary)' : 'var(--text)',
            color: 'var(--bg)',
            border: 'none',
            borderRadius: 0,
            padding: '12px 24px',
            fontSize: '11px',
            fontWeight: 500,
            fontFamily: "'Inter', sans-serif",
            letterSpacing: '0.05em',
            textTransform: 'uppercase',
            cursor: loading ? 'default' : 'pointer',
            transition: 'background 0.15s',
            whiteSpace: 'nowrap',
            height: '42px',
          }}
          onMouseEnter={(e) => { if (!loading) e.target.style.background = 'var(--accent)' }}
          onMouseLeave={(e) => { if (!loading) e.target.style.background = 'var(--text)' }}
        >
          {loading ? `생성 중${dots}` : '생성하기'}
        </button>
      </div>
    </form>
  )
}

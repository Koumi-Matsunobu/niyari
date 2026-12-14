'use client'

import { useState } from 'react'
import CategoryPanel from './CategoryPanel'
import type { AnalysisResult } from '@/lib/types'

type Tab = 'contradictions' | 'loopholes' | 'regional_differences'

const TABS: { key: Tab; label: string; en: string; color: string }[] = [
  { key: 'contradictions', label: '矛盾', en: 'Contradictions', color: '#f87171' },
  { key: 'loopholes', label: '抜け穴', en: 'Loopholes', color: '#fb923c' },
  { key: 'regional_differences', label: '条例差異', en: 'Regional', color: '#60a5fa' },
]

export default function AnalysisResultView({ result }: { result: AnalysisResult }) {
  const [active, setActive] = useState<Tab>('contradictions')
  const counts = {
    contradictions: result.contradictions.length,
    loopholes: result.loopholes.length,
    regional_differences: result.regional_differences.length,
  }

  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: 20 }}>

      {/* ヘッダー */}
      <div style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
        <div style={{ flex: 1, height: 1, background: '#1a1a1a' }} />
        <span style={{ fontSize: 11, color: '#333', letterSpacing: '0.1em', textTransform: 'uppercase' }}>Analysis</span>
        <div style={{ flex: 1, height: 1, background: '#1a1a1a' }} />
      </div>

      {/* タブ */}
      <div style={{ display: 'flex', gap: 6 }}>
        {TABS.map(tab => {
          const isActive = active === tab.key
          return (
            <button
              key={tab.key}
              onClick={() => setActive(tab.key)}
              style={{
                flex: 1,
                background: isActive ? 'rgba(0,0,0,0.6)' : 'transparent',
                color: isActive ? tab.color : '#3a3a3a',
                border: `1px solid ${isActive ? tab.color + '44' : '#1a1a1a'}`,
                borderRadius: 8,
                padding: '10px 4px',
                fontSize: 'clamp(11px, 2.5vw, 12px)',
                fontWeight: 700,
                cursor: 'pointer',
                display: 'flex',
                flexDirection: 'column',
                alignItems: 'center',
                gap: 2,
                transition: 'all 0.15s',
              }}
            >
              <span>{tab.label}</span>
              <span style={{
                fontSize: 16,
                fontWeight: 900,
                color: isActive ? tab.color : '#2a2a2a',
              }}>
                {counts[tab.key]}
              </span>
            </button>
          )
        })}
      </div>

      {/* コンテンツ */}
      <div style={{ display: 'flex', flexDirection: 'column', gap: 8 }}>
        {active === 'contradictions' && (
          result.contradictions.length === 0 ? <Empty /> :
          result.contradictions.map((c, i) => (
            <CategoryPanel key={i} title={c.target_law} body={c.description} color="#f87171" />
          ))
        )}
        {active === 'loopholes' && (
          result.loopholes.length === 0 ? <Empty /> :
          result.loopholes.map((l, i) => (
            <CategoryPanel key={i} title={l.title} body={l.description} color="#fb923c" />
          ))
        )}
        {active === 'regional_differences' && (
          result.regional_differences.length === 0 ? <Empty /> :
          result.regional_differences.map((r, i) => (
            <CategoryPanel key={i} title={r.region} body={r.description} color="#60a5fa" />
          ))
        )}
      </div>
    </div>
  )
}

function Empty() {
  return (
    <p style={{ color: '#2a2a2a', fontSize: 13, padding: '24px 0', textAlign: 'center', letterSpacing: '0.05em' }}>
      — 該当なし —
    </p>
  )
}

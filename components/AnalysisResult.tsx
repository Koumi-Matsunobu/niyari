'use client'

import { useState } from 'react'
import CategoryPanel from './CategoryPanel'
import type { AnalysisResult } from '@/lib/types'

type Tab = 'contradictions' | 'loopholes' | 'regional_differences'

const TABS: { key: Tab; label: string; color: string }[] = [
  { key: 'contradictions', label: '矛盾する法律', color: '#ff4444' },
  { key: 'loopholes', label: '抜け穴', color: '#ff8800' },
  { key: 'regional_differences', label: '条例差異', color: '#4488ff' },
]

export default function AnalysisResultView({ result }: { result: AnalysisResult }) {
  const [active, setActive] = useState<Tab>('contradictions')
  const counts = {
    contradictions: result.contradictions.length,
    loopholes: result.loopholes.length,
    regional_differences: result.regional_differences.length,
  }

  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: 16 }}>
      <div style={{ display: 'flex', gap: 8, flexWrap: 'wrap' }}>
        {TABS.map(tab => (
          <button
            key={tab.key}
            onClick={() => setActive(tab.key)}
            style={{
              background: active === tab.key ? tab.color : '#111',
              color: active === tab.key ? '#fff' : '#666',
              border: `1px solid ${active === tab.key ? tab.color : '#1f1f1f'}`,
              borderRadius: 20,
              padding: '8px 16px',
              fontSize: 13,
              fontWeight: 600,
              cursor: 'pointer',
            }}
          >
            {tab.label} {counts[tab.key]}件
          </button>
        ))}
      </div>

      <div style={{ display: 'flex', flexDirection: 'column', gap: 10 }}>
        {active === 'contradictions' && (
          result.contradictions.length === 0
            ? <Empty />
            : result.contradictions.map((c, i) => (
                <CategoryPanel key={i} title={c.target_law} body={c.description} color="#ff4444" />
              ))
        )}
        {active === 'loopholes' && (
          result.loopholes.length === 0
            ? <Empty />
            : result.loopholes.map((l, i) => (
                <CategoryPanel key={i} title={l.title} body={l.description} color="#ff8800" />
              ))
        )}
        {active === 'regional_differences' && (
          result.regional_differences.length === 0
            ? <Empty />
            : result.regional_differences.map((r, i) => (
                <CategoryPanel key={i} title={r.region} body={r.description} color="#4488ff" />
              ))
        )}
      </div>
    </div>
  )
}

function Empty() {
  return <p style={{ color: '#444', fontSize: 14, padding: '20px 0' }}>該当する情報は見つかりませんでした</p>
}

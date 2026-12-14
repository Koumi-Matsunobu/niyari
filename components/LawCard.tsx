'use client'

import { useState } from 'react'
import type { LawDetail } from '@/lib/types'

type Props = {
  law: LawDetail
  onAnalyze: () => void
  loading: boolean
}

export default function LawCard({ law, onAnalyze, loading }: Props) {
  const [expanded, setExpanded] = useState(false)
  const preview = law.article.text.slice(0, 120)
  const hasMore = law.article.text.length > 120

  return (
    <div style={{
      background: '#0f0f0f',
      border: '1px solid #1e1e1e',
      borderRadius: 12,
      padding: 'clamp(18px, 4vw, 24px)',
      display: 'flex',
      flexDirection: 'column',
      gap: 16,
    }}>
      <div style={{ display: 'flex', flexDirection: 'column', gap: 4 }}>
        <span style={{ fontSize: 11, color: '#444', letterSpacing: '0.1em', textTransform: 'uppercase' }}>
          Selected
        </span>
        <h2 style={{
          fontSize: 'clamp(13px, 3.5vw, 16px)',
          fontWeight: 700,
          color: '#ececec',
          lineHeight: 1.5,
        }}>
          {law.lawName}
          <span style={{ color: '#a855f7', marginLeft: 8 }}>{law.article.num}</span>
          {law.article.title && (
            <span style={{ color: '#666', fontWeight: 400, fontSize: 'clamp(11px, 2.5vw, 13px)', marginLeft: 6 }}>
              — {law.article.title}
            </span>
          )}
        </h2>
      </div>

      <div style={{
        background: '#0a0a0a',
        border: '1px solid #1a1a1a',
        borderRadius: 8,
        padding: '14px 16px',
      }}>
        <p style={{ color: '#666', fontSize: 'clamp(12px, 2.8vw, 13px)', lineHeight: 1.8 }}>
          {expanded ? law.article.text : preview}
          {!expanded && hasMore && '…'}
        </p>
        {hasMore && (
          <button
            onClick={() => setExpanded(e => !e)}
            style={{
              background: 'none',
              border: 'none',
              color: '#444',
              fontSize: 12,
              cursor: 'pointer',
              padding: '6px 0 0',
              letterSpacing: '0.05em',
            }}
          >
            {expanded ? '▲ 閉じる' : '▼ 全文'}
          </button>
        )}
      </div>

      <button
        onClick={onAnalyze}
        disabled={loading}
        style={{
          background: loading ? '#161616' : 'rgba(168,85,247,0.15)',
          color: loading ? '#333' : '#c084fc',
          border: `1px solid ${loading ? '#1a1a1a' : 'rgba(168,85,247,0.3)'}`,
          borderRadius: 8,
          padding: '14px 0',
          fontSize: 13,
          fontWeight: 700,
          cursor: loading ? 'not-allowed' : 'pointer',
          letterSpacing: '0.08em',
          transition: 'all 0.2s',
        }}
        onMouseEnter={e => { if (!loading) e.currentTarget.style.background = 'rgba(168,85,247,0.22)' }}
        onMouseLeave={e => { if (!loading) e.currentTarget.style.background = 'rgba(168,85,247,0.15)' }}
      >
        {loading ? '分析中...' : '矛盾・抜け穴を分析する'}
      </button>
    </div>
  )
}

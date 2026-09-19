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
      background: '#111',
      border: '1px solid #1f1f1f',
      borderRadius: 12,
      padding: 24,
      display: 'flex',
      flexDirection: 'column',
      gap: 12,
    }}>
      <div>
        <p style={{ color: '#666', fontSize: 12, marginBottom: 4 }}>選択中の条文</p>
        <h2 style={{ fontSize: 18, fontWeight: 700, color: '#f0f0f0', margin: 0 }}>
          {law.lawName} {law.article.num} — {law.article.title}
        </h2>
      </div>
      <p style={{ color: '#aaa', fontSize: 14, lineHeight: 1.7, margin: 0 }}>
        {expanded ? law.article.text : preview}
        {!expanded && hasMore && '…'}
      </p>
      {hasMore && (
        <button
          onClick={() => setExpanded(e => !e)}
          style={{ background: 'none', border: 'none', color: '#666', fontSize: 13, cursor: 'pointer', textAlign: 'left', padding: 0 }}
        >
          {expanded ? '▲ 閉じる' : '▼ 全文を見る'}
        </button>
      )}
      <button
        onClick={onAnalyze}
        disabled={loading}
        style={{
          background: loading ? '#1f1f1f' : '#a855f7',
          color: loading ? '#444' : '#0a0a0a',
          border: 'none',
          borderRadius: 8,
          padding: '14px 0',
          fontSize: 15,
          fontWeight: 700,
          cursor: loading ? 'not-allowed' : 'pointer',
          marginTop: 4,
        }}
      >
        {loading ? '分析中...' : 'この条文を分析する'}
      </button>
    </div>
  )
}

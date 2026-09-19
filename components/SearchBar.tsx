'use client'

import { useState } from 'react'

type Props = {
  onSearch: (name: string) => void
  loading: boolean
}

export default function SearchBar({ onSearch, loading }: Props) {
  const [input, setInput] = useState('')

  return (
    <div style={{ display: 'flex', gap: 8 }}>
      <input
        value={input}
        onChange={e => setInput(e.target.value)}
        onKeyDown={e => e.key === 'Enter' && input.trim() && onSearch(input.trim())}
        placeholder="法令名を入力（例：道路交通法）"
        disabled={loading}
        style={{
          flex: 1,
          background: '#111',
          border: '1px solid #1f1f1f',
          borderRadius: 8,
          padding: '12px 16px',
          color: '#f0f0f0',
          fontSize: 15,
          outline: 'none',
        }}
      />
      <button
        onClick={() => input.trim() && onSearch(input.trim())}
        disabled={loading || !input.trim()}
        style={{
          background: '#1f1f1f',
          color: '#f0f0f0',
          border: 'none',
          borderRadius: 8,
          padding: '12px 20px',
          fontSize: 14,
          fontWeight: 700,
          cursor: 'pointer',
        }}
      >
        検索
      </button>
    </div>
  )
}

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
          background: '#0f0f0f',
          border: '1px solid #222',
          borderRadius: 8,
          padding: '13px 16px',
          color: '#ececec',
          fontSize: 14,
          transition: 'border-color 0.2s',
        }}
      />
      <button
        onClick={() => input.trim() && onSearch(input.trim())}
        disabled={loading || !input.trim()}
        style={{
          background: input.trim() && !loading ? '#a855f7' : '#161616',
          color: input.trim() && !loading ? '#fff' : '#444',
          border: '1px solid transparent',
          borderRadius: 8,
          padding: '13px 20px',
          fontSize: 13,
          fontWeight: 700,
          cursor: input.trim() && !loading ? 'pointer' : 'default',
          transition: 'background 0.2s',
          letterSpacing: '0.05em',
          whiteSpace: 'nowrap',
        }}
      >
        検索
      </button>
    </div>
  )
}

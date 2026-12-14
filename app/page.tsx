'use client'

import { useState, useEffect } from 'react'
import SearchBar from '@/components/SearchBar'
import LawCard from '@/components/LawCard'
import AnalysisResultView from '@/components/AnalysisResult'
import LoadingSpinner from '@/components/LoadingSpinner'
import type { LawDetail, AnalysisResult, Article } from '@/lib/types'

type LoadingState = 'idle' | 'fetching' | 'analyzing' | 'init'

async function fetchRandom(): Promise<LawDetail | null> {
  try {
    const res = await fetch('/api/law/random')
    const data = await res.json()
    if (!res.ok) return null
    return { lawName: data.lawName, lawNo: data.lawNo, article: data.article }
  } catch {
    return null
  }
}

export default function Home() {
  const [suggestions, setSuggestions] = useState<LawDetail[]>([])
  const [selectedLaw, setSelectedLaw] = useState<LawDetail | null>(null)
  const [articles, setArticles] = useState<Article[]>([])
  const [analysisResult, setAnalysisResult] = useState<AnalysisResult | null>(null)
  const [loading, setLoading] = useState<LoadingState>('init')
  const [error, setError] = useState<string | null>(null)

  useEffect(() => {
    const init = async () => {
      setLoading('init')
      const results = await Promise.all([fetchRandom(), fetchRandom(), fetchRandom()])
      setSuggestions(results.filter((r): r is LawDetail => r !== null))
      setLoading('idle')
    }
    init()
  }, [])

  const reset = () => { setAnalysisResult(null); setError(null) }

  const handleSuggestionSelect = (law: LawDetail) => {
    reset()
    setArticles([])
    setSelectedLaw(law)
  }

  const handleSearch = async (name: string) => {
    reset()
    setSelectedLaw(null)
    setLoading('fetching')
    try {
      const res = await fetch(`/api/law/fetch?name=${encodeURIComponent(name)}`)
      const data = await res.json()
      if (!res.ok) throw new Error(data.error)
      setArticles(data.articles)
      if (data.articles.length > 0) {
        setSelectedLaw({ lawName: data.lawName, lawNo: data.lawNo, article: data.articles[0] })
      }
    } catch (e) {
      setError(e instanceof Error ? e.message : 'エラーが発生しました')
    } finally {
      setLoading('idle')
    }
  }

  const handleArticleSelect = (article: Article) => {
    if (!selectedLaw) return
    reset()
    setSelectedLaw({ ...selectedLaw, article })
  }

  const handleAnalyze = async () => {
    if (!selectedLaw) return
    reset()
    setLoading('analyzing')
    try {
      const res = await fetch('/api/analyze', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          lawName: selectedLaw.lawName,
          articleNum: selectedLaw.article.num,
          articleTitle: selectedLaw.article.title,
          articleText: selectedLaw.article.text,
        }),
      })
      const data = await res.json()
      if (!res.ok) throw new Error(data.error)
      setAnalysisResult(data)
    } catch (e) {
      setError(e instanceof Error ? e.message : 'エラーが発生しました')
    } finally {
      setLoading('idle')
    }
  }

  return (
    <main style={{ maxWidth: 680, margin: '0 auto', padding: 'clamp(32px, 6vw, 64px) clamp(16px, 5vw, 24px)', minHeight: '100dvh' }}>

      {/* ヘッダー */}
      <header style={{ marginBottom: 48 }}>
        <div style={{ display: 'flex', alignItems: 'baseline', gap: 12, marginBottom: 6 }}>
          <h1 style={{
            fontSize: 'clamp(26px, 7vw, 36px)',
            fontWeight: 900,
            color: '#ececec',
            letterSpacing: '0.12em',
          }}>
            NIYARI
          </h1>
          <span style={{
            fontSize: 11,
            color: '#a855f7',
            letterSpacing: '0.15em',
            fontWeight: 600,
            textTransform: 'uppercase',
            border: '1px solid rgba(168,85,247,0.3)',
            padding: '2px 8px',
            borderRadius: 4,
          }}>
            Beta
          </span>
        </div>
        <p style={{ color: '#555', fontSize: 13, letterSpacing: '0.05em' }}>
          法律の矛盾・抜け穴・条例差異をAIで暴く
        </p>
      </header>

      <div style={{ display: 'flex', flexDirection: 'column', gap: 32 }}>

        <p style={{ fontSize: 'clamp(12px, 2.8vw, 13px)', color: '#555', lineHeight: 2, borderLeft: '2px solid #222', paddingLeft: 14 }}>
          日本の法律・条文を入力またはピックアップから選ぶと、AIがその法律の<span style={{ color: '#a855f7' }}>矛盾・抜け穴・条例差異</span>を分析します。<br />
          法律の「ニヤリとする穴」を発見するツールです。
        </p>

        <SearchBar onSearch={handleSearch} loading={loading !== 'idle'} />

        {/* ピックアップ */}
        {loading === 'init' && <LoadingSpinner label="法律を読み込み中..." />}

        {loading === 'fetching' && <LoadingSpinner label="法令を取得中..." />}

        {suggestions.length > 0 && !selectedLaw && loading === 'idle' && (
          <div>
            <p style={{ fontSize: 11, color: '#444', letterSpacing: '0.1em', textTransform: 'uppercase', marginBottom: 12 }}>
              Today&apos;s Pick
            </p>
            <div style={{ display: 'flex', flexDirection: 'column', gap: 8 }}>
              {suggestions.map((law, i) => (
                <button
                  key={i}
                  onClick={() => handleSuggestionSelect(law)}
                  style={{
                    background: '#0f0f0f',
                    border: '1px solid #1e1e1e',
                    borderRadius: 10,
                    padding: '16px 18px',
                    color: '#ececec',
                    cursor: 'pointer',
                    textAlign: 'left',
                    transition: 'border-color 0.2s',
                    display: 'flex',
                    flexDirection: 'column',
                    gap: 6,
                  }}
                  onMouseEnter={e => (e.currentTarget.style.borderColor = 'rgba(168,85,247,0.4)')}
                  onMouseLeave={e => (e.currentTarget.style.borderColor = '#1e1e1e')}
                >
                  <span style={{ fontSize: 'clamp(12px, 3vw, 13px)', color: '#a855f7', fontWeight: 700, letterSpacing: '0.02em' }}>
                    {law.lawName} {law.article.num}
                  </span>
                  <span style={{ fontSize: 'clamp(11px, 2.5vw, 12px)', color: '#555', lineHeight: 1.6 }}>
                    {law.article.title} — {law.article.text.slice(0, 55)}…
                  </span>
                </button>
              ))}
            </div>
          </div>
        )}

        {/* 条文リスト（検索結果） */}
        {articles.length > 1 && selectedLaw && (
          <div>
            <p style={{ fontSize: 11, color: '#444', letterSpacing: '0.1em', textTransform: 'uppercase', marginBottom: 10 }}>
              {articles.length} articles found
            </p>
            <div style={{ display: 'flex', flexDirection: 'column', gap: 4, maxHeight: 220, overflowY: 'auto' }}>
              {articles.map((a, i) => (
                <button
                  key={i}
                  onClick={() => handleArticleSelect(a)}
                  style={{
                    background: selectedLaw.article.num === a.num ? 'rgba(168,85,247,0.08)' : 'transparent',
                    border: `1px solid ${selectedLaw.article.num === a.num ? 'rgba(168,85,247,0.3)' : '#1a1a1a'}`,
                    borderRadius: 7,
                    padding: '10px 14px',
                    color: selectedLaw.article.num === a.num ? '#d8b4fe' : '#777',
                    fontSize: 13,
                    cursor: 'pointer',
                    textAlign: 'left',
                  }}
                >
                  {selectedLaw.lawName} {a.num} — {a.title}
                </button>
              ))}
            </div>
          </div>
        )}

        {selectedLaw && loading !== 'fetching' && (
          <LawCard law={selectedLaw} onAnalyze={handleAnalyze} loading={loading === 'analyzing'} />
        )}

        {loading === 'analyzing' && <LoadingSpinner label="分析中..." />}

        {error && (
          <div style={{
            color: '#f87171',
            fontSize: 13,
            background: 'rgba(248,113,113,0.05)',
            border: '1px solid rgba(248,113,113,0.15)',
            borderRadius: 8,
            padding: '12px 16px',
          }}>
            {error}
          </div>
        )}

        {analysisResult && <AnalysisResultView result={analysisResult} />}

      </div>
    </main>
  )
}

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
    <main style={{ maxWidth: 720, margin: '0 auto', padding: '48px 20px' }}>
      <header style={{ marginBottom: 48 }}>
        <h1 style={{ fontSize: 40, fontWeight: 900, color: '#a855f7', letterSpacing: '-1px', margin: 0 }}>
          NIYARI
        </h1>
        <p style={{ color: '#444', fontSize: 14, marginTop: 6 }}>法律の矛盾と抜け穴を暴く</p>
      </header>

      <section style={{ display: 'flex', flexDirection: 'column', gap: 24 }}>
        <SearchBar
          onSearch={handleSearch}
          loading={loading !== 'idle'}
        />

        {loading === 'init' && <LoadingSpinner label="法律を読み込み中..." />}

        {loading === 'fetching' && <LoadingSpinner label="法令を取得中..." />}

        {suggestions.length > 0 && !selectedLaw && loading === 'idle' && (
          <div style={{ display: 'flex', flexDirection: 'column', gap: 8 }}>
            <p style={{ color: '#444', fontSize: 12, margin: 0 }}>今日のピックアップ — クリックして選択</p>
            {suggestions.map((law, i) => (
              <button
                key={i}
                onClick={() => handleSuggestionSelect(law)}
                style={{
                  background: '#111',
                  border: '1px solid #1f1f1f',
                  borderRadius: 10,
                  padding: '16px 20px',
                  color: '#f0f0f0',
                  fontSize: 14,
                  cursor: 'pointer',
                  textAlign: 'left',
                  display: 'flex',
                  flexDirection: 'column',
                  gap: 4,
                }}
              >
                <span style={{ color: '#a855f7', fontWeight: 700, fontSize: 13 }}>
                  {law.lawName} {law.article.num}
                </span>
                <span style={{ color: '#888', fontSize: 12 }}>
                  {law.article.title} — {law.article.text.slice(0, 60)}…
                </span>
              </button>
            ))}
          </div>
        )}

        {articles.length > 1 && selectedLaw && (
          <div style={{ display: 'flex', flexDirection: 'column', gap: 6 }}>
            <p style={{ color: '#666', fontSize: 12 }}>{articles.length}件の条文が見つかりました：</p>
            <div style={{ display: 'flex', flexDirection: 'column', gap: 4, maxHeight: 200, overflowY: 'auto' }}>
              {articles.map((a, i) => (
                <button
                  key={i}
                  onClick={() => handleArticleSelect(a)}
                  style={{
                    background: selectedLaw.article.num === a.num ? '#1f1f1f' : 'transparent',
                    border: '1px solid #1f1f1f',
                    borderRadius: 6,
                    padding: '8px 12px',
                    color: '#f0f0f0',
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
          <LawCard
            law={selectedLaw}
            onAnalyze={handleAnalyze}
            loading={loading === 'analyzing'}
          />
        )}

        {loading === 'analyzing' && <LoadingSpinner label="AIが分析中..." />}

        {error && (
          <p style={{ color: '#ff4444', fontSize: 14, background: '#1a0000', border: '1px solid #330000', borderRadius: 8, padding: '12px 16px' }}>
            {error}
          </p>
        )}

        {analysisResult && <AnalysisResultView result={analysisResult} />}
      </section>
    </main>
  )
}

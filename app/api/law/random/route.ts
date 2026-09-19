import { NextResponse } from 'next/server'
import { fetchLawList, fetchArticles } from '@/lib/egov'

export async function GET() {
  try {
    const laws = await fetchLawList()
    if (laws.length === 0) return NextResponse.json({ error: '法令リストが空です' }, { status: 500 })

    let attempts = 0
    while (attempts < 5) {
      const law = laws[Math.floor(Math.random() * laws.length)]
      try {
        const { lawName, articles } = await fetchArticles(law.lawNo)
        if (articles.length === 0) { attempts++; continue }
        const article = articles[Math.floor(Math.random() * articles.length)]
        return NextResponse.json({ lawName, lawNo: law.lawNo, article })
      } catch {
        attempts++
      }
    }
    return NextResponse.json({ error: 'ランダム法令の取得に失敗しました' }, { status: 500 })
  } catch (e) {
    const msg = e instanceof Error ? e.message : '不明なエラー'
    return NextResponse.json({ error: msg }, { status: 500 })
  }
}

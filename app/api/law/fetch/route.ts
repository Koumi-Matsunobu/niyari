import { NextRequest, NextResponse } from 'next/server'
import { fetchLawList, fetchArticles } from '@/lib/egov'

export async function GET(req: NextRequest) {
  const name = req.nextUrl.searchParams.get('name')?.trim()
  if (!name) return NextResponse.json({ error: '法令名を指定してください' }, { status: 400 })

  try {
    const laws = await fetchLawList()
    const matched = laws.filter(l => l.lawName.includes(name))
    if (matched.length === 0) return NextResponse.json({ error: `「${name}」に該当する法令が見つかりませんでした` }, { status: 404 })

    const law = matched[0]
    const { lawName, articles } = await fetchArticles(law.lawNo)
    return NextResponse.json({ lawName, lawNo: law.lawNo, articles })
  } catch (e) {
    const msg = e instanceof Error ? e.message : '不明なエラー'
    return NextResponse.json({ error: msg }, { status: 500 })
  }
}

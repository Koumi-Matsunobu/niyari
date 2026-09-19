import { NextRequest, NextResponse } from 'next/server'
import { analyzeLaw } from '@/lib/claude'

export async function POST(req: NextRequest) {
  try {
    const body = await req.json()
    const { lawName, articleNum, articleTitle, articleText } = body
    if (!lawName || !articleNum || !articleText) {
      return NextResponse.json({ error: 'パラメータが不足しています' }, { status: 400 })
    }
    const result = await analyzeLaw(lawName, articleNum, articleTitle ?? '', articleText)
    return NextResponse.json(result)
  } catch (e) {
    const msg = e instanceof Error ? e.message : '不明なエラー'
    return NextResponse.json({ error: msg }, { status: 500 })
  }
}

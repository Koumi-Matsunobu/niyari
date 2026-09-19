import { XMLParser } from 'fast-xml-parser'
import type { LawSummary, Article } from './types'

const BASE = 'https://laws.e-gov.go.jp/api/1'

export async function fetchLawList(): Promise<LawSummary[]> {
  const res = await fetch(`${BASE}/lawlists/1`, { next: { revalidate: 3600 } })
  if (!res.ok) throw new Error('e-Gov法令一覧の取得に失敗しました')
  const xml = await res.text()
  const parser = new XMLParser({ ignoreAttributes: false, isArray: (name) => name === 'LawNameListInfo' })
  const data = parser.parse(xml)
  const lawInfoList = data?.DataRoot?.ApplData?.LawNameListInfo
  if (!Array.isArray(lawInfoList) || lawInfoList.length === 0) throw new Error('法令リストのパースに失敗しました')
  return lawInfoList.map((item: Record<string, unknown>) => ({
    lawId: String(item.LawId ?? ''),
    lawNo: String(item.LawNo ?? ''),
    lawName: extractText(item.LawName),
  }))
}

function extractText(node: unknown): string {
  if (!node) return ''
  if (typeof node === 'string') return node
  if (typeof node === 'number') return String(node)
  if (Array.isArray(node)) return node.map(extractText).join('')
  if (typeof node === 'object') {
    const obj = node as Record<string, unknown>
    if ('#text' in obj) return String(obj['#text'])
    return Object.values(obj).map(extractText).join('')
  }
  return ''
}

export async function fetchArticles(lawNo: string): Promise<{ lawName: string; articles: Article[] }> {
  const encoded = encodeURIComponent(lawNo)
  const res = await fetch(`${BASE}/lawdata/${encoded}`)
  if (!res.ok) throw new Error('条文の取得に失敗しました')
  const xml = await res.text()
  const parser = new XMLParser({
    ignoreAttributes: false,
    attributeNamePrefix: '@_',
    textNodeName: '#text',
  })
  const data = parser.parse(xml)
  const lawBody = data?.DataRoot?.ApplData?.LawFullText?.Law?.LawBody
  const lawName: string = extractText(lawBody?.LawTitle)
  const mainProvision = lawBody?.MainProvision
  const rawArticles: unknown[] = []

  function collectArticles(node: unknown) {
    if (!node || typeof node !== 'object') return
    const obj = node as Record<string, unknown>
    if ('Article' in obj) {
      const a = obj['Article']
      if (Array.isArray(a)) rawArticles.push(...a)
      else if (a) rawArticles.push(a)
    }
    for (const val of Object.values(obj)) {
      if (val && typeof val === 'object' && !Array.isArray(val)) {
        collectArticles(val)
      } else if (Array.isArray(val)) {
        val.forEach(collectArticles)
      }
    }
  }

  collectArticles(mainProvision)

  const articles: Article[] = rawArticles.map((a: unknown) => {
    const art = a as Record<string, unknown>
    const num = String(art['@_Num'] ?? '')
    const title = extractText(art['ArticleTitle']) || `第${num}条`
    const paragraphs = art['Paragraph']
    const text = extractText(Array.isArray(paragraphs) ? paragraphs : [paragraphs])
    return { num: `第${num}条`, title, text: text.trim() }
  }).filter(a => a.text.length > 0)

  return { lawName, articles }
}

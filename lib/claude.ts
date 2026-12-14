import Anthropic from '@anthropic-ai/sdk'
import type { AnalysisResult } from './types'

const client = new Anthropic({ apiKey: process.env.ANTHROPIC_API_KEY })

const SYSTEM_PROMPT = `あなたは日本の法律専門家として、法令条文を分析するAIです。
以下のルールを厳守してください：
- 必ず日本語で回答する
- 必ず指定のJSON形式のみを返す（前後に説明文を付けない）
- 条文の内容に基づき誠実に分析し、不確かな場合は「可能性がある」と明記する
- 条例差異は具体的な地域名（都道府県・市区町村）を挙げる`

export async function analyzeLaw(
  lawName: string,
  articleNum: string,
  articleTitle: string,
  articleText: string
): Promise<AnalysisResult> {
  const userPrompt = `以下の法令条文を分析してください。

【法令名】${lawName}
【条文番号】${articleNum}
【条文タイトル】${articleTitle}
【条文本文】
${articleText}

以下の3つの観点で分析し、JSONのみを返してください：

{
  "contradictions": [
    {
      "target_law": "衝突する法律名と条文番号",
      "description": "どのように矛盾するかの説明（2〜4文）"
    }
  ],
  "loopholes": [
    {
      "title": "抜け穴・グレーゾーンのタイトル",
      "description": "具体的な抜け穴の説明（2〜4文）"
    }
  ],
  "regional_differences": [
    {
      "region": "都道府県または市区町村名",
      "description": "その地域での扱いの違い（2〜4文）"
    }
  ]
}

見つからない場合は空配列[]にすること。JSONのみを返すこと。`

  const response = await client.messages.create({
    model: 'claude-sonnet-4-6',
    max_tokens: 2048,
    system: SYSTEM_PROMPT,
    messages: [{ role: 'user', content: userPrompt }],
  })

  const text = response.content[0].type === 'text' ? response.content[0].text : ''
  const jsonMatch = text.match(/\{[\s\S]*\}/)
  if (!jsonMatch) throw new Error('Claude APIからのレスポンスをパースできませんでした')
  return JSON.parse(jsonMatch[0]) as AnalysisResult
}

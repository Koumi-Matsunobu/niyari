export type LawSummary = {
  lawId: string
  lawNo: string
  lawName: string
}

export type Article = {
  num: string
  title: string
  text: string
}

export type LawDetail = {
  lawName: string
  lawNo: string
  article: Article
}

export type Contradiction = {
  target_law: string
  description: string
}

export type Loophole = {
  title: string
  description: string
}

export type RegionalDifference = {
  region: string
  description: string
}

export type AnalysisResult = {
  contradictions: Contradiction[]
  loopholes: Loophole[]
  regional_differences: RegionalDifference[]
}

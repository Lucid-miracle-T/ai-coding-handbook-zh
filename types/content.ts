// Public contract of validated content; external JSON is unknown until validated.
export type SourceStatus = 'verified' | 'pending'
export interface Source {
  title: string
  url: string
  status: SourceStatus
}
export interface Term {
  slug: string
  category: string
  zh: string
  en: string
  aliases: string[]
  simple: string
  analogy: string | null
  explanation: string
  scenario: string
  misconception: string
  prompt: string | null
  related: string[]
  sources: Source[]
}
export type Catalog = Record<string, string[]>

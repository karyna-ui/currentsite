/* eslint-disable @typescript-eslint/no-explicit-any */

export type TocEntry = {
  id: string
  text: string
  level: number
}

export const slugifyHeading = (text: string): string =>
  text
    .toLowerCase()
    .trim()
    .replace(/[^a-z0-9\s-]/g, '')
    .replace(/\s+/g, '-')
    .replace(/-+/g, '-')

export const extractNodeText = (node: any): string => {
  if (!node) return ''
  if (node.type === 'text') return node.text || ''
  return (node.content || []).map(extractNodeText).join('')
}

export const FAQ_ANCHOR_ID = 'faqs'

// Walks every content-block in an article body and returns all its headings,
// with the same ids the rich-text renderer assigns. If the body contains
// faq-items blocks but no FAQ heading of its own, an entry pointing at the
// FAQ section's anchor is appended.
export const extractHeadings = (body: any[]): TocEntry[] => {
  const entries: TocEntry[] = []
  let hasFaqItems = false

  for (const blok of body || []) {
    if (blok.component === 'faq-items') {
      hasFaqItems = true
      continue
    }
    if (blok.component !== 'content-block') continue

    for (const node of blok.content?.content || []) {
      if (node.type !== 'heading') continue

      const level = node.attrs?.level
      if (!level || level > 6) continue

      const text = extractNodeText(node)
      const id = slugifyHeading(text)
      if (!text || !id) continue

      entries.push({ id, text, level })
    }
  }

  if (hasFaqItems && !entries.some((e) => /faq|frequently asked/i.test(e.text))) {
    entries.push({ id: FAQ_ANCHOR_ID, text: 'FAQs', level: 2 })
  }

  return entries
}

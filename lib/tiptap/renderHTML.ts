import { generateHTML } from '@tiptap/html'
import StarterKit from '@tiptap/starter-kit'
import Link from '@tiptap/extension-link'

export function renderTiptapHTML(content: Record<string, unknown>): string {
  try {
    return generateHTML(content as Parameters<typeof generateHTML>[0], [
      StarterKit,
      Link,
    ])
  } catch {
    return ''
  }
}

export function extractPlainText(content: Record<string, unknown>): string {
  const nodes = (content?.content as Array<{ type: string; content?: Array<{ type: string; text?: string }> }>) ?? []
  const texts: string[] = []

  function traverse(node: { type: string; text?: string; content?: Array<{ type: string; text?: string; content?: unknown[] }> }) {
    if (node.type === 'text' && node.text) {
      texts.push(node.text)
    }
    if (node.content) {
      node.content.forEach((child) => traverse(child as { type: string; text?: string; content?: Array<{ type: string; text?: string; content?: unknown[] }> }))
    }
  }

  nodes.forEach((node) => traverse(node as { type: string; text?: string; content?: Array<{ type: string; text?: string; content?: unknown[] }> }))
  return texts.join(' ')
}

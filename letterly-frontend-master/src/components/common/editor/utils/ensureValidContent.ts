import { Descendant } from 'slate'

export const ensureValidContent = (content: unknown): Descendant[] => {
  if (Array.isArray(content) && content.length > 0) {
    return content
  }
  return [{ type: 'paragraph', children: [{ text: '' }] }]
}

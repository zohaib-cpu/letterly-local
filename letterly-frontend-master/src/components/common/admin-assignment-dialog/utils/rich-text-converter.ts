import { Descendant, Text } from 'slate'
import type { CustomElement, CustomText } from '../../editor/types'
import { cleanHtmlForSlate } from '../../editor/utils/cleanHtmlForSlate'
import { docToSlate } from '../../editor/utils/docToSlate'

/**
 * Converts a plain text or HTML string to rich text format (Descendant[])
 */
export const stringToRichText = (text: string | undefined | null): Descendant[] => {
  if (!text) {
    return [
      {
        type: 'paragraph',
        children: [{ text: '' }]
      }
    ]
  }

  // If the text contains HTML tags, it's formatted content
  if (text.includes('<') && text.includes('>')) {
    return parseHtmlToRichText(text)
  }

  // Plain text - split by line breaks and create paragraphs
  const lines = text.split('\n')
  return lines.map((line) => ({
    type: 'paragraph',
    children: [{ text: line }]
  }))
}

/**
 * Helper function to parse HTML back to rich text format using robust DOM parsing
 */
const parseHtmlToRichText = (html: string): Descendant[] => {
  try {
    // Use the existing robust HTML cleaning and parsing utilities
    const cleanedHtml = cleanHtmlForSlate(html)
    const parser = new DOMParser()
    const doc = parser.parseFromString(cleanedHtml, 'text/html')

    // Convert DOM to Slate format using the existing docToSlate utility
    const slateNodes = docToSlate(doc.body)

    // Ensure we always return an array of descendants
    if (Array.isArray(slateNodes)) {
      return slateNodes.length > 0 ? slateNodes : [{ type: 'paragraph', children: [{ text: '' }] }]
    } else if (slateNodes && typeof slateNodes === 'object') {
      return [slateNodes]
    } else {
      return [{ type: 'paragraph', children: [{ text: '' }] }]
    }
  } catch (error) {
    console.warn('Failed to parse HTML content, treating as plain text:', error)
    // Fallback to treating as plain text if parsing fails
    return [
      {
        type: 'paragraph',
        children: [{ text: html }]
      }
    ]
  }
}

/**
 * Converts rich text format (Descendant[]) to HTML string to preserve formatting
 */
export const richTextToString = (
  richText: (Descendant | undefined)[] | Descendant[] | undefined | null
): string => {
  if (!richText || richText.length === 0) {
    return ''
  }

  const validNodes = richText.filter((node): node is Descendant => node !== undefined)

  return validNodes
    .map((node) => serializeNode(node as unknown as CustomElement | CustomText))
    .join('')
}

function serializeNode(node: CustomElement | CustomText): string {
  if (Text.isText(node)) {
    return serializeText(node)
  }

  switch (node.type) {
    case 'heading-one':
      return `<h1>${serializeChildren(node.children as Array<CustomElement | CustomText>)}</h1>`
    case 'heading-two':
      return `<h2>${serializeChildren(node.children as Array<CustomElement | CustomText>)}</h2>`
    case 'heading-three':
      return `<h3>${serializeChildren(node.children as Array<CustomElement | CustomText>)}</h3>`
    case 'paragraph':
      return `<p>${serializeChildren(node.children as Array<CustomElement | CustomText>)}</p>`
    case 'link': {
      const inner = serializeChildren(node.children as Array<CustomElement | CustomText>)
      return `<a href="${escapeAttr(
        node.url
      )}" target="_blank" rel="noopener noreferrer" style="text-decoration: underline; cursor: pointer;">${inner}</a>`
    }
    case 'list-item':
      return `<li>${serializeChildren(node.children as Array<CustomElement | CustomText>)}</li>`
    case 'bulleted-list':
      return `<ul>${(node.children || []).map(serializeNode).join('')}</ul>`
    case 'numbered-list':
      return `<ol>${(node.children || []).map(serializeNode).join('')}</ol>`
    default:
      return node && 'children' in node
        ? serializeChildren((node as any).children as Array<CustomElement | CustomText>)
        : ''
  }
}

/**
 * Helper function to serialize child nodes with formatting
 */
function serializeChildren(children: Array<CustomElement | CustomText>): string {
  return children.map(serializeNode).join('')
}

function serializeText(child: CustomText): string {
  let content = escapeHtml(child.text || '')

  if (child.bold) content = `<strong>${content}</strong>`
  if (child.italic) content = `<em>${content}</em>`
  if (child.underline) content = `<u>${content}</u>`
  if (child.strikethrough) content = `<s>${content}</s>`

  const styleParts: string[] = []
  if (child.color) styleParts.push(`color: ${child.color}`)
  if (child.backgroundColor) styleParts.push(`background-color: ${child.backgroundColor}`)

  if (styleParts.length > 0) {
    return `<span style="${styleParts.join('; ')}">${content}</span>`
  }
  return content
}

const escapeAttr = (value: string) =>
  String(value || '')
    .replace(/&/g, '&amp;')
    .replace(/"/g, '&quot;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')

const escapeHtml = (value: string) =>
  String(value || '')
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')

/**
 * Checks if rich text content is empty (contains only empty paragraphs)
 */
export const isRichTextEmpty = (richText: Descendant[] | undefined | null): boolean => {
  if (!richText || richText.length === 0) {
    return true
  }

  return richText.every((node: any) => {
    if (node.children) {
      return node.children.every((child: any) => !child.text || child.text.trim() === '')
    }
    return !node.text || node.text.trim() === ''
  })
}

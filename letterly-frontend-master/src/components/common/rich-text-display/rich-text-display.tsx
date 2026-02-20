import React from 'react'
import { Descendant } from 'slate'
import { richTextToString } from '../admin-assignment-dialog/utils/rich-text-converter'

interface RichTextDisplayProps {
  content: string | Descendant[] | undefined | null
  className?: string
}

/**
 * Component to display rich text content
 * Handles both HTML strings (from API) and plain text
 */
export const RichTextDisplay: React.FC<RichTextDisplayProps> = ({ content, className = '' }) => {
  const enhanceListMarkup = (html: string): string => {
    try {
      if (typeof window === 'undefined' || !(window as any).DOMParser) return html
      const parser = new DOMParser()
      const doc = parser.parseFromString(html, 'text/html')
      doc.querySelectorAll('ul').forEach((ul) => {
        ul.classList.add('list-disc', 'ml-6')
      })
      doc.querySelectorAll('ol').forEach((ol) => {
        ol.classList.add('list-decimal', 'ml-6')
      })
      return doc.body.innerHTML
    } catch {
      return html
    }
  }
  // Handle empty content
  if (!content) return null

  // If content is a string and contains HTML, render as HTML
  if (typeof content === 'string') {
    if (content.includes('<') && content.includes('>')) {
      const html = enhanceListMarkup(content)
      return (
        <div
          className={`prose prose-sm break-words overflow-wrap-anywhere ${className}`}
          dangerouslySetInnerHTML={{ __html: html }}
        />
      )
    } else {
      // Plain text - render with line breaks preserved
      return (
        <div className={className}>
          {content.split('\n').map((line, index) => (
            <React.Fragment key={index}>
              {line}
              {index < content.split('\n').length - 1 && <br />}
            </React.Fragment>
          ))}
        </div>
      )
    }
  }

  // If it's already rich text format (Slate Descendant[]), convert to HTML and render
  if (Array.isArray(content)) {
    try {
      const htmlContent = enhanceListMarkup(richTextToString(content))

      if (htmlContent) {
        return (
          <div
            className={`prose prose-sm break-words overflow-wrap-anywhere ${className}`}
            dangerouslySetInnerHTML={{ __html: htmlContent }}
          />
        )
      }
    } catch (error) {
      console.warn('Failed to convert rich text content to HTML:', error)
    }

    // Fallback: render as plain text instead of showing JSON
    return (
      <div className={className}>
        {content.map((node: any, index) => {
          if (node.children) {
            return <p key={index}>{node.children.map((child: any) => child.text || '').join('')}</p>
          }
          return <p key={index}>{node.text || ''}</p>
        })}
      </div>
    )
  }

  return null
}

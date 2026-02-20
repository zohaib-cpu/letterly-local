import React from 'react'
import { RenderElementProps } from 'slate-react'
import { CustomElement, TooltipData } from '../types'
import { cn } from '@/utils/cn'
import { useCommentsContext } from './comments-provider'
import { useElement } from '../hooks/useElement'

interface ElementProps extends RenderElementProps {
  element: CustomElement
  setTooltipData: (data: TooltipData | null) => void
  onCommentClick?: (commentId: string) => void
}

const Element: React.FC<ElementProps> = ({
  attributes,
  children,
  element,
  setTooltipData,
  onCommentClick
}) => {
  const { openCommentId } = useCommentsContext()
  const { ref, className, handleMouseEnter, handleMouseLeave, handleClick } = useElement({
    element,
    setTooltipData,
    onCommentClick,
    openCommentId
  })

  if (element.type === 'comment' && 'commentText' in element && 'knowledgePointId' in element) {
    return (
      <span
        {...attributes}
        ref={ref}
        style={{
          backgroundColor: 'var(--purple-light)'
        }}
        className={cn('cursor-pointer', {
          'animate-pulse': element.id === openCommentId
        })}
        onMouseEnter={handleMouseEnter}
        onMouseLeave={handleMouseLeave}
        onClick={handleClick}
      >
        {children}
      </span>
    )
  }

  const getAlignmentClass = (align?: string) => {
    switch (align) {
      case 'center':
        return 'text-center'
      case 'right':
        return 'text-right'
      case 'justify':
        return 'text-justify'
      default:
        return 'text-left'
    }
  }

  const getElementStyle = () => {
    const style: React.CSSProperties = {}
    if ('fontFamily' in element && element.fontFamily) {
      style.fontFamily = element.fontFamily
    }
    if ('fontSize' in element && element.fontSize) {
      style.fontSize = element.fontSize
    }
    if ('lineHeight' in element && element.lineHeight) {
      style.lineHeight = element.lineHeight
    }
    return Object.keys(style).length > 0 ? style : undefined
  }

  const alignmentClass = 'align' in element ? getAlignmentClass(element.align) : ''
  const elementStyle = getElementStyle()

  switch (element.type) {
    case 'heading-one':
      return (
        <h1
          {...attributes}
          className={cn('text-3xl font-bold mb-4', alignmentClass, className)}
          style={elementStyle}
        >
          {children}
        </h1>
      )
    case 'heading-two':
      return (
        <h2
          {...attributes}
          className={cn('text-2xl font-bold mb-3', alignmentClass, className)}
          style={elementStyle}
        >
          {children}
        </h2>
      )
    case 'heading-three':
      return (
        <h3
          {...attributes}
          className={cn('text-xl font-bold mb-2', alignmentClass, className)}
          style={elementStyle}
        >
          {children}
        </h3>
      )
    case 'heading-four':
      return (
        <h4
          {...attributes}
          className={cn('text-lg font-bold mb-2', alignmentClass, className)}
          style={elementStyle}
        >
          {children}
        </h4>
      )
    case 'heading-five':
      return (
        <h5
          {...attributes}
          className={cn('text-base font-bold mb-1', alignmentClass, className)}
          style={elementStyle}
        >
          {children}
        </h5>
      )
    case 'heading-six':
      return (
        <h6
          {...attributes}
          className={cn('text-sm font-bold mb-1', alignmentClass, className)}
          style={elementStyle}
        >
          {children}
        </h6>
      )
    case 'blockquote':
      return (
        <blockquote
          {...attributes}
          className={cn(
            'border-l-4 border-gray-300 pl-4 py-2 my-4 bg-gray-50 italic',
            alignmentClass,
            className
          )}
          style={elementStyle}
        >
          {children}
        </blockquote>
      )
    case 'code-block':
      return (
        <pre
          {...attributes}
          className={cn('bg-gray-900 text-gray-100 p-4 rounded-lg overflow-x-auto my-4', className)}
          style={elementStyle}
        >
          <code>{children}</code>
        </pre>
      )
    case 'bulleted-list':
      return (
        <ul
          {...attributes}
          className={cn('list-disc list-inside my-2 space-y-1', alignmentClass, className)}
          style={elementStyle}
        >
          {children}
        </ul>
      )
    case 'numbered-list':
      return (
        <ol
          {...attributes}
          className={cn('list-decimal list-inside my-2 space-y-1', alignmentClass, className)}
          style={elementStyle}
        >
          {children}
        </ol>
      )
    case 'list-item':
      return (
        <li {...attributes} className={cn('py-1', className)} style={elementStyle}>
          {children}
        </li>
      )
    case 'link':
      return (
        <a
          {...attributes}
          href={'url' in element ? element.url : '#'}
          className={cn('underline cursor-pointer hover:opacity-80', className)}
          target="_blank"
          rel="noopener noreferrer"
          style={elementStyle}
        >
          {children}
        </a>
      )
    case 'paragraph':
      return (
        <p {...attributes} className={cn('mb-2', alignmentClass, className)} style={elementStyle}>
          {children}
        </p>
      )
    default:
      return (
        <p {...attributes} className={cn('mb-2', alignmentClass, className)} style={elementStyle}>
          {children}
        </p>
      )
  }
}

export default Element

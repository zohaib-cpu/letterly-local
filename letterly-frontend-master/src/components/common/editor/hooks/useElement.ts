import { useRef, useCallback, useEffect } from 'react'
import { CustomElement, TooltipData } from '../types'

interface UseElementProps {
  element: CustomElement
  setTooltipData: (data: TooltipData | null) => void
  onCommentClick?: (commentId: string) => void
  openCommentId: string | null
}

interface UseElementReturn {
  ref: React.RefObject<HTMLSpanElement>
  className: string
  handleMouseEnter: () => void
  handleMouseLeave: () => void
  handleClick: (e: React.MouseEvent) => void
}

export const useElement = ({
  element,
  setTooltipData,
  onCommentClick,
  openCommentId
}: UseElementProps): UseElementReturn => {
  const ref = useRef<HTMLSpanElement>(null)

  useEffect(() => {
    if (
      element.type === 'comment' &&
      'id' in element &&
      element.id === openCommentId &&
      ref.current
    ) {
      ref.current?.scrollIntoView({
        behavior: 'smooth',
        block: 'center'
      })
    }
  }, [element, openCommentId])

  const handleMouseEnter = useCallback(() => {
    if (element.type === 'comment' && 'commentText' in element && 'knowledgePointId' in element) {
      setTooltipData({ text: element.commentText, element, domRef: ref.current })
    }
  }, [element, setTooltipData])

  const handleMouseLeave = useCallback(() => {
    setTooltipData(null)
  }, [setTooltipData])

  const handleClick = useCallback(
    (e: React.MouseEvent) => {
      if (
        element.type === 'comment' &&
        'id' in element &&
        onCommentClick &&
        !window.getSelection()?.toString()
      ) {
        e.preventDefault()
        onCommentClick(element.id)
        ref.current?.scrollIntoView({
          behavior: 'smooth',
          block: 'center'
        })
      }
    },
    [element, onCommentClick]
  )

  const getClassName = () => {
    let className = ''

    if ('fontFamily' in element && element.fontFamily) {
      switch (element.fontFamily) {
        case 'sans-serif':
          className += ' font-sans'
          break
        case 'serif':
          className += ' font-serif'
          break
        case 'monospace':
          className += ' font-mono'
          break
      }
    }

    if ('fontSize' in element && element.fontSize) {
      switch (element.fontSize) {
        case '12px':
          className += ' text-xs'
          break
        case '16px':
          className += ' text-base'
          break
        case '20px':
          className += ' text-lg'
          break
        case '24px':
          className += ' text-xl'
          break
        case '28px':
          className += ' text-2xl'
          break
      }
    }

    return className
  }

  return {
    ref,
    className: getClassName(),
    handleMouseEnter,
    handleMouseLeave,
    handleClick
  }
}

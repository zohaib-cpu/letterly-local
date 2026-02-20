import React, { useMemo } from 'react'
import { Element, Text } from 'slate'
import { CustomEditor, CustomElement, CustomText } from '../types'

interface WordCounterProps {
  editor: CustomEditor
}

interface Stats {
  words: number
}

export const WordCounter: React.FC<WordCounterProps> = ({ editor }) => {
  const stats = useMemo<Stats>(() => {
    const getTextFromNode = (node: CustomElement | CustomText): string => {
      if (Text.isText(node)) {
        return node.text
      } else if (Element.isElement(node) && Array.isArray(node.children)) {
        return node.children.map(getTextFromNode).join('')
      }
      return ''
    }

    const text = editor.children.map(getTextFromNode).join('\n')

    // count words
    const words = text
      .trim()
      .split(/\s+/)
      .filter((word) => word.length > 0).length

    return { words }
  }, [editor.children])

  return <p className="text-sm text-gray-500 w-full mt-1">Words: {stats.words}</p>
}

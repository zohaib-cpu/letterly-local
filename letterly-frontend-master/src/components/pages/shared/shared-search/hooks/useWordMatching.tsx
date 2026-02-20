import React from 'react'

interface WordMatch {
  word: string
  isMatch: boolean
  isSpace: boolean
}

interface UseWordMatchingOptions {
  text: string
  query: string | null
}

export const useWordMatching = ({ text, query }: UseWordMatchingOptions) => {
  return React.useMemo(() => {
    if (!query) {
      return [{ word: text, isMatch: false, isSpace: false }]
    }

    const queryWords = query.toLowerCase().split(/\s+/).filter(Boolean)

    const textWords = text.split(/(\s+)/)

    return textWords.map(
      (word): WordMatch => ({
        word,
        isSpace: /\s+/.test(word),
        isMatch:
          !/\s+/.test(word) && queryWords.some((queryWord) => word.toLowerCase() === queryWord)
      })
    )
  }, [text, query])
}

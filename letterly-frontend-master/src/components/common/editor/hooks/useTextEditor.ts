import { useState, useCallback, useMemo, useEffect } from 'react'
import {
  createEditor,
  Range,
  Transforms,
  Element,
  Editor,
  NodeEntry,
  Node,
  Descendant,
  Text,
  Point,
  Path
} from 'slate'
import { withReact } from 'slate-react'
import { withHistory } from 'slate-history'
import { withComments } from '../plugins/withComments'
import { withLinks } from '../plugins/withLinks'
import { CommentElement, TooltipData, CustomDescendant, EditorMode } from '../types'
import { v4 as uuidv4 } from 'uuid'
import { useCommentsContext } from '../partials/comments-provider'
import { cleanupEmptyComments } from '../utils/cleanupEmptyComments'
import { isEmptyComment } from '../utils/isEmptyComment'
import { FeedbackKnowledgePointDto } from '@/services/LetterlyApi'
import { FEEDBACK_SOURCE_IDS } from '@/components/pages/coach/coach-dashboard/partials/assignments-dialogs/types'

interface TextMatch {
  range: Range
  text: string
  paragraphIndex: number
}

export const useTextEditor = (mode: EditorMode) => {
  const editor = useMemo(() => {
    const e = withLinks(withComments(withHistory(withReact(createEditor()))))

    const { deleteBackward, deleteForward, onChange, insertBreak } = e

    e.deleteBackward = (...args) => {
      deleteBackward(...args)
      cleanupEmptyComments(e)
    }

    e.deleteForward = (...args) => {
      deleteForward(...args)
      cleanupEmptyComments(e)
    }

    const clearInsertionMarks = () => {
      const marksToClear = [
        'bold',
        'italic',
        'underline',
        'strikethrough',
        'superscript',
        'subscript',
        'code',
        'highlight',
        'color',
        'backgroundColor'
      ] as const

      marksToClear.forEach((markKey) => {
        try {
          Editor.removeMark(e, markKey as any)
        } catch (err) {
          console.warn('failed to remove mark in insertBreak clear', markKey, err)
        }
      })
    }

    e.insertBreak = (...args) => {
      insertBreak(...args)
      try {
        clearInsertionMarks()
      } catch (err) {
        console.warn('failed to clear marks after line break', err)
      }
    }

    // Store the original onChange for error handling
    const originalOnChange = onChange
    e.onChange = () => {
      try {
        originalOnChange()
        cleanupEmptyComments(e)
      } catch (error) {
        console.error('Editor onChange error:', error)
      }
    }

    // Override the onChange property to always include error handling
    Object.defineProperty(e, 'onChange', {
      get() {
        return this._onChange
      },
      set(newOnChange) {
        this._onChange = (...args: any[]) => {
          try {
            newOnChange(...args)
          } catch (error) {
            console.error('Editor onChange error:', error)
          }
        }
      },
      configurable: true
    })

    // Set the initial onChange
    e.onChange = () => {
      try {
        originalOnChange()
        cleanupEmptyComments(e)
      } catch (error) {
        console.error('Editor onChange error:', error)
      }
    }

    return e
  }, [])

  const { updateCommentsData } = useCommentsContext()
  const [showCommentDialog, setShowCommentDialog] = useState(false)
  const [selectedRange, setSelectedRange] = useState<Range | null>(null)
  const [selectedComment, setSelectedComment] = useState<CommentElement | null>(null)
  const [tooltipData, setTooltipData] = useState<TooltipData | null>(null)
  const [comments, setComments] = useState<CommentElement[]>([])

  const normalizeQuotes = useCallback((text: string): string => {
    if (!text || typeof text !== 'string') {
      return ''
    }
    return text
      .replace(/[""]/g, '"')
      .replace(/['']/g, "'")
      .replace(/['']/g, "'")
      .replace(/[–—]/g, '-')
      .replace(/\u00A0/g, ' ')
  }, [])

  const extractPlainText = useCallback((nodes: Descendant[]): string => {
    if (!nodes || !Array.isArray(nodes)) {
      return ''
    }
    return nodes
      .map((node) => {
        if (Text.isText(node)) {
          return node.text
        }
        if (Element.isElement(node)) {
          return extractPlainText(node.children)
        }
        return ''
      })
      .join('')
  }, [])

  const getFullPlainText = useCallback((): string => {
    return extractPlainText(editor.children)
  }, [editor, extractPlainText])

  const findTextInSlateStructure = useCallback(
    (searchText: string): Range[] => {
      if (!searchText || typeof searchText !== 'string') {
        return []
      }

      const normalizedSearch = normalizeQuotes(searchText.toLowerCase())

      // Collect all text nodes
      const allNodes = Array.from(
        Editor.nodes(editor, {
          at: [],
          match: Text.isText
        })
      )

      const textNodes: Array<{ node: Text; path: Path }> = []

      allNodes.forEach(([node, path]) => {
        if (Text.isText(node)) {
          textNodes.push({ node, path })
        }
      })

      // Use getFullPlainText to get the complete text
      const accumulatedText = getFullPlainText()
      const normalizedAccumulated = normalizeQuotes(accumulatedText.toLowerCase())
      const foundIndex = normalizedAccumulated.indexOf(normalizedSearch)

      if (foundIndex === -1) return []

      // Map index back to slate range
      let currentIndex = 0
      let startPoint: Point | null = null
      let endPoint: Point | null = null

      for (const { node, path } of textNodes) {
        const nodeLength = node.text.length
        const nodeStartIndex = currentIndex
        const nodeEndIndex = currentIndex + nodeLength

        if (!startPoint && foundIndex >= nodeStartIndex && foundIndex < nodeEndIndex) {
          startPoint = { path, offset: foundIndex - nodeStartIndex }
        }

        if (startPoint && foundIndex + normalizedSearch.length <= nodeEndIndex) {
          endPoint = { path, offset: foundIndex + normalizedSearch.length - nodeStartIndex }
          break
        } else if (startPoint && foundIndex + normalizedSearch.length > nodeEndIndex) {
          // Text spans multiple nodes
          let remainingLength = normalizedSearch.length - (nodeEndIndex - foundIndex)
          let nextNodeIndex = textNodes.findIndex(({ path: p }) => p === path) + 1

          while (nextNodeIndex < textNodes.length && remainingLength > 0) {
            const nextNode = textNodes[nextNodeIndex]
            if (remainingLength <= nextNode.node.text.length) {
              endPoint = { path: nextNode.path, offset: remainingLength }
              break
            }
            remainingLength -= nextNode.node.text.length
            nextNodeIndex++
          }

          if (endPoint) break
        }

        currentIndex += nodeLength
      }

      if (startPoint && endPoint) {
        try {
          const range = Editor.range(editor, startPoint, endPoint)
          return [range]
        } catch (e) {
          console.warn('Error creating range:', e)
          return []
        }
      }

      return []
    },
    [editor, normalizeQuotes, getFullPlainText]
  )

  const findTextMatches = useCallback(
    (searchText: string): TextMatch[] => {
      const ranges = findTextInSlateStructure(searchText)

      if (!ranges || ranges.length === 0) {
        return []
      }

      return ranges.map((range) => {
        // Find which paragraph contains this range
        const [startNode] = Editor.node(editor, range.anchor.path.slice(0, 1))
        const paragraphIndex = editor.children.findIndex((child) => child === startNode)

        return {
          range,
          text: searchText,
          paragraphIndex
        }
      })
    },
    [editor, findTextInSlateStructure]
  )

  const addComment = useCallback(
    (commentText: string, knowledgePointId: string) => {
      if (selectedRange) {
        const sequenceOfText = Editor.string(editor, selectedRange)

        if (!sequenceOfText.trim()) {
          setShowCommentDialog(false)
          setSelectedRange(null)
          return
        }

        const commentElement: CommentElement = {
          type: 'comment',
          commentText,
          knowledgePointId,
          sequenceOfText,
          children: [],
          id: uuidv4(),
          source: FEEDBACK_SOURCE_IDS.COACH
        }

        Editor.withoutNormalizing(editor, () => {
          try {
            const [start, end] = Range.edges(selectedRange)
            const targetRange = Editor.range(editor, start, end)

            const overlappingComments = Array.from(
              Editor.nodes(editor, {
                at: targetRange,
                match: (n) => Element.isElement(n) && n.type === 'comment'
              })
            ).sort((a, b) => b[1].length - a[1].length)

            const currentRange = targetRange

            for (const [_, path] of overlappingComments) {
              try {
                const commentRange = Editor.range(editor, path)
                const intersection = Range.intersection(currentRange, commentRange)

                if (intersection) {
                  if (Range.includes(commentRange, currentRange.anchor)) {
                    const endPoint = currentRange.focus
                    Transforms.splitNodes(editor, {
                      at: endPoint,
                      match: (n) => Element.isElement(n) && n.type === 'comment',
                      always: true
                    })
                  }

                  if (Range.includes(commentRange, currentRange.focus)) {
                    const startPoint = currentRange.anchor
                    Transforms.splitNodes(editor, {
                      at: startPoint,
                      match: (n) => Element.isElement(n) && n.type === 'comment',
                      always: true
                    })
                  }
                }
              } catch (e) {
                console.error('Error handling overlapping comment:', e)
              }
            }

            try {
              const finalRange = Editor.range(editor, currentRange.anchor, currentRange.focus)
              Transforms.wrapNodes(editor, commentElement, {
                split: true,
                at: finalRange
              })
            } catch (e) {
              console.error('Error wrapping new comment:', e)
            }
          } catch (e) {
            console.error('Error in comment creation:', e)
          }
        })

        setShowCommentDialog(false)
        setSelectedRange(null)
      }
    },
    [editor, selectedRange]
  )

  const applyCommentToRange = useCallback(
    (range: Range, commentElement: CommentElement) => {
      const [start, end] = Range.edges(range)
      const targetRange = Editor.range(editor, start, end)

      const overlappingComments = Array.from(
        Editor.nodes(editor, {
          at: targetRange,
          match: (n) => Element.isElement(n) && n.type === 'comment'
        })
      ).sort((a, b) => b[1].length - a[1].length)

      for (const [_, path] of overlappingComments) {
        try {
          const commentRange = Editor.range(editor, path)
          const intersection = Range.intersection(targetRange, commentRange)

          if (intersection) {
            if (Range.includes(commentRange, targetRange.anchor)) {
              Transforms.splitNodes(editor, {
                at: targetRange.focus,
                match: (n) => Element.isElement(n) && n.type === 'comment',
                always: true
              })
            }

            if (Range.includes(commentRange, targetRange.focus)) {
              Transforms.splitNodes(editor, {
                at: targetRange.anchor,
                match: (n) => Element.isElement(n) && n.type === 'comment',
                always: true
              })
            }
          }
        } catch (e) {
          console.error('Error handling overlapping comment:', e)
        }
      }

      try {
        const finalRange = Editor.range(editor, targetRange.anchor, targetRange.focus)
        Transforms.wrapNodes(editor, commentElement, {
          split: true,
          at: finalRange
        })
      } catch (e) {
        console.error('Error wrapping comment:', e)
      }
    },
    [editor]
  )

  const refreshEditor = useCallback(() => {
    const currentContent = editor.children
    editor.children = []
    editor.children = currentContent
    editor.onChange()
  }, [editor])

  const removeAICommentsOnly = useCallback(() => {
    Editor.withoutNormalizing(editor, () => {
      const filterAIComments = ([node, path]: NodeEntry<Node>): CustomDescendant[] => {
        if (Editor.isEditor(node)) {
          return node.children.flatMap((child, index) =>
            filterAIComments([child, [...path, index]])
          )
        }

        if (!Element.isElement(node)) {
          return [node]
        }

        if (node.type === 'comment' && 'source' in node) {
          if (node.source === FEEDBACK_SOURCE_IDS.COACH) {
            return [
              {
                ...node,
                children: node.children.flatMap((child, index) =>
                  filterAIComments([child, [...path, index]])
                )
              }
            ]
          } else {
            return node.children
          }
        }

        return [
          {
            ...node,
            children: node.children.flatMap((child, index) =>
              filterAIComments([child, [...path, index]])
            )
          }
        ]
      }

      const newChildren = filterAIComments([editor, []])
      editor.children = newChildren
      cleanupEmptyComments(editor)
      refreshEditor()
    })
  }, [editor, refreshEditor])

  const clearAllComments = useCallback(() => {
    Editor.withoutNormalizing(editor, () => {
      const removeAllComments = ([node, path]: NodeEntry<Node>): CustomDescendant[] => {
        if (Editor.isEditor(node)) {
          return node.children.flatMap((child, index) =>
            removeAllComments([child, [...path, index]])
          )
        }

        if (!Element.isElement(node)) {
          return [node]
        }

        if (node.type === 'comment') {
          return node.children
        }

        return [
          {
            ...node,
            children: node.children.flatMap((child, index) =>
              removeAllComments([child, [...path, index]])
            )
          }
        ]
      }

      const newChildren = removeAllComments([editor, []])
      editor.children = newChildren
      cleanupEmptyComments(editor)
    })

    setComments([])
    refreshEditor()
  }, [editor, refreshEditor])

  const applyAIComments = useCallback(
    (aiComments: FeedbackKnowledgePointDto[]) => {
      if (!aiComments || !aiComments.length) {
        return
      }

      const sortedComments = [...aiComments]
        .filter((comment) => comment.sequenceOfText && comment.sequenceOfText.trim().length > 0)
        .sort((a, b) => b.sequenceOfText.length - a.sequenceOfText.length)

      if (sortedComments.length === 0) {
        return
      }

      const processedTexts = new Map<string, number>()

      Editor.withoutNormalizing(editor, () => {
        sortedComments.forEach((aiComment) => {
          try {
            const existingByContent = Array.from(
              Editor.nodes(editor, {
                match: (n) =>
                  Element.isElement(n) &&
                  n.type === 'comment' &&
                  n.commentText === aiComment.feedback &&
                  normalizeQuotes(n.sequenceOfText?.toLowerCase() || '') ===
                    normalizeQuotes(aiComment.sequenceOfText.toLowerCase()) &&
                  n.source ===
                    (aiComment.feedbackKnowledgePointSource?.id || FEEDBACK_SOURCE_IDS.AI)
              })
            )

            if (existingByContent.length > 0) {
              return
            }

            const textKey = normalizeQuotes(aiComment.sequenceOfText.toLowerCase().trim())

            if (processedTexts.has(textKey)) {
              return
            }

            const matches = findTextMatches(aiComment.sequenceOfText)

            if (matches.length === 0) {
              return
            }

            const match = matches[0]

            try {
              const rangeText = Editor.string(editor, match.range)
              const normalizedRangeText = normalizeQuotes(rangeText.toLowerCase())
              const normalizedSearchText = normalizeQuotes(aiComment.sequenceOfText.toLowerCase())

              if (normalizedRangeText !== normalizedSearchText) {
                return
              }

              const commentElement: CommentElement = {
                type: 'comment',
                commentText: aiComment.feedback,
                knowledgePointId: String(aiComment.knowledgePoint.id),
                sequenceOfText: aiComment.sequenceOfText,
                children: [],
                id: aiComment.id ? String(aiComment.id) : uuidv4(),
                source: aiComment.feedbackKnowledgePointSource?.id || FEEDBACK_SOURCE_IDS.AI
              }

              applyCommentToRange(match.range, commentElement)
              processedTexts.set(textKey, match.paragraphIndex)
            } catch (e) {
              console.error('Error applying comment:', e)
            }
          } catch (e) {
            console.error('Error processing AI comment:', aiComment, e)
          }
        })
      })

      refreshEditor()
    },
    [editor, findTextMatches, applyCommentToRange, normalizeQuotes, refreshEditor]
  )

  // Main strategy function
  const applyAICommentsWithStrategy = useCallback(
    (
      aiComments: FeedbackKnowledgePointDto[],
      strategy: 'replace' | 'merge' | 'skip' | 'onlyCoach' = 'merge'
    ) => {
      if (strategy === 'replace') {
        // Clear ALL comments (both AI and coach), then add new AI comments
        clearAllComments()
        applyAIComments(aiComments)
      } else if (strategy === 'merge') {
        // Merge new AI comments with ALL existing comments (both AI and coach)
        applyAIComments(aiComments)
      } else if (strategy === 'onlyCoach') {
        // First remove all AI comments, keep only coach comments
        // Then merge new AI comments with remaining coach comments
        removeAICommentsOnly()
        applyAIComments(aiComments)
      }
      // 'skip' strategy does nothing - keeps existing comments

      refreshEditor() // Always refresh editor after applying strategy
    },
    [applyAIComments, clearAllComments, removeAICommentsOnly, refreshEditor]
  )

  const editComment = useCallback(
    (editedComment: CommentElement) => {
      const updateCommentKeepingStructure = ([node, path]: NodeEntry<Node>): CustomDescendant[] => {
        if (Editor.isEditor(node)) {
          return node.children.flatMap((child, index) =>
            updateCommentKeepingStructure([child, [...path, index]])
          )
        }

        if (!Element.isElement(node)) {
          return [node]
        }

        if (node.type === 'comment' && node.id === editedComment.id) {
          return [
            {
              ...node,
              commentText: editedComment.commentText,
              knowledgePointId: editedComment.knowledgePointId,
              source: FEEDBACK_SOURCE_IDS.COACH,
              children: node.children
            }
          ]
        }

        return [
          {
            ...node,
            children: node.children.flatMap((child, index) =>
              updateCommentKeepingStructure([child, [...path, index]])
            )
          }
        ]
      }

      Editor.withoutNormalizing(editor, () => {
        const newChildren = updateCommentKeepingStructure([editor, []])
        editor.children = newChildren
      })

      setComments((prevComments) =>
        prevComments.map((comment) => (comment.id === editedComment.id ? editedComment : comment))
      )

      refreshEditor()
    },
    [editor, refreshEditor]
  )

  const deleteComment = useCallback(
    (commentIdToDelete: string) => {
      // Strategy 1: Try direct node search
      let commentNodes = Array.from(
        Editor.nodes(editor, {
          match: (n) => Element.isElement(n) && n.type === 'comment' && n.id === commentIdToDelete,
          reverse: true
        })
      )

      // Strategy 2: If no nodes found, try searching through all nodes manually
      if (commentNodes.length === 0) {
        const allNodes = Array.from(Editor.nodes(editor, { at: [] }))
        commentNodes = allNodes
          .filter(
            ([node]) =>
              Element.isElement(node) && node.type === 'comment' && node.id === commentIdToDelete
          )
          .reverse()
      }

      // Strategy 3: If still no nodes, try using the comments state
      if (commentNodes.length === 0) {
        const targetComment = comments.find((c) => c.id === commentIdToDelete)
        if (targetComment) {
          // Search by sequence of text as fallback
          const allCommentNodes = Array.from(
            Editor.nodes(editor, {
              match: (n) =>
                Element.isElement(n) &&
                n.type === 'comment' &&
                n.sequenceOfText === targetComment.sequenceOfText &&
                n.commentText === targetComment.commentText,
              reverse: true
            })
          )
          commentNodes = allCommentNodes
        }
      }

      if (commentNodes.length === 0) {
        console.error(`No comment nodes found with ID: ${commentIdToDelete}`)
        return
      }

      Editor.withoutNormalizing(editor, () => {
        // Delete each matching comment
        for (const [_node, path] of commentNodes) {
          try {
            // Verify path is still valid before deletion
            if (Editor.hasPath(editor, path)) {
              Transforms.unwrapNodes(editor, { at: path })
            } else {
              console.warn(`Path invalid:`, path)
            }
          } catch (e) {
            console.error('Error deleting comment:', e)
          }
        }

        cleanupEmptyComments(editor)
      })

      setComments((prevComments) =>
        prevComments.filter((comment) => comment.id !== commentIdToDelete)
      )

      refreshEditor()
    },
    [editor, refreshEditor, comments]
  )

  useEffect(() => {
    const extractComments = (nodes: Descendant[]): CommentElement[] => {
      return nodes.flatMap((node) => {
        if (Element.isElement(node) && node.type === 'comment' && !isEmptyComment(node)) {
          return [node, ...extractComments(node.children)]
        }
        if (Element.isElement(node) && node.children) {
          return extractComments(node.children)
        }
        return []
      })
    }

    const newComments = extractComments(editor.children)
    if (JSON.stringify(newComments) !== JSON.stringify(comments)) {
      setComments(newComments)
    }
  }, [editor.children, mode, comments])

  const handleCommentSelection = useCallback(() => {
    const { selection } = editor
    if (selection && !Range.isCollapsed(selection)) {
      setSelectedRange(selection)
      setShowCommentDialog(true)
    }
  }, [editor])

  const handleCloseDialog = useCallback(() => {
    setShowCommentDialog(false)
    setSelectedComment(null)
    setSelectedRange(null)
  }, [])

  const handleMouseLeave = useCallback(() => {
    setTooltipData(null)
  }, [])

  const handleCommentAction = useCallback(
    (commentText: string, knowledgePointId: string) => {
      setSelectedComment(null)
      addComment(commentText, knowledgePointId)
      setShowCommentDialog(false)
    },
    [addComment]
  )

  // Update comments context
  useEffect(() => {
    updateCommentsData({
      comments,
      editComment,
      deleteComment
    })
  }, [comments, mode, updateCommentsData, editComment, deleteComment])

  return {
    editor,
    showCommentDialog,
    setShowCommentDialog,
    selectedRange,
    setSelectedRange,
    selectedComment,
    setSelectedComment,
    tooltipData,
    setTooltipData,
    comments,
    setComments,
    normalizeQuotes,
    extractPlainText,
    getFullPlainText,
    findTextInSlateStructure,
    handleCommentSelection,
    handleCommentAction,
    handleCloseDialog,
    addComment,
    editComment,
    deleteComment,
    handleMouseLeave,
    applyAIComments,
    applyAICommentsWithStrategy,
    clearAllComments,
    findTextMatches,
    removeAICommentsOnly
  }
}

import React, { useImperativeHandle, forwardRef, useCallback, useEffect, useRef } from 'react'
import {
  Editor,
  Descendant,
  Element as SlateElement,
  Range,
  Transforms,
  Path,
  NodeEntry
} from 'slate'
import { Slate, Editable } from 'slate-react'
import Toolbar from './partials/toolbar'
import Element from './partials/element'
import Leaf from './partials/leaf'
import { Card, CardContent, CardFooter, CardHeader } from '@/components/ui/card'
import { CommentDialog } from './partials/comment-dialog'
import { Tooltip } from './partials/tooltip'
import { CommentElement, CustomEditorOptions, EditorConfig, EditorMode } from './types'
import { useTextEditor } from './hooks/useTextEditor'
import { Separator } from '@/components/ui/separator'
import { cn } from '@/utils/cn'
import { WordCounter } from './partials/word-counter'
import { useScope } from '@/hooks/useScope'
import CommentToolbar from './partials/comment-toolbar'
import { useCommentsContext } from './partials/comments-provider'
import { mergeConfigs } from './utils/merge-configs'
import { BASE_CONFIG } from './configs/base-config'
import { FeedbackKnowledgePointDto } from '@/services/LetterlyApi'
import type { CustomElement } from './types'
import {
  RetryFlags,
  RetryOption
} from '@/components/pages/coach/coach-dashboard/partials/assignments-dialogs/types'

interface TextEditorHandle extends Editor {
  applyAIComments: (comments: FeedbackKnowledgePointDto[]) => void
  clearAllComments: () => void
  findTextMatches: (searchText: string, paragraphNumber?: number) => any[]
  applyAICommentsWithStrategy: (
    comments: FeedbackKnowledgePointDto[],
    strategy: 'replace' | 'merge' | 'skip' | 'onlyCoach'
  ) => void
  removeAICommentsOnly: () => void
  getValue: () => Descendant[]
}

interface TextEditorProps extends CustomEditorOptions {
  mode?: EditorMode
  initialValue?: Descendant[]
  onChange?: (value: Descendant[]) => void
  editorClassName?: string
  isError?: boolean
  editorHeight?: number
  config?: EditorConfig
  initialAIComments?: FeedbackKnowledgePointDto[]
  retryFlags?: RetryFlags
  retryOption?: RetryOption
  updatedAIComments?: FeedbackKnowledgePointDto[]
}

const TextEditor = forwardRef<TextEditorHandle, TextEditorProps>(
  (
    {
      mode = 'editor',
      initialValue = [{ type: 'paragraph', children: [{ text: '' }] }],
      onChange,
      editorClassName,
      editorHeight,
      isError = false,
      config,
      customDefaultColors,
      initialAIComments,
      retryFlags,
      retryOption,
      updatedAIComments
    },
    ref
  ) => {
    const {
      editor,
      showCommentDialog,
      tooltipData,
      setSelectedComment,
      setShowCommentDialog,
      handleCommentSelection,
      handleCommentAction,
      handleCloseDialog,
      handleMouseLeave,
      setTooltipData,
      applyAIComments,
      clearAllComments,
      findTextMatches,
      applyAICommentsWithStrategy,
      removeAICommentsOnly
    } = useTextEditor(mode)

    const { setCommentOpen } = useCommentsContext()
    const { isStudentScope } = useScope()

    const clearInsertionMarks = useCallback(() => {
      if (!editor.selection || !Range.isCollapsed(editor.selection)) return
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
          Editor.removeMark(editor, markKey as any)
        } catch (err) {
          console.warn('failed to remove mark', markKey, err)
        }
      })
    }, [editor])

    useImperativeHandle(
      ref,
      () => ({
        ...editor,
        applyAIComments,
        clearAllComments,
        findTextMatches,
        applyAICommentsWithStrategy,
        removeAICommentsOnly,
        getValue: () => editor.children
      }),
      [
        editor,
        applyAIComments,
        clearAllComments,
        findTextMatches,
        applyAICommentsWithStrategy,
        removeAICommentsOnly
      ]
    )

    useEffect(() => {
      clearInsertionMarks()
      if (initialAIComments && initialAIComments.length > 0) {
        applyAICommentsWithStrategy(initialAIComments, 'merge')
      }
    }, [])

    // Handle AI retry updates
    useEffect(() => {
      if (retryFlags && updatedAIComments) {
        if (retryFlags.clearAll) {
          // Clear all comments (both AI and coach) and apply new AI comments
          applyAICommentsWithStrategy(updatedAIComments, 'replace')
        } else if (retryFlags.preserveCoach) {
          // Remove only AI comments, keep coach comments, add new AI
          applyAICommentsWithStrategy(updatedAIComments, 'onlyCoach')
        }
      }
    }, [retryFlags, retryOption, updatedAIComments, applyAICommentsWithStrategy])

    const handleCommentClick = useCallback(
      (commentId: string) => {
        const nodes = Array.from(
          Editor.nodes(editor, {
            at: [],
            match: (n) =>
              SlateElement.isElement(n) && n.type === 'comment' && 'id' in n && n.id === commentId
          })
        )

        if (nodes.length > 0) {
          const [node] = nodes[0]
          setSelectedComment(node as CommentElement)
          setCommentOpen(commentId)
        }
      },
      [editor, setSelectedComment]
    )

    const renderElement = useCallback(
      (props: any) => (
        <Element
          {...props}
          setTooltipData={setTooltipData}
          onCommentClick={mode !== 'editor' ? handleCommentClick : undefined}
        />
      ),
      [setTooltipData, handleCommentClick, mode]
    )

    const renderLeaf = useCallback((props: any) => <Leaf {...props} />, [])

    const handleOpenDialog = useCallback(() => {
      if (mode === 'commentOnly') {
        handleCommentSelection()
        setShowCommentDialog(true)
      }
    }, [mode, handleCommentSelection, setShowCommentDialog])

    const editorConfig = mergeConfigs(BASE_CONFIG, config)

    const toolbarHeight = mode === 'editor' ? 70 : 0
    const wordCountHeight = isStudentScope ? 33 : 0
    const finalEditorHeight = editorHeight
      ? editorHeight - toolbarHeight - wordCountHeight
      : undefined

    const lastEmptyListEnterRef = useRef(false)

    const isTypedElement = (n: unknown): n is CustomElement =>
      SlateElement.isElement(n) && 'type' in (n as Record<string, unknown>)

    const isListItem = (n: unknown): n is CustomElement =>
      isTypedElement(n) && n.type === 'list-item'

    const isListContainer = (n: unknown): n is CustomElement =>
      isTypedElement(n) && (n.type === 'bulleted-list' || n.type === 'numbered-list')

    const handleKeyDown = useCallback(
      (event: React.KeyboardEvent) => {
        if (event.key === 'Enter') {
          const { selection } = editor
          if (!selection) {
            lastEmptyListEnterRef.current = false
            return
          }

          const listItemEntry = Editor.above(editor, {
            at: selection,
            match: isListItem
          }) as NodeEntry<CustomElement> | undefined

          if (listItemEntry) {
            const [, listItemPath] = listItemEntry
            const isEmpty = Editor.string(editor, listItemPath).trim() === ''

            if (isEmpty) {
              if (lastEmptyListEnterRef.current) {
                event.preventDefault()
                lastEmptyListEnterRef.current = false
                Editor.withoutNormalizing(editor, () => {
                  try {
                    const currentListEntry = Editor.above(editor, {
                      at: listItemPath,
                      match: isListContainer
                    }) as NodeEntry<CustomElement> | undefined

                    const [, listPath] = currentListEntry || []

                    Transforms.removeNodes(editor, {
                      at: listItemPath
                    })

                    if (listPath) {
                      const insertPath = Path.next(listPath)
                      Transforms.insertNodes(
                        editor,
                        { type: 'paragraph', children: [{ text: '' }] } as unknown as CustomElement,
                        { at: insertPath }
                      )
                      try {
                        const startPoint = Editor.start(editor, insertPath)
                        Transforms.select(editor, startPoint)
                      } catch (e) {
                        console.warn('failed to select paragraph after list exit', e)
                      }
                    }
                  } catch (err) {
                    console.warn('failed to exit list on double Enter', err)
                  }
                })
                return
              }
              event.preventDefault()
              lastEmptyListEnterRef.current = true
              return
            } else {
              lastEmptyListEnterRef.current = false
            }
          } else {
            lastEmptyListEnterRef.current = false
          }
        } else if (event.key !== 'Shift') {
          lastEmptyListEnterRef.current = false
        }
      },
      [editor]
    )

    return (
      <React.Fragment>
        <Card className={isError ? 'border-primary' : ''}>
          <CardContent className="p-0 relative">
            <Slate editor={editor} initialValue={initialValue} onChange={onChange}>
              {mode === 'editor' && (
                <CardHeader className="px-1 py-0">
                  <Toolbar config={editorConfig} customDefaultColors={customDefaultColors} />
                  <Separator className="my-0" />
                </CardHeader>
              )}

              <Editable
                data-testid="slate-editor"
                className={cn(
                  'min-h-[180px] overflow-y-auto p-4 focus:outline-none break-words',
                  editorClassName
                )}
                {...(finalEditorHeight && {
                  style: { height: `${finalEditorHeight}px`, maxHeight: `${finalEditorHeight}px` }
                })}
                renderElement={renderElement}
                renderLeaf={renderLeaf}
                readOnly={mode === 'readOnly' || mode === 'commentOnly'}
                onFocus={() => {
                  if ((editor as any).suppressClearOnFocus) {
                    ;(editor as any).suppressClearOnFocus = false
                    return
                  }
                  clearInsertionMarks()
                }}
                onKeyDown={handleKeyDown}
                onMouseLeave={handleMouseLeave}
              />

              <CommentToolbar
                selection={editor.selection}
                onAddComment={handleOpenDialog}
                mode={mode}
              />
            </Slate>
          </CardContent>

          {isStudentScope && (
            <CardFooter className="pb-0 px-3 flex-col my-1">
              <Separator className="my-0" />
              <WordCounter editor={editor} />
            </CardFooter>
          )}

          {showCommentDialog && (
            <CommentDialog onClose={handleCloseDialog} onAddComment={handleCommentAction} />
          )}

          <Tooltip data={tooltipData} />
        </Card>
      </React.Fragment>
    )
  }
)

TextEditor.displayName = 'TextEditor'

export default TextEditor

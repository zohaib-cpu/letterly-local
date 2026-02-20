import { useCallback } from 'react'
import { Editor, Transforms, Element as SlateElement, Range, Path, Text, Point } from 'slate'
import { CustomElement, MarkFormat, BlockFormat, LinkElement } from '../types'
import { useSlate } from 'slate-react'

export const useEditorControls = () => {
  const editor = useSlate()

  const isMarkActive = useCallback(
    (format: MarkFormat) => {
      const marks = Editor.marks(editor)
      return marks ? marks[format] === true : false
    },
    [editor]
  )

  const toggleMark = useCallback(
    (format: MarkFormat) => {
      try {
        const isActive = isMarkActive(format)
        if (isActive) {
          Editor.removeMark(editor, format)
        } else {
          Editor.addMark(editor, format, true)
        }
      } catch (error) {
        console.error('Error toggling mark:', error)
      }
    },
    [editor, isMarkActive]
  )

  const isBlockActive = useCallback(
    (format: BlockFormat) => {
      const { selection } = editor
      if (!selection) return false

      const [match] = Array.from(
        Editor.nodes(editor, {
          at: Editor.unhangRange(editor, selection),
          match: (n) => !Editor.isEditor(n) && SlateElement.isElement(n) && n.type === format
        })
      )

      return !!match
    },
    [editor]
  )

  const toggleBlock = useCallback(
    (format: BlockFormat) => {
      const isActive = isBlockActive(format)

      Transforms.setNodes<CustomElement>(
        editor,
        { type: isActive ? 'paragraph' : format },
        {
          match: (n) =>
            !Editor.isEditor(n) && SlateElement.isElement(n) && Editor.isBlock(editor, n)
        }
      )
    },
    [editor, isBlockActive]
  )

  const changeFont = useCallback(
    (fontFamily: string) => {
      Transforms.setNodes(
        editor,
        { fontFamily },
        {
          match: (n) => !Editor.isEditor(n) && SlateElement.isElement(n)
        }
      )
    },
    [editor]
  )

  const changeFontSize = useCallback(
    (fontSize: string) => {
      Transforms.setNodes(
        editor,
        { fontSize },
        {
          match: (n) => !Editor.isEditor(n) && SlateElement.isElement(n)
        }
      )
    },
    [editor]
  )

  const changeTextColor = useCallback(
    (textColor: string) => {
      if (!textColor) {
        Editor.removeMark(editor, 'color')
        return
      }

      const { selection } = editor
      if (!selection) {
        Editor.addMark(editor, 'color', textColor)
        return
      }

      const getBackgroundAtSelection = (): string | undefined => {
        const marks = Editor.marks(editor)
        if (marks && (marks as any).backgroundColor) return (marks as any).backgroundColor as string
        try {
          const point: Point = selection.anchor
          const [node] = Editor.node(editor, point.path)
          if (Text.isText(node) && (node as any).backgroundColor)
            return (node as any).backgroundColor
        } catch (err) {
          console.warn('read backgroundColor at selection failed', err)
        }
        const textNodes = Array.from(Editor.nodes(editor, { at: selection, match: Text.isText }))
        for (const [n] of textNodes) {
          const t: any = n
          if (t && t.backgroundColor) return t.backgroundColor as string
        }
        return undefined
      }

      const preservedBackground = getBackgroundAtSelection()

      Editor.withoutNormalizing(editor, () => {
        Editor.addMark(editor, 'color', textColor)
        if (preservedBackground) Editor.addMark(editor, 'backgroundColor', preservedBackground)
      })
    },
    [editor]
  )

  const changeBackgroundColor = useCallback(
    (bgColor: string) => {
      if (!bgColor) {
        Editor.removeMark(editor, 'backgroundColor')
        return
      }

      const { selection } = editor
      if (!selection) {
        Editor.addMark(editor, 'backgroundColor', bgColor)
        return
      }

      const getColorAtSelection = (): string | undefined => {
        const marks = Editor.marks(editor)
        if (marks && (marks as any).color) return (marks as any).color as string
        try {
          const point: Point = selection.anchor
          const [node] = Editor.node(editor, point.path)
          if (Text.isText(node) && (node as any).color) return (node as any).color
        } catch (err) {
          console.warn('read color at selection failed', err)
        }
        const textNodes = Array.from(Editor.nodes(editor, { at: selection, match: Text.isText }))
        for (const [n] of textNodes) {
          const t: any = n
          if (t && t.color) return t.color as string
        }
        return undefined
      }

      const preservedTextColor = getColorAtSelection()

      Editor.withoutNormalizing(editor, () => {
        Editor.addMark(editor, 'backgroundColor', bgColor)
        if (preservedTextColor) Editor.addMark(editor, 'color', preservedTextColor)
      })
    },
    [editor]
  )

  const changeLineSpacing = useCallback(
    (lineHeight: string) => {
      if (editor.selection) {
        const matches = Array.from(
          Editor.nodes(editor, {
            match: (n) =>
              !Editor.isEditor(n) &&
              SlateElement.isElement(n) &&
              (n.type === 'paragraph' || n.type.startsWith('heading')),
            mode: 'lowest'
          })
        )

        if (matches.length > 0) {
          const [, path] = matches[0]
          Transforms.setNodes(
            editor,
            { lineHeight: lineHeight === 'normal' ? undefined : lineHeight },
            { at: path }
          )
        }
      }
    },
    [editor]
  )

  const toggleAlignment = useCallback(
    (alignment: 'left' | 'center' | 'right' | 'justify') => {
      Transforms.setNodes(
        editor,
        { align: alignment },
        {
          match: (n) =>
            !Editor.isEditor(n) && SlateElement.isElement(n) && Editor.isBlock(editor, n)
        }
      )
    },
    [editor]
  )

  const isAlignmentActive = useCallback(
    (alignment: 'left' | 'center' | 'right' | 'justify') => {
      const { selection } = editor
      if (!selection) return false

      const [match] = Array.from(
        Editor.nodes(editor, {
          at: Editor.unhangRange(editor, selection),
          match: (n) =>
            !Editor.isEditor(n) &&
            SlateElement.isElement(n) &&
            'align' in n &&
            n.align === alignment
        })
      )

      return !!match
    },
    [editor]
  )

  const toggleList = useCallback(
    (format: 'bulleted-list' | 'numbered-list') => {
      const isActive = isBlockActive(format)

      if (isActive) {
        // Convert list back to paragraph
        Transforms.unwrapNodes(editor, {
          match: (n) =>
            !Editor.isEditor(n) &&
            SlateElement.isElement(n) &&
            (n.type === 'bulleted-list' || n.type === 'numbered-list'),
          split: true
        })

        Transforms.setNodes(editor, { type: 'paragraph' })
      } else {
        // Convert to list
        const isOtherListActive = isBlockActive(
          format === 'bulleted-list' ? 'numbered-list' : 'bulleted-list'
        )

        if (isOtherListActive) {
          // Switch list type
          Transforms.setNodes(
            editor,
            { type: format },
            {
              match: (n) =>
                !Editor.isEditor(n) &&
                SlateElement.isElement(n) &&
                (n.type === 'bulleted-list' || n.type === 'numbered-list')
            }
          )
        } else {
          // Create new list
          Transforms.setNodes(editor, { type: 'list-item' })
          Transforms.wrapNodes(editor, { type: format, children: [] })
        }
      }
    },
    [editor, isBlockActive]
  )

  const insertLink = useCallback(
    (url: string, customText?: string) => {
      if (!editor.selection) {
        const endPoint = Editor.end(editor, [])
        Transforms.select(editor, endPoint)
      }
      const { selection } = editor
      if (!selection) return
      const isCollapsed = Range.isCollapsed(selection)
      if (isCollapsed) {
        const linkText = customText || url
        const link: LinkElement = { type: 'link', url, children: [{ text: linkText }] }
        Transforms.insertNodes(editor, link)
      } else {
        const link: LinkElement = { type: 'link', url, children: [] }
        Transforms.wrapNodes(editor, link, { split: true })
        Transforms.collapse(editor, { edge: 'end' })
      }

      try {
        const linkEntry = Editor.above(editor, {
          match: (n) => SlateElement.isElement(n) && (n as any).type === 'link'
        })

        if (linkEntry) {
          const [, linkPath] = linkEntry
          const afterPoint = Editor.after(editor, linkPath)
          if (afterPoint) {
            Transforms.select(editor, afterPoint)
          } else {
            try {
              Transforms.insertNodes(editor, { text: '' }, { at: Path.next(linkPath) })
              const nextPoint = Editor.after(editor, linkPath)
              if (nextPoint) {
                Transforms.select(editor, nextPoint)
              }
            } catch (err) {
              console.warn('link trailing text insertion failed', err)
            }
          }
        }
      } catch (err) {
        console.warn('link caret positioning failed', err)
      }
    },
    [editor]
  )

  const removeLink = useCallback(() => {
    Transforms.unwrapNodes(editor, {
      match: (n) => !Editor.isEditor(n) && SlateElement.isElement(n) && n.type === 'link'
    })
  }, [editor])

  const isLinkActive = useCallback(() => {
    const { selection } = editor
    if (!selection) return false

    const [match] = Array.from(
      Editor.nodes(editor, {
        at: Editor.unhangRange(editor, selection),
        match: (n) => !Editor.isEditor(n) && SlateElement.isElement(n) && n.type === 'link'
      })
    )

    return !!match
  }, [editor])

  return {
    isMarkActive,
    toggleMark,
    isBlockActive,
    toggleBlock,
    changeFont,
    changeFontSize,
    changeTextColor,
    changeBackgroundColor,
    changeLineSpacing,
    toggleAlignment,
    isAlignmentActive,
    toggleList,
    insertLink,
    removeLink,
    isLinkActive
  }
}

import { BaseEditor, Descendant } from 'slate'
import { ReactEditor } from 'slate-react'
import { HistoryEditor } from 'slate-history'

export type CustomEditor = BaseEditor & ReactEditor & HistoryEditor

export type ParagraphElement = {
  type: 'paragraph'
  children: Descendant[]
  fontFamily?: string
  fontSize?: string
  align?: 'left' | 'center' | 'right' | 'justify'
  lineHeight?: string
}

export type HeadingElement = {
  type:
    | 'heading-one'
    | 'heading-two'
    | 'heading-three'
    | 'heading-four'
    | 'heading-five'
    | 'heading-six'
  children: Descendant[]
  fontFamily?: string
  fontSize?: string
  align?: 'left' | 'center' | 'right' | 'justify'
  lineHeight?: string
}

export type ListElement = {
  type: 'bulleted-list' | 'numbered-list'
  children: Descendant[]
  align?: 'left' | 'center' | 'right' | 'justify'
}

export type ListItemElement = {
  type: 'list-item'
  children: Descendant[]
}

export type BlockquoteElement = {
  type: 'blockquote'
  children: Descendant[]
  align?: 'left' | 'center' | 'right' | 'justify'
}

export type CodeBlockElement = {
  type: 'code-block'
  children: Descendant[]
  language?: string
}

export type LinkElement = {
  type: 'link'
  url: string
  children: Descendant[]
}

export type CommentElement = {
  type: 'comment'
  id: string
  commentText: string
  sequenceOfText: string
  knowledgePointId?: string // Legacy field for backward compatibility
  knowledgePoint?: {
    id: number
    code: string
    knowledgePointName: string
    knowledgePointClassification?: {
      id: number
      code: string
      knowledgePointClassificationName: string
      order: number
    }
    order: number
  }
  source: number
  children: Descendant[]
}

export type CustomElement =
  | ParagraphElement
  | HeadingElement
  | ListElement
  | ListItemElement
  | BlockquoteElement
  | CodeBlockElement
  | LinkElement
  | CommentElement

export type FormattedText = {
  text: string
  bold?: boolean
  italic?: boolean
  underline?: boolean
  strikethrough?: boolean
  superscript?: boolean
  subscript?: boolean
  code?: boolean
  highlight?: boolean
  color?: string
  backgroundColor?: string
}

export type CustomText = FormattedText
export type MarkFormat = keyof Omit<FormattedText, 'text'>
export type BlockFormat = CustomElement['type']

export type EditorMode = 'editor' | 'commentOnly' | 'readOnly'

declare module 'slate' {
  interface CustomTypes {
    Editor: CustomEditor
    Element: CustomElement
    Text: CustomText
  }
}

export type CustomDescendant = CustomElement | CustomText

export type TooltipData = {
  text: string
  element: CustomElement
  domRef: HTMLElement | null
}

export interface GroupedComment {
  id: string
  comments: CommentElement[]
}

export interface EditorFeatureConfig {
  enabled: boolean
  options?: Record<string, any>
}

export interface EditorConfig {
  features: {
    fileImport?: EditorFeatureConfig
    formatting?: EditorFeatureConfig
    headings?: EditorFeatureConfig
    fontStyles?: EditorFeatureConfig
    fontSize?: EditorFeatureConfig
    undo?: EditorFeatureConfig
    textColor?: {
      enabled: boolean
    }
    backgroundColor?: {
      enabled: boolean
    }
    alignment?: EditorFeatureConfig
    lists?: EditorFeatureConfig
    blockquote?: EditorFeatureConfig
    codeBlock?: EditorFeatureConfig
    links?: EditorFeatureConfig
    lineSpacing?: EditorFeatureConfig
  }
}

export interface CustomEditorOptions {
  customDefaultColors?: {
    defaultTextColor?: string
    forceStrikethroughColor?: string
  }
}

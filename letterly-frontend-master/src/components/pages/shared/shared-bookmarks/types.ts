import type { UniqueIdentifier } from '@dnd-kit/core'
import type { MutableRefObject } from 'react'
import { BookmarkDto } from '@/services/LetterlyApi'

export interface NewFolderProps {
  folderName: string
}

export interface TreeItem {
  id: UniqueIdentifier
  bookmarkName: string
  bookmarks: TreeItem[]
  bookmarkType: BookmarkDto['bookmarkType']
  collapsed?: boolean
}

export type TreeItems = TreeItem[]

export interface FlattenedItem extends TreeItem {
  parentId: UniqueIdentifier | null
  depth: number
  index: number
  isLastChild?: boolean
  hasSiblings?: boolean
  hasChilds?: boolean
  isLastSibling?: boolean
  isFolder?: boolean
  bookmarkName: string
  bookmarkRelationId?: number | string
}

export type SensorContext = MutableRefObject<{
  items: FlattenedItem[]
  offset: number
}>

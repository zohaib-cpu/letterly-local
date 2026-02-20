import { UniqueIdentifier } from '@dnd-kit/core'
import { arrayMove } from '@dnd-kit/sortable'

import type { FlattenedItem, TreeItem, TreeItems } from '../types'

export function isClient() {
  return typeof window !== 'undefined'
}

export const iOS = isClient() ? /iPad|iPhone|iPod/.test(navigator.platform) : false

function getDragDepth(offset: number, indentationWidth: number) {
  return Math.round(offset / indentationWidth)
}

export function getProjection(
  items: FlattenedItem[],
  activeId: UniqueIdentifier,
  overId: UniqueIdentifier,
  dragOffset: number,
  indentationWidth: number
) {
  const overItemIndex = items.findIndex(({ id }) => id === overId)
  const activeItemIndex = items.findIndex(({ id }) => id === activeId)
  const activeItem = items[activeItemIndex]
  const newItems = arrayMove(items, activeItemIndex, overItemIndex)
  const previousItem = newItems[overItemIndex - 1]
  const nextItem = newItems[overItemIndex + 1]
  const dragDepth = getDragDepth(dragOffset, indentationWidth)
  const projectedDepth = activeItem.depth + dragDepth
  const maxDepth = getMaxDepth({
    previousItem
  })
  const minDepth = getMinDepth({ nextItem })
  let depth = projectedDepth

  if (projectedDepth >= maxDepth) {
    depth = maxDepth
  } else if (projectedDepth < minDepth) {
    depth = minDepth
  }

  return { depth, maxDepth, minDepth, parentId: getParentId() }

  function getParentId() {
    if (depth === 0 || !previousItem) {
      return null
    }

    if (depth === previousItem.depth) {
      return previousItem.parentId
    }

    if (depth > previousItem.depth) {
      return previousItem.id
    }

    const newParent = newItems
      .slice(0, overItemIndex)
      .reverse()
      .find((item) => item.depth === depth)?.parentId

    return newParent ?? null
  }
}

function getMaxDepth({ previousItem }: { previousItem: FlattenedItem }) {
  if (previousItem) {
    return previousItem.depth + 1
  }

  return 0
}

function getMinDepth({ nextItem }: { nextItem: FlattenedItem }) {
  if (nextItem) {
    return nextItem.depth
  }

  return 0
}

function flatten(
  items: TreeItems,
  parentId: UniqueIdentifier | null = null,
  depth = 0
): FlattenedItem[] {
  // eslint-disable-next-line @typescript-eslint/ban-ts-comment
  // @ts-ignore
  return items.reduce<FlattenedItem[]>((acc, item, index) => {
    return [
      ...acc,
      { ...item, parentId, depth, index },
      ...flatten(item.bookmarks, item.id, depth + 1)
    ]
  }, [])
}

export function flattenTree(items: TreeItems): FlattenedItem[] {
  return flatten(items)
}

export function buildTree(flattenedItems: FlattenedItem[]): TreeItems {
  const root: TreeItem = {
    id: 'root',
    bookmarks: [],
    bookmarkName: '',
    bookmarkType: { id: 0, code: '', bookmarkType: '' }
  }
  const nodes: Record<string, TreeItem> = { [root.id]: root }
  const items = flattenedItems.map((item) => ({ ...item, bookmarks: [] }))

  for (const item of items) {
    const { id, bookmarks } = item
    const parentId = item.parentId ?? root.id
    const parent = nodes[parentId] ?? findItem(items, parentId)

    // eslint-disable-next-line @typescript-eslint/ban-ts-comment
    // @ts-ignore
    nodes[id] = { id, bookmarks }
    parent.bookmarks.push(item)
  }

  return root.bookmarks
}

export function findItem(items: TreeItem[], itemId: UniqueIdentifier) {
  return items.find(({ id }) => id === itemId)
}

export function findItemDeep(items: TreeItems, itemId: UniqueIdentifier): TreeItem | undefined {
  for (const item of items) {
    const { id, bookmarks } = item

    if (id === itemId) {
      return item
    }

    if (bookmarks.length) {
      const child = findItemDeep(bookmarks, itemId)

      if (child) {
        return child
      }
    }
  }

  return undefined
}

export function removeItem(items: TreeItems, id: UniqueIdentifier) {
  const newItems = []

  for (const item of items) {
    if (item.id === id) {
      continue
    }

    if (item.bookmarks.length) {
      item.bookmarks = removeItem(item.bookmarks, id)
    }

    newItems.push(item)
  }

  return newItems
}

export function setProperty<T extends FlattenedItem>(
  items: T[],
  id: UniqueIdentifier,
  property: keyof T,
  setter: (value: T[keyof T]) => T[keyof T]
): T[] {
  return items.map((item) => {
    if (item.id === id) {
      return { ...item, [property]: setter(item[property]) }
    }
    if (item.bookmarks.length) {
      // eslint-disable-next-line @typescript-eslint/ban-ts-comment
      // @ts-ignore
      return { ...item, bookmarks: setProperty(item.bookmarks, id, property, setter) }
    }
    return item
  })
}

function countChildren(items: TreeItem[], count = 0): number {
  return items.reduce((acc, { bookmarks }) => {
    if (bookmarks.length) {
      return countChildren(bookmarks, acc + 1)
    }

    return acc + 1
  }, count)
}

export function getChildCount(items: TreeItems, id: UniqueIdentifier) {
  const item = findItemDeep(items, id)

  return item ? countChildren(item.bookmarks) : 0
}

export function removeChildrenOf(items: FlattenedItem[], ids: UniqueIdentifier[]) {
  const excludeParentIds = [...ids]

  return items.filter((item) => {
    if (item.parentId && excludeParentIds.includes(item.parentId)) {
      if (item.bookmarks.length) {
        excludeParentIds.push(item.id)
      }
      return false
    }

    return true
  })
}

export function findItemById(items: TreeItems, id: UniqueIdentifier): TreeItem | undefined {
  for (const item of items) {
    if (item.id === id) {
      return item
    }
    if (item.bookmarks?.length) {
      const foundChild = findItemById(item.bookmarks, id)
      if (foundChild) {
        return foundChild
      }
    }
  }
  return undefined
}

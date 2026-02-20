'use client'

import React, { useEffect, useMemo, useRef, useState } from 'react'
import { createPortal } from 'react-dom'
import {
  Announcements,
  DndContext,
  closestCenter,
  KeyboardSensor,
  PointerSensor,
  useSensor,
  useSensors,
  DragStartEvent,
  DragOverlay,
  DragMoveEvent,
  DragEndEvent,
  DragOverEvent,
  MeasuringStrategy,
  DropAnimation,
  Modifier,
  defaultDropAnimation,
  UniqueIdentifier
} from '@dnd-kit/core'
import { SortableContext, arrayMove, verticalListSortingStrategy } from '@dnd-kit/sortable'
import { CSS } from '@dnd-kit/utilities'

import { SortableTreeItem } from './sortable-tree-item'
import { sortableTreeKeyboardCoordinates } from '../utils/keyboard-coordinates'
import { useOrganization } from '../../../../../hooks/useOrganization'
import { generateNavigationLink } from '../../../../../hooks/useRedirectLink'
import { useScope } from '../../../../../hooks/useScope'
import type { FlattenedItem, SensorContext, TreeItems } from '../types'
import {
  buildTree,
  flattenTree,
  getProjection,
  getChildCount,
  removeItem,
  removeChildrenOf,
  setProperty,
  findItemById
} from '../utils/utilities'
import { BookmarksHeaders } from './bookmarks-headers'
import { NotFound } from '@/components/common/not-found/NotFound'
import { useSubmitDeleteBookmark } from '../hooks/useSubmitDeleteBookmark'
import { useSubmitUpdateBookmark } from '../hooks/useSubmitUpdateBookmark'
import { useUpdateReorderBookmarks } from '../hooks/useUpdateReorderBookmarks'

const measuring = {
  droppable: {
    strategy: MeasuringStrategy.Always
  }
}

const dropAnimationConfig: DropAnimation = {
  keyframes({ transform }) {
    return [
      { opacity: 1, transform: CSS.Transform.toString(transform.initial) },
      {
        opacity: 0,
        transform: CSS.Transform.toString({
          ...transform.final,
          x: transform.final.x + 5,
          y: transform.final.y + 5
        })
      }
    ]
  },
  easing: 'ease-out',
  sideEffects({ active }) {
    active.node.animate([{ opacity: 0 }, { opacity: 1 }], {
      duration: defaultDropAnimation.duration,
      easing: defaultDropAnimation.easing
    })
  }
}

interface Props {
  collapsible?: boolean
  data?: TreeItems
  indentationWidth?: number
  indicator?: boolean
  removable?: boolean
  search: string
  setSearch: (e: any) => void
}

export function BookmarksView({
  collapsible,
  data = [],
  indicator = false,
  indentationWidth = 75,
  search,
  setSearch,
  removable
}: Props) {
  const { submitDeleteBookmark } = useSubmitDeleteBookmark()
  const { submitChangeFolder } = useSubmitUpdateBookmark()
  const { submitChangeOrder } = useUpdateReorderBookmarks()

  const { organization } = useOrganization()
  const { isStudentScope, isCoachScope } = useScope()
  const [items, setItems] = useState(() => setAllCollapsed(data, false))
  const [activeId, setActiveId] = useState<UniqueIdentifier | null>(null)
  const [overId, setOverId] = useState<UniqueIdentifier | null>(null)
  const [offsetLeft, setOffsetLeft] = useState(0)
  const [currentPosition, setCurrentPosition] = useState<{
    parentId: UniqueIdentifier | null
    overId: UniqueIdentifier
  } | null>(null)

  const flattenedItems = useMemo(() => {
    const flattenedTree = flattenTree(items)
    const collapsedItems = flattenedTree.reduce<string[]>(
      // eslint-disable-next-line @typescript-eslint/ban-ts-comment
      // @ts-expect-error
      (acc, { bookmarks, collapsed, id }) => (collapsed && bookmarks.length ? [...acc, id] : acc),
      []
    )

    const filteredItems = flattenedTree.filter((item) => {
      if (!search) return true
      if (item.bookmarkName.toString().toLowerCase().includes(search.toLowerCase())) return true
      if (item.collapsed) return false
      return item.bookmarks?.some((child) =>
        child.bookmarkName.toString().toLowerCase().includes(search.toLowerCase())
      )
    })
    const itemsWithUpdatedBranchInfo = filteredItems.map((item, index, array) => {
      let isLastChild = false
      let hasSiblings = false
      let hasChilds = false
      let isLastSibling = true // Zakładamy, że jest ostatni, dopóki nie udowodnimy inaczej

      // Sprawdzamy, czy to jest ostatni element lub następny element ma głębokość 0
      if (index === array.length - 1 || array[index + 1].depth === 0) {
        let parentIndex = index
        while (parentIndex >= 0 && array[parentIndex].depth > 0) {
          parentIndex--
        }
        if (parentIndex >= 0 && array[parentIndex].depth === 0) {
          isLastChild = true
        }
      }

      // Sprawdzamy rodzeństwo i czy jest ostatnim z rodzeństwa
      let siblingCount = 0
      for (let i = index + 1; i < array.length; i++) {
        if (array[i].depth < item.depth) {
          // Znaleźliśmy element o mniejszej głębokości, więc kończymy sprawdzanie
          break
        }
        if (array[i].depth === item.depth) {
          // Znaleźliśmy rodzeństwo
          siblingCount++
          isLastSibling = false // Skoro znaleźliśmy rodzeństwo po tym elemencie, to nie jest ostatni
          break // Możemy przerwać, bo już wiemy, że nie jest ostatni
        }
      }

      hasSiblings = siblingCount > 0

      // Sprawdzamy, czy element ma dzieci
      if (index < array.length - 1 && array[index + 1].depth > item.depth) {
        hasChilds = true
      }

      return { ...item, isLastChild, hasSiblings, hasChilds, isLastSibling }
    })

    return removeChildrenOf(
      itemsWithUpdatedBranchInfo,
      // eslint-disable-next-line @typescript-eslint/ban-ts-comment
      // @ts-expect-error
      activeId ? [activeId, ...collapsedItems] : collapsedItems
    )
  }, [activeId, items, search])

  const projected =
    activeId && overId
      ? getProjection(flattenedItems, activeId, overId, offsetLeft, indentationWidth)
      : null
  const sensorContext: SensorContext = useRef({
    items: flattenedItems,
    offset: offsetLeft
  })
  const [coordinateGetter] = useState(() =>
    sortableTreeKeyboardCoordinates(sensorContext, indicator, indentationWidth)
  )
  const sensors = useSensors(
    useSensor(PointerSensor),
    useSensor(KeyboardSensor, {
      coordinateGetter
    })
  )

  const handleSearch = (term: string) => {
    setSearch(term)
  }

  const handleAddFolder = (folderName: string) => {
    const newFolder = {
      id: folderName,
      bookmarkName: folderName,
      bookmarks: [],
      collapsed: false,
      bookmarkType: { id: 0, code: 'folder', bookmarkType: 'FOLDER' }
    }

    setItems((prevItems) => [newFolder, ...prevItems])
  }

  const handleNameChange = (id: UniqueIdentifier, newName: string) => {
    setItems((prevItems) => {
      const updateItemName = (items: TreeItems): TreeItems => {
        return items.map((item) => {
          if (item.id === id) {
            return { ...item, bookmarkName: newName }
          }
          if (item.bookmarks) {
            return { ...item, bookmarks: updateItemName(item.bookmarks) }
          }
          return item
        })
      }
      return updateItemName(prevItems)
    })
  }

  const sortedIds = useMemo(() => flattenedItems.map(({ id }) => id), [flattenedItems])
  const activeItem = activeId ? flattenedItems.find(({ id }) => id === activeId) : null

  useEffect(() => {
    sensorContext.current = {
      items: flattenedItems,
      offset: offsetLeft
    }
  }, [flattenedItems, offsetLeft])

  const announcements: Announcements = {
    onDragStart({ active }) {
      return `Picked up ${active.id}.`
    },
    onDragMove({ active, over }) {
      return getMovementAnnouncement('onDragMove', active.id, over?.id)
    },
    onDragOver({ active, over }) {
      return getMovementAnnouncement('onDragOver', active.id, over?.id)
    },
    onDragEnd({ active, over }) {
      return getMovementAnnouncement('onDragEnd', active.id, over?.id)
    },
    onDragCancel({ active }) {
      return `Moving was cancelled. ${active.id} was dropped in its original position.`
    }
  }

  useEffect(() => {
    setItems(() => setAllCollapsed(data, true))
  }, [data])

  return (
    <>
      <BookmarksHeaders onAddFolder={handleAddFolder} onSearch={handleSearch} />
      <DndContext
        accessibility={{ announcements }}
        sensors={sensors}
        collisionDetection={closestCenter}
        measuring={measuring}
        onDragStart={handleDragStart}
        onDragMove={handleDragMove}
        onDragOver={handleDragOver}
        onDragEnd={handleDragEnd}
        onDragCancel={handleDragCancel}
      >
        <SortableContext items={sortedIds} strategy={verticalListSortingStrategy}>
          {flattenedItems.length === 0 && <NotFound />}
          {flattenedItems.map(
            ({
              id,
              bookmarks,
              collapsed,
              depth,
              isLastChild,
              hasSiblings,
              hasChilds,
              isLastSibling,
              bookmarkName,
              bookmarkType,
              bookmarkRelationId
            }) => (
              <SortableTreeItem
                key={id}
                // eslint-disable-next-line @typescript-eslint/ban-ts-comment
                // @ts-expect-error
                id={id}
                value={bookmarkName}
                depth={id === activeId && projected ? projected.depth : depth}
                indentationWidth={indentationWidth}
                indicator={indicator}
                collapsed={Boolean(collapsed && bookmarks?.length)}
                onCollapse={
                  collapsible && bookmarkType?.code === 'folder'
                    ? () => handleCollapse(id)
                    : undefined
                }
                onRemove={removable ? () => handleRemove(id) : undefined}
                // eslint-disable-next-line @typescript-eslint/ban-ts-comment
                // @ts-ignore
                onValueChange={(newName) => handleNameChange(id, newName)}
                onAddFolder={() => handleAddFolder(bookmarkName)}
                isLastChild={isLastChild}
                hasSiblings={hasSiblings}
                hasChilds={hasChilds}
                isLastSibling={isLastSibling}
                isFolder={bookmarkType?.code === 'folder'}
                bookmarkType={bookmarkType}
                organization={organization}
                link={
                  bookmarkType?.code !== 'folder'
                    ? generateNavigationLink({
                        organization,
                        id: bookmarkRelationId,
                        title: bookmarkName,
                        type: bookmarkType.code,
                        isCoachScope,
                        isStudentScope
                      })
                    : '#'
                }
              />
            )
          )}
          {createPortal(
            <DragOverlay
              dropAnimation={dropAnimationConfig}
              modifiers={indicator ? [adjustTranslate] : undefined}
            >
              {activeId && activeItem ? (
                <SortableTreeItem
                  // eslint-disable-next-line @typescript-eslint/ban-ts-comment
                  // @ts-expect-error
                  id={activeId}
                  depth={activeItem.depth}
                  clone
                  childCount={getChildCount(items, activeId) + 1}
                  value={findItemById(items, activeId)?.bookmarkName ?? ''}
                  indentationWidth={indentationWidth}
                  isFolder={activeItem.bookmarkType?.code === 'folder'}
                  bookmarkType={activeItem.bookmarkType}
                  link={
                    activeItem?.bookmarkType.code !== 'folder'
                      ? generateNavigationLink({
                          organization,
                          id: activeItem.bookmarkRelationId,
                          title: activeItem.bookmarkName,
                          type: activeItem.bookmarkType.code,
                          isCoachScope,
                          isStudentScope
                        })
                      : '#'
                  }
                />
              ) : null}
            </DragOverlay>,
            document.body
          )}
        </SortableContext>
      </DndContext>
    </>
  )

  function handleDragStart({ active: { id: activeId } }: DragStartEvent) {
    setActiveId(activeId)
    setOverId(activeId)

    const activeItem = flattenedItems.find(({ id }) => id === activeId)

    if (activeItem) {
      setCurrentPosition({
        parentId: activeItem.parentId,
        overId: activeId
      })
    }

    document.body.style.setProperty('cursor', 'grabbing')
  }

  function handleDragMove({ delta }: DragMoveEvent) {
    setOffsetLeft(delta.x)
  }

  function handleDragOver({ over }: DragOverEvent) {
    setOverId(over?.id ?? null)
  }

  function handleDragEnd({ active, over }: DragEndEvent) {
    resetState()

    if (projected && over) {
      const { depth, parentId } = projected
      const clonedItems: FlattenedItem[] = JSON.parse(JSON.stringify(flattenTree(items)))
      const activeItem = clonedItems.find(({ id }) => id === active.id)
      const overItem = clonedItems.find(({ id }) => id === over.id)

      if (!activeItem || !overItem) return

      const overIndex = clonedItems.findIndex(({ id }) => id === over.id)
      const activeIndex = clonedItems.findIndex(({ id }) => id === active.id)

      // Check if position and depth are unchanged, and if so, exit early
      if (activeIndex === overIndex && activeItem.depth === depth) {
        return
      }

      clonedItems[activeIndex] = { ...activeItem, depth, parentId }

      const sortedItems = arrayMove(clonedItems, activeIndex, overIndex)
      const newItems = buildTree(sortedItems)

      setItems(newItems)

      if (parentId !== activeItem.parentId) {
        const newFolderId = parentId === null ? null : Number(parentId)
        // API requires number or undefined for newFolderId but I can't return undefined here
        // eslint-disable-next-line @typescript-eslint/ban-ts-comment
        // @ts-expect-error
        submitChangeFolder(String(activeItem.id), newFolderId, activeItem)
      }

      const updatedPositions = sortedItems.map((item, index) => ({
        id: Number(item.id),
        order: index
      }))

      submitChangeOrder(updatedPositions)
    }
  }

  function handleDragCancel() {
    resetState()
  }

  function resetState() {
    setOverId(null)
    setActiveId(null)
    setOffsetLeft(0)
    setCurrentPosition(null)

    document.body.style.setProperty('cursor', '')
  }

  function handleRemove(id: UniqueIdentifier) {
    submitDeleteBookmark(String(id))
    setItems((items) => removeItem(items, id))
  }

  function handleCollapse(id: UniqueIdentifier) {
    setItems((prevItems) => {
      // @ts-expect-error Library error
      const newItems = setProperty(prevItems, id, 'collapsed', (value) => !value)
      return newItems
    })
  }

  function getMovementAnnouncement(
    eventName: string,
    activeId: UniqueIdentifier,
    overId?: UniqueIdentifier
  ) {
    if (overId && projected) {
      if (eventName !== 'onDragEnd') {
        if (
          currentPosition &&
          projected.parentId === currentPosition.parentId &&
          overId === currentPosition.overId
        ) {
          return
        } else {
          setCurrentPosition({
            parentId: projected.parentId,
            overId
          })
        }
      }

      const clonedItems: FlattenedItem[] = JSON.parse(JSON.stringify(flattenTree(items)))
      const overIndex = clonedItems.findIndex(({ id }) => id === overId)
      const activeIndex = clonedItems.findIndex(({ id }) => id === activeId)
      const sortedItems = arrayMove(clonedItems, activeIndex, overIndex)

      const previousItem = sortedItems[overIndex - 1]

      let announcement
      const movedVerb = eventName === 'onDragEnd' ? 'dropped' : 'moved'
      const nestedVerb = eventName === 'onDragEnd' ? 'dropped' : 'nested'

      if (!previousItem) {
        const nextItem = sortedItems[overIndex + 1]
        announcement = `${activeId} was ${movedVerb} before ${nextItem.id}.`
      } else {
        if (projected.depth > previousItem.depth) {
          announcement = `${activeId} was ${nestedVerb} under ${previousItem.id}.`
        } else {
          let previousSibling: FlattenedItem | undefined = previousItem
          while (previousSibling && projected.depth < previousSibling.depth) {
            const parentId: UniqueIdentifier | null = previousSibling.parentId
            previousSibling = sortedItems.find(({ id }) => id === parentId)
          }

          if (previousSibling) {
            announcement = `${activeId} was ${movedVerb} after ${previousSibling.id}.`
          }
        }
      }

      return announcement
    }

    return
  }
}

const setAllCollapsed = (items: TreeItems, collapsed: boolean): TreeItems => {
  return items.map((item) => ({
    ...item,
    collapsed,
    bookmarks: setAllCollapsed(item.bookmarks ?? [], collapsed)
  }))
}

const adjustTranslate: Modifier = ({ transform }) => {
  return {
    ...transform,
    y: transform.y - 25
  }
}

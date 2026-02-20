import { Folder, Bookmark, GripVertical, ChevronRight, Trash2 } from 'lucide-react'
import React, { useState, useCallback, useMemo } from 'react'

import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger
} from '@/components/ui/accordion'

import { bookmarksData, BookmarkItem } from './bookmarksData'

const INDENT_SIZE = 24

const BookmarkIcon: React.FC<{ type: 'folder' | 'class' }> = ({ type }) => {
  const iconProps = useMemo(() => {
    if (type === 'folder') {
      return {
        icon: Folder,
        bgColor: 'var(--secondary-50)',
        textColor: 'text-secondary'
      }
    }
    return {
      icon: Bookmark,
      bgColor: 'var(--primary-50)',
      textColor: 'text-primary'
    }
  }, [type])

  const IconComponent = iconProps.icon

  return (
    <div className="p-1.5 rounded-md" style={{ backgroundColor: iconProps.bgColor }}>
      <IconComponent className={`w-5 h-5 ${iconProps.textColor}`} />
    </div>
  )
}

const BookmarkItemContent: React.FC<{
  item: BookmarkItem
  depth: number
  isOpen: boolean
  onTrashClick: (item: BookmarkItem) => void
}> = ({ item, depth, isOpen, onTrashClick }) => {
  const isFolder = item.type === 'folder'
  const hasItems = item.items && item.items.length > 0

  return (
    <div
      className="flex items-center w-full py-3 pr-4"
      style={{ paddingLeft: `${depth * INDENT_SIZE}px` }}
    >
      <div className="flex items-center space-x-3">
        {isFolder && !hasItems ? (
          <div className="w-4 h-4" />
        ) : isFolder ? (
          <ChevronRight
            className={`w-4 h-4 text-gray-950 transition-transform duration-300 ease-in-out ${isOpen ? 'rotate-90' : ''}`}
          />
        ) : (
          <div className="w-4" />
        )}
        <BookmarkIcon type={item.type} />
        <div>
          <span className="text-sm text-gray-950">{item.name}</span>
          <p className="text-xs text-gray-500 text-left">{isFolder ? 'Folder' : 'Class'}</p>
        </div>
      </div>
      <div className="ml-auto flex items-center space-x-2">
        <Trash2
          className="w-5 h-5 text-secondary-800 transition-colors cursor-pointer hover:text-primary"
          onClick={(event) => {
            event.stopPropagation()
            onTrashClick(item)
          }}
        />
        <GripVertical className="w-5 h-5 text-secondary-800" />
      </div>
    </div>
  )
}

const ConnectingLines: React.FC<{ depth: number; id: string }> = ({ depth, id }) => (
  <>
    {Array.from({ length: depth }).map((_, index) => (
      <div
        key={`line-${id}-${index}`}
        className="absolute border-l border-gray-200"
        style={{
          left: `${index * INDENT_SIZE + 12}px`,
          top: 0,
          bottom: 0
        }}
      />
    ))}
  </>
)

const BookmarksAccordion: React.FC = () => {
  const [openFolders, setOpenFolders] = useState<{ [key: string]: boolean }>({})

  const toggleFolder = useCallback((id: string) => {
    setOpenFolders((prev) => ({
      ...prev,
      [id]: !prev[id]
    }))
  }, [])

  const handleTrashClick = useCallback(() => {}, [])

  const renderBookmarkItem = useCallback(
    (item: BookmarkItem, depth = 0, isLast = false) => {
      const isTopLevel = depth === 0
      const hasItems = item.items && item.items.length > 0

      const itemClasses = `
        ${isTopLevel ? 'rounded-lg border-solid border border-gray-200 p-3' : ''}
        ${isLast ? '' : ''}
        relative bg-white overflow-hidden
      `

      return (
        <AccordionItem value={item.name} key={item.id} className={itemClasses}>
          <ConnectingLines depth={depth} id={item.id} />
          <AccordionTrigger
            className="p-0 hover:no-underline [&>svg]:hidden"
            onClick={() => toggleFolder(item.id)}
          >
            <BookmarkItemContent
              item={item}
              depth={depth}
              isOpen={openFolders[item.id] || false}
              onTrashClick={handleTrashClick}
            />
          </AccordionTrigger>
          {hasItems && (
            <AccordionContent>
              <div className="relative">
                {item.items?.map((subItem) =>
                  renderBookmarkItem(
                    subItem,
                    depth + 1,
                    subItem === item.items?.[item.items.length - 1]
                  )
                )}
              </div>
            </AccordionContent>
          )}
        </AccordionItem>
      )
    },
    [openFolders, toggleFolder, handleTrashClick]
  )

  return (
    <Accordion type="multiple" className="w-full space-y-2">
      {bookmarksData.map((bookmark) => renderBookmarkItem(bookmark))}
    </Accordion>
  )
}

export default BookmarksAccordion

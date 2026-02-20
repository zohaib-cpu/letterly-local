import Link from 'next/link'
import React, { forwardRef, HTMLAttributes, useState, useRef, useEffect } from 'react'
import { Folder, Bookmark, ChevronRight, SquareArrowOutUpRight } from 'lucide-react'

import { BtnAction } from './btn-action'
import { BtnHandle } from './btn-handle'
import { BtnRemove } from './btn-remove'

import styles from '../styles.module.css'
import { cn } from 'utils/cn'
import { BookmarkTypeDto } from '../../../../../services/LetterlyApi'
import { useSubmitUpdateBookmark } from '../hooks/useSubmitUpdateBookmark'

export interface Props extends Omit<HTMLAttributes<HTMLLIElement>, 'id'> {
  id: string
  childCount?: number
  clone?: boolean
  collapsed?: boolean
  depth: number
  disableInteraction?: boolean
  disableSelection?: boolean
  ghost?: boolean
  handleProps?: any
  indicator?: boolean
  indentationWidth: number
  value: string
  onCollapse?(): void
  onRemove?(): void
  onAddFolder?(): void
  wrapperRef?(node: HTMLLIElement): void
  isFirstChild?: boolean
  isLastChild?: boolean
  hasSiblings?: boolean
  hasChilds?: boolean
  isLastSibling?: boolean
  onValueChange?(newValue: string): void
  isFolder?: boolean
  bookmarkType: BookmarkTypeDto
  link: string
}

export const TreeItem = forwardRef<HTMLDivElement, Props>(
  (
    {
      id,
      childCount,
      clone,
      depth,
      disableSelection,
      disableInteraction,
      ghost,
      handleProps,
      indentationWidth,
      indicator,
      collapsed,
      onCollapse,
      onRemove,
      style,
      value,
      wrapperRef,
      isLastChild,
      hasSiblings,
      hasChilds,
      isLastSibling,
      isFolder,
      onValueChange,
      bookmarkType,
      link,
      ...props
    },
    ref
  ) => {
    const [isEditing, setIsEditing] = useState(false)
    const [editedValue, setEditedValue] = useState(value)
    const inputRef = useRef<HTMLInputElement>(null)
    const originalValue = useRef(value)

    const { submitUpdate } = useSubmitUpdateBookmark()

    useEffect(() => {
      if (isEditing && inputRef.current) {
        inputRef.current.focus()
      }
    }, [isEditing])

    const handleValueClick = () => {
      if (!clone && !disableInteraction) {
        setIsEditing(true)
        originalValue.current = value
      }
    }

    const handleInputBlur = async () => {
      setIsEditing(false)
      const newValue = editedValue.trim()
      if (newValue !== '' && newValue !== value && onValueChange) {
        onValueChange(newValue)
        await submitUpdate(id, newValue)
      } else if (newValue === '') {
        setEditedValue(originalValue.current)
      }
    }

    const handleInputKeyDown = (e: React.KeyboardEvent<HTMLInputElement>) => {
      if (e.key === 'Enter') {
        handleInputBlur()
      } else if (e.key === 'Escape') {
        setIsEditing(false)
        setEditedValue(originalValue.current)
      }
    }

    const itemClasses = cn(
      'list-none p-3 relative transition-all duration-200 border-l border-r border-gray-200 last-of-type:border-b rounded-b-lg border-b',
      clone && styles.clone,
      ghost && styles.ghost,
      indicator && styles.indicator,
      disableSelection && styles.disableSelection,
      disableInteraction && styles.disableInteraction,
      depth === 0 && 'mt-2 border-t rounded-t-lg',
      {
        'border-b X': collapsed && onCollapse && !isLastSibling && !hasSiblings,
        'border-b rounded-b-lg T': onCollapse && !hasChilds && hasSiblings && !collapsed,
        'border-b rounded-b-lg Z': isLastChild || (!collapsed && !isLastSibling),
        'border-b-0 Y':
          (onCollapse && !isLastChild && !collapsed) ||
          (onCollapse && !collapsed && hasChilds && !hasSiblings) ||
          (!onCollapse && hasSiblings && depth !== 0) ||
          (onCollapse && hasSiblings && depth !== 0) ||
          (!onCollapse && isLastSibling && !isLastChild)
      }
    )

    return (
      <li
        className={itemClasses}
        ref={wrapperRef}
        aria-label={`${depth}-depth ${isLastChild}-last-child ${hasSiblings}-sibl ${hasChilds}-childs ${isLastSibling}-last-sibling`}
        style={{
          paddingLeft: `${indentationWidth * depth}px`,
          ...(style as React.CSSProperties)
        }}
        {...props}
      >
        <div className={cn('flex items-center py-3 px-4')} ref={ref}>
          {depth > 0 && <ConnectingLines depth={depth} indentationWidth={indentationWidth} />}
          {onCollapse && (
            <BtnAction onClick={onCollapse} className="mr-2">
              {hasChilds && (
                <ChevronRight
                  className={`w-4 h-4 text-gray-950 transition-transform duration-200 ease-in-out ${collapsed ? 'rotate-90' : ''}`}
                />
              )}
            </BtnAction>
          )}
          <BookmarkIcon type={onCollapse || isFolder ? 'folder' : 'class'} />
          <div>
            {isEditing ? (
              <input
                ref={inputRef}
                type="text"
                value={editedValue}
                onChange={(e) => setEditedValue(e.target.value)}
                onBlur={handleInputBlur}
                onKeyDown={handleInputKeyDown}
                className="text-sm text-gray-950 border-none focus:outline-none focus:ring-2 focus:ring-blue-500 rounded"
              />
            ) : (
              <span className="text-sm text-gray-950 cursor-pointer" onClick={handleValueClick}>
                {value}
              </span>
            )}
            <p className="text-xs text-gray-500 text-left capitalize">
              {onCollapse || isFolder ? 'Folder' : bookmarkType.code}
            </p>
          </div>
          <div className="!ml-auto gap-3 flex">
            {!clone && onRemove && (!isFolder || (isFolder && !hasChilds)) && (
              <BtnRemove onClick={onRemove} />
            )}
            {!isFolder && (
              <BtnAction>
                <Link href={link}>
                  <SquareArrowOutUpRight className="w-5 h-5 text-secondary-800 transition-colors cursor-pointer hover:text-primary" />
                </Link>
              </BtnAction>
            )}
            <BtnHandle {...handleProps} />
            {clone && childCount && childCount > 1 ? (
              <span className={cn(styles.Count, 'ml-2 text-sm text-gray-500')}>{childCount}</span>
            ) : null}
          </div>
        </div>
      </li>
    )
  }
)

const ConnectingLines: React.FC<{ depth: number; indentationWidth: number }> = ({
  depth,
  indentationWidth
}) => (
  <>
    {Array.from({ length: depth }).map((_, index) => (
      <div
        key={index}
        className="absolute border-l border-gray-200 top-[-10px] h-full"
        style={{
          left: `${indentationWidth * (index + 1) - 20}px`
        }}
      ></div>
    ))}
  </>
)

const BookmarkIcon: React.FC<{ type: 'folder' | 'class' }> = ({ type }) => {
  const iconProps = React.useMemo(() => {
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
    <div className="p-1.5 mr-3 rounded-md" style={{ backgroundColor: iconProps.bgColor }}>
      <IconComponent className={`w-5 h-5 ${iconProps.textColor}`} />
    </div>
  )
}

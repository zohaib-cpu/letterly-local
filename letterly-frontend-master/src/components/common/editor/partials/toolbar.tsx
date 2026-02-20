import React, { useState } from 'react'
import { useSlate, ReactEditor } from 'slate-react'
import { Transforms, Editor } from 'slate'
import { useEditorControls } from '../hooks/useEditorControls'
import { MarkFormat, BlockFormat, EditorConfig, CustomEditorOptions } from '../types'
import { ToggleGroup, ToggleGroupItem } from '@/components/ui/toggle-group'
import { Button } from '@/components/ui/button'
import {
  Undo2,
  Redo2,
  Bold,
  Italic,
  Underline,
  StrikethroughIcon,
  Superscript,
  Subscript,
  Code,
  Highlighter,
  AlignLeft,
  AlignCenter,
  AlignRight,
  AlignJustify,
  List,
  ListOrdered,
  Quote,
  FileCode,
  Link,
  Unlink
} from 'lucide-react'
import FileImport from './file-import'
import { Card } from '@/components/ui/card'
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue
} from '@/components/ui/select'
import { Separator } from '@/components/ui/separator'
import ColorPicker from './color-picker'
import BackgroundColorPicker from './background-color-picker'
import LinkDialog from './link-dialog'
import { cn } from '@/utils/cn'

interface ToolbarProps {
  config?: EditorConfig
  customDefaultColors?: CustomEditorOptions['customDefaultColors']
}

const HEADING_TYPES: Record<number, BlockFormat> = {
  1: 'heading-one',
  2: 'heading-two',
  3: 'heading-three',
  4: 'heading-four',
  5: 'heading-five',
  6: 'heading-six'
}

const FONT_FAMILIES = [
  { value: 'Arial, sans-serif', label: 'Arial' },
  { value: 'Helvetica, sans-serif', label: 'Helvetica' },
  { value: 'Times New Roman, serif', label: 'Times New Roman' },
  { value: 'Georgia, serif', label: 'Georgia' },
  { value: 'Verdana, sans-serif', label: 'Verdana' },
  { value: 'Courier New, monospace', label: 'Courier New' },
  { value: 'Trebuchet MS, sans-serif', label: 'Trebuchet MS' },
  { value: 'Impact, sans-serif', label: 'Impact' }
]

const FONT_SIZES = [
  '8px',
  '9px',
  '10px',
  '11px',
  '12px',
  '14px',
  '16px',
  '18px',
  '20px',
  '24px',
  '28px',
  '32px',
  '36px',
  '48px',
  '60px',
  '72px'
]

const LINE_SPACINGS = [
  { value: 'normal', label: 'Normal' },
  { value: '1.0', label: '1.0' },
  { value: '1.15', label: '1.15' },
  { value: '1.5', label: '1.5' },
  { value: '2.0', label: '2.0' },
  { value: '2.5', label: '2.5' },
  { value: '3.0', label: '3.0' }
]

const Toolbar: React.FC<ToolbarProps> = ({ config, customDefaultColors }) => {
  const editor = useSlate()
  const [showLinkDialog, setShowLinkDialog] = useState(false)
  const [savedSelection, setSavedSelection] = useState<any>(null)

  const {
    isBlockActive,
    isMarkActive,
    toggleBlock,
    toggleMark,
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
  } = useEditorControls()

  const handleToggleMark = (format: MarkFormat) => (e: React.MouseEvent) => {
    e.preventDefault()
    try {
      if (savedSelection) {
        Transforms.select(editor, savedSelection)
      }
      ;(editor as any).suppressClearOnFocus = true
      ReactEditor.focus(editor)
    } catch (err) {
      console.warn('failed to restore selection before toggling mark', err)
    } finally {
      setSavedSelection(null)
    }
    toggleMark(format)
  }

  const handleToggleBlock = (format: BlockFormat) => (e: React.MouseEvent) => {
    e.preventDefault()
    toggleBlock(format)
  }

  const handleUndo = (e: React.MouseEvent) => {
    e.preventDefault()
    editor.undo()
  }

  const handleRedo = (e: React.MouseEvent) => {
    e.preventDefault()
    editor.redo()
  }

  const handleToggleAlignment =
    (alignment: 'left' | 'center' | 'right' | 'justify') => (e: React.MouseEvent) => {
      e.preventDefault()
      toggleAlignment(alignment)
    }

  const handleToggleList = (format: 'bulleted-list' | 'numbered-list') => (e: React.MouseEvent) => {
    e.preventDefault()
    toggleList(format)
  }

  const handleLinkInsert = (url: string, text?: string) => {
    if (savedSelection) {
      try {
        Transforms.select(editor, savedSelection)
      } catch (_) {
        const endPoint = Editor.end(editor, [])
        Transforms.select(editor, endPoint)
      }
    } else if (!editor.selection) {
      const endPoint = Editor.end(editor, [])
      Transforms.select(editor, endPoint)
    }
    ReactEditor.focus(editor)
    insertLink(url, text)
    setSavedSelection(null)
  }

  const handleLinkToggle = (e: React.MouseEvent) => {
    e.preventDefault()
    if (isLinkActive()) {
      removeLink()
    } else {
      setSavedSelection(editor.selection)
      setShowLinkDialog(true)
    }
  }

  return (
    <div className="w-full">
      {/* Single Clean Toolbar */}
      <Card className="flex items-center gap-0.5 border-none shadow-none px-1 py-0 min-h-[32px] overflow-x-auto">
        {/* Font Controls Group */}
        <div className="flex items-center gap-0.5">
          {config?.features?.fontStyles?.enabled && (
            <Select onValueChange={changeFont}>
              <SelectTrigger className="w-[110px] h-6 border-none text-xs bg-transparent hover:bg-gray-100">
                <SelectValue placeholder="Font" />
              </SelectTrigger>
              <SelectContent>
                {FONT_FAMILIES.map((font) => (
                  <SelectItem key={font.value} value={font.value}>
                    {font.label}
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>
          )}

          {config?.features?.fontSize?.enabled && (
            <Select onValueChange={changeFontSize}>
              <SelectTrigger className="w-[64px] h-6 border-none text-xs bg-transparent hover:bg-gray-100">
                <SelectValue placeholder="Size" />
              </SelectTrigger>
              <SelectContent>
                {FONT_SIZES.map((size) => (
                  <SelectItem key={size} value={size}>
                    {size}
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>
          )}
        </div>

        <Separator orientation="vertical" className="h-5 mx-0.5" />

        {/* Basic Text Formatting Group */}
        {config?.features?.formatting?.enabled && (
          <ToggleGroup type="multiple" className="gap-0.5">
            {config?.features?.formatting?.options?.allowedFormats?.includes('bold') && (
              <ToggleGroupItem
                value="bold"
                aria-label="Bold"
                onClick={handleToggleMark('bold')}
                onMouseDown={() => setSavedSelection(editor.selection)}
                data-state={isMarkActive('bold') ? 'on' : 'off'}
                className="h-6 w-6 p-0"
              >
                <Bold className="h-4 w-4" />
              </ToggleGroupItem>
            )}
            {config?.features?.formatting?.options?.allowedFormats?.includes('italic') && (
              <ToggleGroupItem
                value="italic"
                aria-label="Italic"
                onClick={handleToggleMark('italic')}
                onMouseDown={() => setSavedSelection(editor.selection)}
                data-state={isMarkActive('italic') ? 'on' : 'off'}
                className="h-6 w-6 p-0"
              >
                <Italic className="h-4 w-4" />
              </ToggleGroupItem>
            )}
            {config?.features?.formatting?.options?.allowedFormats?.includes('underline') && (
              <ToggleGroupItem
                value="underline"
                aria-label="Underline"
                onClick={handleToggleMark('underline')}
                onMouseDown={() => setSavedSelection(editor.selection)}
                data-state={isMarkActive('underline') ? 'on' : 'off'}
                className="h-6 w-6 p-0"
              >
                <Underline className="h-4 w-4" />
              </ToggleGroupItem>
            )}
            {config?.features?.formatting?.options?.allowedFormats?.includes('strikethrough') && (
              <ToggleGroupItem
                value="strikethrough"
                aria-label="Strikethrough"
                onClick={handleToggleMark('strikethrough')}
                onMouseDown={() => setSavedSelection(editor.selection)}
                data-state={isMarkActive('strikethrough') ? 'on' : 'off'}
                className="h-6 w-6 p-0"
              >
                <StrikethroughIcon className="h-4 w-4" />
              </ToggleGroupItem>
            )}
          </ToggleGroup>
        )}

        {/* Colors Group */}
        <div className="flex items-center gap-0.5">
          {config?.features?.textColor?.enabled && (
            <ColorPicker
              onColorChange={changeTextColor}
              defaultColor={customDefaultColors?.defaultTextColor}
              className="h-6 w-6"
            />
          )}
          {config?.features?.backgroundColor?.enabled && (
            <BackgroundColorPicker onColorChange={changeBackgroundColor} className="h-6 w-6" />
          )}
        </div>

        <Separator orientation="vertical" className="h-5 mx-0.5" />

        {/* Headings Group */}
        {config?.features?.headings?.enabled && (
          <ToggleGroup type="single" className="gap-0.5">
            {Array.from({
              length: Math.min(config?.features?.headings?.options?.maxLevel || 3, 3)
            }).map((_, idx) => {
              const level = idx + 1
              const headingType = HEADING_TYPES[level]

              return (
                <ToggleGroupItem
                  key={`h${level}`}
                  value={`heading-${level}`}
                  aria-label={`Heading ${level}`}
                  onClick={handleToggleBlock(headingType)}
                  data-state={isBlockActive(headingType) ? 'on' : 'off'}
                  className="h-6 px-1 text-[10px] font-medium"
                >
                  H{level}
                </ToggleGroupItem>
              )
            })}
          </ToggleGroup>
        )}

        <Separator orientation="vertical" className="h-5 mx-0.5" />

        {/* Alignment Group */}
        {config?.features?.alignment?.enabled && (
          <ToggleGroup type="single" className="gap-0.5">
            <ToggleGroupItem
              value="left"
              aria-label="Align Left"
              onClick={handleToggleAlignment('left')}
              data-state={isAlignmentActive('left') ? 'on' : 'off'}
              className="h-6 w-6 p-0"
            >
              <AlignLeft className="h-4 w-4" />
            </ToggleGroupItem>
            <ToggleGroupItem
              value="center"
              aria-label="Align Center"
              onClick={handleToggleAlignment('center')}
              data-state={isAlignmentActive('center') ? 'on' : 'off'}
              className="h-6 w-6 p-0"
            >
              <AlignCenter className="h-4 w-4" />
            </ToggleGroupItem>
            <ToggleGroupItem
              value="right"
              aria-label="Align Right"
              onClick={handleToggleAlignment('right')}
              data-state={isAlignmentActive('right') ? 'on' : 'off'}
              className="h-6 w-6 p-0"
            >
              <AlignRight className="h-4 w-4" />
            </ToggleGroupItem>
            <ToggleGroupItem
              value="justify"
              aria-label="Justify"
              onClick={handleToggleAlignment('justify')}
              data-state={isAlignmentActive('justify') ? 'on' : 'off'}
              className="h-6 w-6 p-0"
            >
              <AlignJustify className="h-4 w-4" />
            </ToggleGroupItem>
          </ToggleGroup>
        )}

        <Separator orientation="vertical" className="h-5 mx-0.5" />

        {/* Lists and Blocks Group */}
        <div className="flex items-center">
          {config?.features?.lists?.enabled && (
            <ToggleGroup type="single" className="gap-0.5">
              <ToggleGroupItem
                value="bulleted-list"
                aria-label="Bullet List"
                onClick={handleToggleList('bulleted-list')}
                data-state={isBlockActive('bulleted-list') ? 'on' : 'off'}
                className="h-6 w-6 p-0"
              >
                <List className="h-4 w-4" />
              </ToggleGroupItem>
              <ToggleGroupItem
                value="numbered-list"
                aria-label="Numbered List"
                onClick={handleToggleList('numbered-list')}
                data-state={isBlockActive('numbered-list') ? 'on' : 'off'}
                className="h-6 w-6 p-0"
              >
                <ListOrdered className="h-4 w-4" />
              </ToggleGroupItem>
            </ToggleGroup>
          )}

          {(config?.features?.blockquote?.enabled || config?.features?.codeBlock?.enabled) && (
            <ToggleGroup type="single" className="gap-0.5 ml-0.5">
              {config?.features?.blockquote?.enabled && (
                <ToggleGroupItem
                  value="blockquote"
                  aria-label="Quote"
                  onClick={handleToggleBlock('blockquote')}
                  data-state={isBlockActive('blockquote') ? 'on' : 'off'}
                  className="h-6 w-6 p-0"
                >
                  <Quote className="h-4 w-4" />
                </ToggleGroupItem>
              )}
              {config?.features?.codeBlock?.enabled && (
                <ToggleGroupItem
                  value="code-block"
                  aria-label="Code Block"
                  onClick={handleToggleBlock('code-block')}
                  data-state={isBlockActive('code-block') ? 'on' : 'off'}
                  className="h-6 w-6 p-0"
                >
                  <FileCode className="h-4 w-4" />
                </ToggleGroupItem>
              )}
            </ToggleGroup>
          )}
        </div>

        {/* Advanced Formatting Group */}
        {config?.features?.formatting?.enabled && (
          <>
            <Separator orientation="vertical" className="h-5 mx-0.5" />
            <ToggleGroup type="multiple" className="gap-0.5">
              {config?.features?.formatting?.options?.allowedFormats?.includes('superscript') && (
                <ToggleGroupItem
                  value="superscript"
                  aria-label="Superscript"
                  onClick={handleToggleMark('superscript')}
                  onMouseDown={() => setSavedSelection(editor.selection)}
                  data-state={isMarkActive('superscript') ? 'on' : 'off'}
                  className="h-6 w-6 p-0"
                >
                  <Superscript className="h-4 w-4" />
                </ToggleGroupItem>
              )}
              {config?.features?.formatting?.options?.allowedFormats?.includes('subscript') && (
                <ToggleGroupItem
                  value="subscript"
                  aria-label="Subscript"
                  onClick={handleToggleMark('subscript')}
                  onMouseDown={() => setSavedSelection(editor.selection)}
                  data-state={isMarkActive('subscript') ? 'on' : 'off'}
                  className="h-6 w-6 p-0"
                >
                  <Subscript className="h-4 w-4" />
                </ToggleGroupItem>
              )}
              {config?.features?.formatting?.options?.allowedFormats?.includes('code') && (
                <ToggleGroupItem
                  value="code"
                  aria-label="Inline Code"
                  onClick={handleToggleMark('code')}
                  onMouseDown={() => setSavedSelection(editor.selection)}
                  data-state={isMarkActive('code') ? 'on' : 'off'}
                  className="h-6 w-6 p-0"
                >
                  <Code className="h-4 w-4" />
                </ToggleGroupItem>
              )}
              {config?.features?.formatting?.options?.allowedFormats?.includes('highlight') && (
                <ToggleGroupItem
                  value="highlight"
                  aria-label="Highlight"
                  onClick={handleToggleMark('highlight')}
                  onMouseDown={() => setSavedSelection(editor.selection)}
                  data-state={isMarkActive('highlight') ? 'on' : 'off'}
                  className="h-6 w-6 p-0"
                >
                  <Highlighter className="h-4 w-4" />
                </ToggleGroupItem>
              )}
            </ToggleGroup>
          </>
        )}

        {/* Utility Controls */}
        <div className="flex items-center gap-0.5 ml-auto">
          {config?.features?.links?.enabled && (
            <Button
              variant="ghost"
              onClick={handleLinkToggle}
              className={cn('h-6 w-6 p-0', isLinkActive() && 'bg-gray-200')}
              aria-label={isLinkActive() ? 'Remove Link' : 'Add Link'}
            >
              {isLinkActive() ? <Unlink className="h-4 w-4" /> : <Link className="h-4 w-4" />}
            </Button>
          )}

          {config?.features?.lineSpacing?.enabled && (
            <Select onValueChange={changeLineSpacing}>
              <SelectTrigger className="w-[72px] h-6 border-none text-xs bg-transparent hover:bg-gray-100">
                <SelectValue placeholder="1.0" />
              </SelectTrigger>
              <SelectContent>
                {LINE_SPACINGS.map((spacing) => (
                  <SelectItem key={spacing.value} value={spacing.value}>
                    {spacing.label}
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>
          )}

          {config?.features?.undo?.enabled && (
            <div className="flex">
              <Button
                variant="ghost"
                onClick={handleUndo}
                aria-label="Undo"
                className="h-6 w-6 p-0"
              >
                <Undo2 className="h-4 w-4" />
              </Button>
              <Button
                variant="ghost"
                onClick={handleRedo}
                aria-label="Redo"
                className="h-6 w-6 p-0"
              >
                <Redo2 className="h-4 w-4" />
              </Button>
            </div>
          )}

          {config?.features?.fileImport?.enabled && <FileImport editor={editor} />}
        </div>
      </Card>

      {/* Link Dialog */}
      <LinkDialog
        isOpen={showLinkDialog}
        onClose={() => setShowLinkDialog(false)}
        onInsertLink={handleLinkInsert}
      />
    </div>
  )
}

export default Toolbar

import React, { useEffect, useState } from 'react'
import { Highlighter, Eraser } from 'lucide-react'
import { Popover, PopoverContent, PopoverTrigger } from '@/components/ui/popover'
import { Button } from '@/components/ui/button'
import { cn } from '@/utils/cn'
import { COLOR_PICKER_COLORS } from '../consts'
import { useSlate, ReactEditor } from 'slate-react'
import { Editor, Transforms, Range } from 'slate'

interface BackgroundColorPickerProps {
  onColorChange: (color: string) => void
  className?: string
}

const BackgroundColorPicker: React.FC<BackgroundColorPickerProps> = ({
  onColorChange,
  className
}) => {
  const [isOpen, setIsOpen] = useState(false)
  const [currentColor, setCurrentColor] = useState('')
  const editor = useSlate()
  const [savedSelection, setSavedSelection] = useState<Range | null>(null)

  const restoreSelection = () => {
    try {
      if (savedSelection) {
        Transforms.select(editor, savedSelection)
        ReactEditor.focus(editor)
        ;(editor as any).suppressClearOnFocus = true
      }
    } catch (err) {
      console.warn('failed to restore selection for bg apply', err)
    }
  }

  const handleColorSelect = (color: string) => {
    restoreSelection()
    setCurrentColor(color)
    onColorChange(color)
    setIsOpen(false)
    setSavedSelection(null)
  }

  const handleClearColor = () => {
    restoreSelection()
    setCurrentColor('')
    onColorChange('')
    setIsOpen(false)
    setSavedSelection(null)
  }

  const renderColorButton = (color: string, index: number, label?: string) => (
    <Button
      key={`bg-${color}-${index}`}
      className={cn(
        'w-7 h-7 rounded-full p-0 m-0.5 hover:scale-110 transition-transform',
        color === currentColor && 'ring-2 ring-primary ring-offset-2'
      )}
      style={{ backgroundColor: color }}
      onClick={() => handleColorSelect(color)}
      title={label || color}
    />
  )

  // Organize colors optimized for backgrounds/highlighting
  const backgroundColorCategories = {
    'Light Highlights': [
      COLOR_PICKER_COLORS.yellowLight,
      COLOR_PICKER_COLORS.yellow,
      COLOR_PICKER_COLORS.orangeLight,
      COLOR_PICKER_COLORS.greenLight,
      COLOR_PICKER_COLORS.blueLight,
      COLOR_PICKER_COLORS.purpleLight,
      COLOR_PICKER_COLORS.pinkLight
    ],
    'Medium Highlights': [
      COLOR_PICKER_COLORS.orange,
      COLOR_PICKER_COLORS.green,
      COLOR_PICKER_COLORS.blue,
      COLOR_PICKER_COLORS.purple,
      COLOR_PICKER_COLORS.pink,
      COLOR_PICKER_COLORS.teal,
      COLOR_PICKER_COLORS.cyan
    ],
    'Dark Highlights': [
      COLOR_PICKER_COLORS.orangeDark,
      COLOR_PICKER_COLORS.greenDark,
      COLOR_PICKER_COLORS.blueDark,
      COLOR_PICKER_COLORS.purpleDark,
      COLOR_PICKER_COLORS.pinkDark,
      COLOR_PICKER_COLORS.red,
      COLOR_PICKER_COLORS.gray700
    ],
    'Neutral Backgrounds': [
      COLOR_PICKER_COLORS.gray300,
      COLOR_PICKER_COLORS.gray400,
      COLOR_PICKER_COLORS.gray500,
      COLOR_PICKER_COLORS.gray600,
      COLOR_PICKER_COLORS.gray800,
      COLOR_PICKER_COLORS.black
    ]
  }

  useEffect(() => {
    if (isOpen) return
    if (!editor.selection) {
      setCurrentColor('')
      return
    }
    const marks = Editor.marks(editor) as any
    const activeBg = marks?.backgroundColor || ''
    setCurrentColor(typeof activeBg === 'string' ? activeBg : '')
  }, [editor, editor.selection, isOpen])

  return (
    <Popover
      open={isOpen}
      onOpenChange={(open) => {
        if (open && editor.selection) {
          setSavedSelection(editor.selection)
        }
        setIsOpen(open)
      }}
    >
      <PopoverTrigger asChild>
        <Button
          variant="outlined"
          size="icon"
          className={cn(
            'border-none hover:bg-gray-200',
            currentColor && 'bg-gray-200',
            isOpen && 'bg-gray-100',
            className
          )}
          onMouseDown={() => {
            if (editor.selection) {
              setSavedSelection(editor.selection)
            }
          }}
        >
          <Highlighter className="h-4 w-4 m-auto" style={{ color: currentColor || undefined }} />
        </Button>
      </PopoverTrigger>
      <PopoverContent className="w-[320px] p-4" align="center">
        <div className="space-y-4">
          <div className="flex items-center justify-between">
            <p className="text-sm font-medium text-gray-700">Background Color</p>
            <Button variant="ghost" className="h-6 px-2 text-xs gap-1" onClick={handleClearColor}>
              <Eraser className="h-3 w-3" /> Remove
            </Button>
          </div>

          {Object.entries(backgroundColorCategories).map(([categoryName, colors]) => (
            <div key={categoryName} className="space-y-2">
              <p className="text-xs font-medium text-gray-500 uppercase tracking-wide">
                {categoryName}
              </p>
              <div className="flex flex-wrap gap-1">
                {colors.map((color, index) => renderColorButton(color, index))}
              </div>
            </div>
          ))}

          <div className="pt-2 border-t border-gray-200">
            <p className="text-xs text-gray-500 mb-2">
              💡 Tip: Light highlights work best for emphasis, dark backgrounds for contrast
            </p>
          </div>
        </div>
      </PopoverContent>
    </Popover>
  )
}

export default BackgroundColorPicker

import React, { useEffect, useState } from 'react'
import { Baseline, Eraser } from 'lucide-react'
import { Popover, PopoverContent, PopoverTrigger } from '@/components/ui/popover'
import { Button } from '@/components/ui/button'
import { cn } from '@/utils/cn'
import { COLOR_PICKER_COLORS } from '../consts'
import { useSlate, ReactEditor } from 'slate-react'
import { Editor, Transforms, Range } from 'slate'

interface ColorPickerProps {
  onColorChange: (color: string) => void
  defaultColor?: string
  className?: string
}

const ColorPicker: React.FC<ColorPickerProps> = ({
  onColorChange,
  defaultColor: _defaultColor,
  className
}) => {
  const [isOpen, setIsOpen] = useState(false)
  const [currentColor, setCurrentColor] = useState('')

  const [_userChangedColor, setUserChangedColor] = useState(false)
  const editor = useSlate()
  const [savedSelection, setSavedSelection] = useState<Range | null>(null)

  useEffect(() => {
    if (isOpen) return
    if (!editor.selection) {
      setCurrentColor('')
      return
    }
    const marks = Editor.marks(editor) as any
    const activeColor = marks?.color || ''
    setCurrentColor(typeof activeColor === 'string' ? activeColor : '')
  }, [editor, editor.selection, isOpen])

  const restoreSelection = () => {
    try {
      if (savedSelection) {
        Transforms.select(editor, savedSelection)
        ReactEditor.focus(editor)
        ;(editor as any).suppressClearOnFocus = true
      }
    } catch (err) {
      console.warn('failed to restore selection for color apply', err)
    }
  }

  useEffect(() => {
    if (_defaultColor && editor.selection && !_userChangedColor) {
      const isEmptyOrNewSelection = Editor.string(editor, editor.selection) === ''

      if (isEmptyOrNewSelection) {
        setCurrentColor(_defaultColor)
        onColorChange(_defaultColor)
      }
    }
  }, [_defaultColor, editor.selection, onColorChange, _userChangedColor])

  const handleColorSelect = (color: string) => {
    restoreSelection()
    setCurrentColor(color)
    setUserChangedColor(true)
    onColorChange(color)
    setIsOpen(false)
    setSavedSelection(null)
  }

  const handleClearColor = () => {
    restoreSelection()
    setCurrentColor('')
    setUserChangedColor(true)
    onColorChange('')
    setIsOpen(false)
    setSavedSelection(null)
  }

  const renderColorButton = (color: string, index: number, label?: string) => (
    <Button
      key={`${color}-${index}`}
      className={cn(
        'w-7 h-7 rounded-full p-0 m-0.5 hover:scale-110 transition-transform',
        color === currentColor && 'ring-2 ring-primary ring-offset-2'
      )}
      style={{ backgroundColor: color }}
      onClick={() => handleColorSelect(color)}
      title={label || color}
    />
  )

  // Organize colors by category for better UX
  const colorCategories = {
    'Basic Colors': [
      COLOR_PICKER_COLORS.black,
      COLOR_PICKER_COLORS.gray700,
      COLOR_PICKER_COLORS.gray500,
      COLOR_PICKER_COLORS.gray300,
      COLOR_PICKER_COLORS.white
    ],
    Reds: [
      COLOR_PICKER_COLORS.redDark,
      COLOR_PICKER_COLORS.red,
      COLOR_PICKER_COLORS.redLight,
      COLOR_PICKER_COLORS.rose
    ],
    'Oranges & Yellows': [
      COLOR_PICKER_COLORS.orangeDark,
      COLOR_PICKER_COLORS.orange,
      COLOR_PICKER_COLORS.orangeLight,
      COLOR_PICKER_COLORS.yellowDark,
      COLOR_PICKER_COLORS.yellow,
      COLOR_PICKER_COLORS.yellowLight
    ],
    Greens: [
      COLOR_PICKER_COLORS.greenDark,
      COLOR_PICKER_COLORS.green,
      COLOR_PICKER_COLORS.greenLight,
      COLOR_PICKER_COLORS.emerald,
      COLOR_PICKER_COLORS.teal,
      COLOR_PICKER_COLORS.cyan
    ],
    Blues: [
      COLOR_PICKER_COLORS.blueDark,
      COLOR_PICKER_COLORS.blue,
      COLOR_PICKER_COLORS.blueLight,
      COLOR_PICKER_COLORS.indigo
    ],
    'Purples & Pinks': [
      COLOR_PICKER_COLORS.purpleDark,
      COLOR_PICKER_COLORS.purple,
      COLOR_PICKER_COLORS.purpleLight,
      COLOR_PICKER_COLORS.violet,
      COLOR_PICKER_COLORS.pinkDark,
      COLOR_PICKER_COLORS.pink,
      COLOR_PICKER_COLORS.pinkLight
    ]
  }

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
          <Baseline className="h-4 w-4 m-auto" style={{ color: currentColor || undefined }} />
        </Button>
      </PopoverTrigger>
      <PopoverContent className="w-[320px] p-4" align="center">
        <div className="space-y-4">
          <div className="flex items-center justify-between">
            <p className="text-sm font-medium text-gray-700">Text Color</p>
            <Button variant="ghost" className="h-6 px-2 text-xs gap-1" onClick={handleClearColor}>
              <Eraser className="h-3 w-3" /> Reset
            </Button>
          </div>

          {Object.entries(colorCategories).map(([categoryName, colors]) => (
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
              💡 Tip: Use darker colors on light backgrounds, lighter colors on dark backgrounds
            </p>
          </div>
        </div>
      </PopoverContent>
    </Popover>
  )
}

export default ColorPicker

import { useRef, useState, useEffect } from 'react'
import { useWindowDimensions } from '@/hooks/useWindowDimensions'
import { ImperativePanelHandle } from 'react-resizable-panels'

interface PanelConfig {
  editor: number
  report: number
}

const PANEL_CONFIGS: Record<'default' | 'maximized', PanelConfig> = {
  default: {
    editor: 70,
    report: 30
  },
  maximized: {
    editor: 80,
    report: 20
  }
} as const

// TODO: dodać debounce + wyniesc w inne miejsce bo u studenta tez korzystamy z tego hook'a?
export const useStep = () => {
  const [isMaximizedEditor, setIsMaximizedEditor] = useState(false)
  const editorPanelRef = useRef<ImperativePanelHandle>(null)
  const reportPanelRef = useRef<ImperativePanelHandle>(null)

  const contentRef = useRef<HTMLDivElement>(null)
  const { width, height } = useWindowDimensions()
  const [editorHeight, setEditorHeight] = useState<number>(200)
  const isMobile = width ? width <= 1024 : false

  useEffect(() => {
    const config = isMaximizedEditor ? PANEL_CONFIGS.maximized : PANEL_CONFIGS.default
    editorPanelRef.current?.resize(config.editor)
    reportPanelRef.current?.resize(config.report)
  }, [isMaximizedEditor])

  useEffect(() => {
    const calculateEditorHeight = () => {
      if (!contentRef.current || !height) return

      const contentRect = contentRef.current.getBoundingClientRect()
      const availableHeight = height - contentRect.top - contentRect.height - 148

      const minHeight = 200
      const maxHeight = 700
      const boundedHeight = Math.max(minHeight, Math.min(maxHeight, availableHeight))

      setEditorHeight(boundedHeight)
    }

    const resizeObserver = new ResizeObserver(calculateEditorHeight)

    if (contentRef.current) {
      resizeObserver.observe(contentRef.current)
    }

    window.addEventListener('resize', calculateEditorHeight)
    calculateEditorHeight()

    return () => {
      resizeObserver.disconnect()
      window.removeEventListener('resize', calculateEditorHeight)
    }
  }, [isMaximizedEditor, height])

  const toggleEditorSize = () => setIsMaximizedEditor((prev) => !prev)

  return {
    contentRef,
    isMaximizedEditor,
    editorHeight,
    isMobile,
    toggleEditorSize,
    editorPanelRef,
    reportPanelRef,
    panelConfig: isMaximizedEditor ? PANEL_CONFIGS.maximized : PANEL_CONFIGS.default
  }
}

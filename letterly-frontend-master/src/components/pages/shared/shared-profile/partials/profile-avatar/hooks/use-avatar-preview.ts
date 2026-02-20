import { useRef, useState, useEffect } from 'react'
import { DocumentDto } from '@/services/LetterlyApi'

interface UseAvatarPreviewState {
  displayMode: 'initials' | 'preview' | 'current'
  previewUrl: string | null
  file: File | null
}

interface UseAvatarPreviewReturn {
  displayMode: UseAvatarPreviewState['displayMode']
  previewUrl: string | null
  file: File | null
  fileInputRef: React.RefObject<HTMLInputElement>
  handleFileChange: (event: React.ChangeEvent<HTMLInputElement>) => void
  handleClear: () => void
  setDisplayMode: (mode: UseAvatarPreviewState['displayMode']) => void
}

export const useAvatarPreview = (initialAvatar: DocumentDto | null): UseAvatarPreviewReturn => {
  const fileInputRef = useRef<HTMLInputElement>(null)
  const [state, setState] = useState<UseAvatarPreviewState>({
    displayMode: initialAvatar?.id ? 'current' : 'initials',
    previewUrl: null,
    file: null
  })

  useEffect(() => {
    setState((prev) => ({
      ...prev,
      displayMode: initialAvatar?.id ? 'current' : 'initials'
    }))
  }, [initialAvatar?.id])

  useEffect(() => {
    return () => {
      if (state.previewUrl) {
        URL.revokeObjectURL(state.previewUrl)
      }
    }
  }, [state.previewUrl])

  const handleFileChange = (event: React.ChangeEvent<HTMLInputElement>) => {
    const file = event.target.files?.[0]
    if (file) {
      if (state.previewUrl) {
        URL.revokeObjectURL(state.previewUrl)
      }

      setState({
        displayMode: 'preview',
        previewUrl: URL.createObjectURL(file),
        file
      })
    }
  }

  const handleClear = () => {
    if (state.previewUrl) {
      URL.revokeObjectURL(state.previewUrl)
    }

    setState({
      displayMode: initialAvatar?.id ? 'current' : 'initials',
      previewUrl: null,
      file: null
    })

    if (fileInputRef.current) {
      fileInputRef.current.value = ''
    }
  }

  return {
    ...state,
    fileInputRef,
    handleFileChange,
    handleClear,
    setDisplayMode: (mode) => setState((prev) => ({ ...prev, displayMode: mode }))
  }
}

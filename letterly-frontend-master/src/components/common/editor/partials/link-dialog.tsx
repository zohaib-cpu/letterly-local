import React, { useState } from 'react'
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
  DialogFooter
} from '@/components/ui/dialog'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Label } from '@/components/ui/label'

interface LinkDialogProps {
  isOpen: boolean
  onClose: () => void
  onInsertLink: (url: string, text?: string) => void
  initialUrl?: string
  initialText?: string
}

const LinkDialog: React.FC<LinkDialogProps> = ({
  isOpen,
  onClose,
  onInsertLink,
  initialUrl = '',
  initialText = ''
}) => {
  const [url, setUrl] = useState(initialUrl)
  const [text, setText] = useState(initialText)
  const [urlError, setUrlError] = useState('')
  const [textError, setTextError] = useState('')

  const handleSubmit = (e?: React.FormEvent) => {
    if (e) {
      e.preventDefault()
      e.stopPropagation()
    }
    const trimmedUrl = url.trim()
    const trimmedText = text.trim()

    let isValid = true
    if (!trimmedUrl) {
      setUrlError('URL is required')
      isValid = false
    } else {
      setUrlError('')
    }

    if (!trimmedText) {
      setTextError('Link text is required')
      isValid = false
    } else {
      setTextError('')
    }

    if (!isValid) {
      return
    }

    onInsertLink(trimmedUrl, trimmedText)
    onClose()
    setUrl('')
    setText('')
  }

  const handleClose = () => {
    onClose()
    setUrl('')
    setText('')
    setUrlError('')
    setTextError('')
  }

  return (
    <Dialog open={isOpen} onOpenChange={handleClose}>
      <DialogContent className="sm:max-w-md">
        <DialogHeader>
          <DialogTitle>Insert Link</DialogTitle>
          <DialogDescription className="sr-only">
            Form to insert a link with URL and display text
          </DialogDescription>
        </DialogHeader>
        <form
          onSubmit={(e) => {
            handleSubmit(e)
          }}
          className="space-y-4"
        >
          <div className="space-y-2">
            <Label htmlFor="url">URL</Label>
            <Input
              id="url"
              type="url"
              placeholder="https://example.com"
              value={url}
              onChange={(e) => {
                setUrl(e.target.value)
                if (urlError) setUrlError('')
              }}
              aria-invalid={!!urlError}
              aria-describedby={urlError ? 'url-error' : undefined}
            />
            {urlError && (
              <p id="url-error" className="text-xs text-destructive" aria-live="polite">
                {urlError}
              </p>
            )}
          </div>
          <div className="space-y-2">
            <Label htmlFor="text">Link Text</Label>
            <Input
              id="text"
              type="text"
              placeholder="Link text"
              value={text}
              onChange={(e) => {
                setText(e.target.value)
                if (textError) setTextError('')
              }}
              aria-invalid={!!textError}
              aria-describedby={textError ? 'text-error' : undefined}
            />
            {textError && (
              <p id="text-error" className="text-xs text-destructive" aria-live="polite">
                {textError}
              </p>
            )}
          </div>
          <DialogFooter>
            <Button type="button" variant="outlined" onClick={handleClose}>
              Cancel
            </Button>
            <Button type="submit">Insert Link</Button>
          </DialogFooter>
        </form>
      </DialogContent>
    </Dialog>
  )
}

export default LinkDialog

import React, { useCallback, useState, useRef } from 'react'
import { Editor, Transforms } from 'slate'
import mammoth from 'mammoth'
import { cleanHtmlForSlate } from '../utils/cleanHtmlForSlate'
import { docToSlate } from '../utils/docToSlate'
import { Upload } from 'lucide-react'
import { Button } from '@/components/ui/button'
import { cn } from '@/utils/cn'

interface FileImportProps {
  editor: Editor
  className?: string
}

const htmlToSlate = (html: string) => {
  const cleanedHtml = cleanHtmlForSlate(html)
  const parser = new DOMParser()
  const doc = parser.parseFromString(cleanedHtml, 'text/html')
  return docToSlate(doc.body)
}

const FileImport: React.FC<FileImportProps> = ({ editor, className }) => {
  const [isImporting, setIsImporting] = useState(false)
  const fileInputRef = useRef<HTMLInputElement>(null)

  const handleFileUpload = useCallback(
    async (event: React.ChangeEvent<HTMLInputElement>) => {
      const file = event.target.files?.[0]
      if (!file) return

      setIsImporting(true)

      try {
        const arrayBuffer = await file.arrayBuffer()
        const result = await mammoth.convertToHtml({ arrayBuffer })

        if (!result?.value) {
          throw new Error('Failed to convert document to HTML')
        }

        const slateNodes = htmlToSlate(result.value)

        Editor.withoutNormalizing(editor, () => {
          Transforms.insertNodes(editor, slateNodes)
        })
      } catch (error) {
        console.error('Import error:', error)
      } finally {
        setIsImporting(false)
        if (fileInputRef.current) {
          fileInputRef.current.value = ''
        }
      }
    },
    [editor]
  )

  const handleClick = (e: React.MouseEvent) => {
    e.preventDefault()
    fileInputRef.current?.click()
  }

  return (
    <div className={cn('relative', className)}>
      <input
        type="file"
        ref={fileInputRef}
        accept=".doc,.docx"
        onChange={handleFileUpload}
        disabled={isImporting}
        className="hidden"
      />
      <Button
        variant="outlined"
        size="icon"
        onClick={handleClick}
        disabled={isImporting}
        className="relative border-none hover:bg-gray-200 min-w-10"
      >
        <Upload className="h-4 w-4 mx-auto text-primary" />
        {isImporting && (
          <div className="absolute inset-0 flex items-center justify-center bg-white bg-opacity-75">
            <div className="w-4 h-4 border-2 border-gray-900 border-t-transparent rounded-full animate-spin" />
          </div>
        )}
      </Button>
    </div>
  )
}

export default FileImport

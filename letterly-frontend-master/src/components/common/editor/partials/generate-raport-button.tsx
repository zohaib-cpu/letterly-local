import React from 'react'
import { useDocxHandler } from '@/hooks/useDocxGeneration'
import { Button } from '@/components/ui/button'
import { useToasts } from '@/context/toast-provider'
import { Download } from 'lucide-react'

interface DownloadDocxButtonProps {
  content: any
  filename?: string
}

export const DownloadDocxButton: React.FC<DownloadDocxButtonProps> = ({ content, filename }) => {
  const { addErrorToast } = useToasts()
  const { handleDownload, isGenerating } = useDocxHandler({
    onError: (error) => addErrorToast(error.message)
  })

  return (
    <Button
      onClick={() => handleDownload(content, filename)}
      type="button"
      variant="link"
      disabled={isGenerating}
      className="px-0 gap-2 no-underline"
    >
      {isGenerating ? (
        'Generating...'
      ) : (
        <>
          <Download size={16} /> Download feedback report
        </>
      )}
    </Button>
  )
}

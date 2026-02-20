'use client'

import React from 'react'
import { Button } from '@/components/ui/button'
import { Loader2, AlertCircle, RefreshCw } from 'lucide-react'
import type { LoadingStateProps, ErrorStateProps, DocumentListProps } from './component-types'

// =============================================================================
// COMMON UI COMPONENTS
// =============================================================================

export const LoadingState: React.FC<LoadingStateProps> = ({ message = 'Loading...' }) => (
  <div className="flex flex-col items-center justify-center p-8 space-y-4">
    <Loader2 className="h-8 w-8 animate-spin text-primary" />
    <p className="text-sm text-muted-foreground">{message}</p>
  </div>
)

export const ErrorState: React.FC<ErrorStateProps> = ({ message, onRetry }) => (
  <div className="flex flex-col items-center justify-center p-8 space-y-4">
    <AlertCircle className="h-8 w-8 text-red-500" />
    <p className="text-sm text-red-600">{message}</p>
    {onRetry && (
      <Button onClick={onRetry} variant="outlined">
        <RefreshCw className="h-4 w-4 mr-2" />
        Retry
      </Button>
    )}
  </div>
)

export const DocumentList: React.FC<DocumentListProps> = ({ title, documents }) => {
  if (!documents?.length) return null

  return (
    <div>
      <h4 className="font-medium text-sm mb-2">{title}</h4>
      <div className="space-y-2">
        {documents.map((doc, index) => (
          <div key={index} className="flex items-center gap-2 p-2 bg-muted rounded">
            <span className="text-sm">{doc.documentName || doc.fileName}</span>
            {doc.documentUrl && (
              <a
                href={doc.documentUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="text-xs text-blue-600 hover:underline"
              >
                View
              </a>
            )}
          </div>
        ))}
      </div>
    </div>
  )
}

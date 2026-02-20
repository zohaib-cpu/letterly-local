'use client'

import React from 'react'
import { Card, CardContent } from '@/components/ui/card'

export interface SubmissionDocument {
  name?: string
  type?: string
  size?: string
  url?: string
  filename?: string // Alternative property name sometimes used
}

interface SubmissionDocumentsProps {
  documents: SubmissionDocument[]
}

export const SubmissionDocuments: React.FC<SubmissionDocumentsProps> = ({ documents }) => {
  if (!documents || documents.length === 0) return null

  return (
    <Card data-testid="admin-submission-documents">
      <CardContent className="pt-6">
        <h4 className="font-semibold mb-3" data-testid="admin-submission-documents-title">
          Attached Documents
        </h4>
        <div className="space-y-2" data-testid="admin-submission-documents-list">
          {documents.map((doc, index) => (
            <div
              key={index}
              className="flex items-center justify-between p-3 border rounded-lg"
              data-testid={`admin-submission-document-${index}`}
            >
              <div>
                <p className="font-medium" data-testid={`admin-submission-document-name-${index}`}>
                  {doc.name || doc.filename || `Document ${index + 1}`}
                </p>
                <p
                  className="text-sm text-muted-foreground"
                  data-testid={`admin-submission-document-info-${index}`}
                >
                  {doc.type || 'Unknown type'} • {doc.size || 'Unknown size'}
                </p>
              </div>
              {doc.url && (
                <a
                  href={doc.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-blue-600 hover:text-blue-800 text-sm font-medium"
                  data-testid={`admin-submission-document-link-${index}`}
                >
                  View
                </a>
              )}
            </div>
          ))}
        </div>
      </CardContent>
    </Card>
  )
}

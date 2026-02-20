import React from 'react'
import { Card, CardContent, CardHeader } from '@/components/ui/card'
import { FileListItem } from './file-list-item'
import { useFileUploadContext } from './form-file-upload-provider'

interface FileListProps {
  multiple?: boolean
  maxFiles?: number
  isDownloadableSwitch?: boolean
}

export const FileList: React.FC<FileListProps> = ({
  multiple,
  maxFiles,
  isDownloadableSwitch = true
}) => {
  const {
    internalState,
    activeInitialFiles,
    removeFile,
    removeInitialFile,
    replaceFile,
    replaceInitialFile,
    setFileDownloadable
  } = useFileUploadContext()

  const hasFiles = activeInitialFiles.length > 0 || internalState.newFiles.length > 0

  if (!hasFiles) return null

  return (
    <Card>
      <CardHeader className="flex flex-row items-center justify-between pt-4 pb-2">
        <h3 className="text-sm font-semibold">Your Files:</h3>
        {multiple && (
          <p className="text-sm text-gray-500">
            {activeInitialFiles.length + internalState.newFiles.length}
            {activeInitialFiles.length + internalState.newFiles.length === 1 ? ' file' : ' files'}
            {maxFiles && ` (max ${maxFiles})`}
          </p>
        )}
      </CardHeader>
      <CardContent className="pb-4">
        <ul className="space-y-3">
          {activeInitialFiles.map((file) => (
            <FileListItem
              key={`initial-${file.id}`}
              id={`initial-${file.id}`}
              isDownloadable={file.isDownloadable}
              setFileDownloadable={(value) => setFileDownloadable(file.id, value)}
              muxVideo={file.muxVideo}
              fileName={`${file.title}`}
              isInitial
              onReplace={() => replaceInitialFile(file.id)}
              onRemove={() => removeInitialFile(file.id)}
              isDownloadableSwitch={isDownloadableSwitch}
            />
          ))}
          {internalState.newFiles.map((file, index) => (
            <FileListItem
              key={`new-${file.name}-${index}`}
              id={`new-${file.name}-${index}`}
              isDownloadable={
                file.file?.isDownloadable === undefined ? true : file.file.isDownloadable
              }
              setFileDownloadable={(value) => setFileDownloadable(index, value, true)}
              fileName={file.name}
              onReplace={() => replaceFile(index)}
              onRemove={() => removeFile(index)}
              isDownloadableSwitch={isDownloadableSwitch}
            />
          ))}
        </ul>
      </CardContent>
    </Card>
  )
}

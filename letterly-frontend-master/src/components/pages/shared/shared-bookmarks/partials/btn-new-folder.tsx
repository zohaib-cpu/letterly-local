import React, { useState } from 'react'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
  DialogTrigger
} from '@/components/ui/dialog'
import { useSubmitCreateBookmarkFolder } from '../hooks/useSubmitCreateBookmarkFolder'

interface AddFolderProps {
  onAddFolder: (folderName: string) => void
}

export function BtnNewFolder({ onAddFolder }: AddFolderProps) {
  const [isOpen, setIsOpen] = useState(false)
  const [folderName, setFolderName] = useState('')
  const { submitCreateBookmark } = useSubmitCreateBookmarkFolder()

  const handleAddFolder = () => {
    if (folderName.trim()) {
      onAddFolder(folderName)
      submitCreateBookmark(folderName)
      setFolderName('')
      setIsOpen(false)
    }
  }

  return (
    <Dialog open={isOpen} onOpenChange={setIsOpen}>
      <DialogTrigger asChild>
        <Button className="min-w-fit">+ New Folder</Button>
      </DialogTrigger>
      <DialogContent className="sm:max-w-[425px]">
        <DialogHeader>
          <DialogTitle>Add New Folder</DialogTitle>
          <DialogDescription className="sr-only">
            Create a new folder for organizing bookmarks
          </DialogDescription>
        </DialogHeader>
        <div className="grid gap-4 py-4">
          <Input
            className="w-full"
            variant="form"
            id="folderName"
            value={folderName}
            onChange={(e) => setFolderName(e.target.value)}
            placeholder="Enter folder name"
          />
        </div>
        <div className="flex justify-end space-x-2">
          <Button variant="outlined" onClick={() => setIsOpen(false)}>
            Cancel
          </Button>
          <Button onClick={handleAddFolder}>Add</Button>
        </div>
      </DialogContent>
    </Dialog>
  )
}

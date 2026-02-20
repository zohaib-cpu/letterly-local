import { Input } from 'components/ui/input'
import { BtnNewFolder } from './btn-new-folder'

interface BookmarksHeaderProps {
  onAddFolder: (folderName: string) => void
  onSearch: (searchTerm: string) => void
}

export function BookmarksHeaders({ onAddFolder, onSearch }: BookmarksHeaderProps) {
  return (
    <div className="w-full pb-6 mt-6">
      <div className="flex flex-col md:flex-row justify-between items-start md:items-center mb-4">
        <div className="flex w-full md:w-auto space-x-6">
          <BtnNewFolder onAddFolder={onAddFolder} />
          <Input
            className="w-full md:w-64"
            variant="search"
            onChange={(e) => onSearch(e.target.value)}
            placeholder="Search..."
          />
        </div>
      </div>
      <div className="text-gray-400 text-sm">All bookmarks</div>
    </div>
  )
}

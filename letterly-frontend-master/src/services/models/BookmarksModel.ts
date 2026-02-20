import { api } from 'services/api'

import { ApiModel } from './ApiModel'

export class BookmarksModel extends ApiModel<typeof api.getBookmarks> {
  get rawData() {
    if (!this.resource.data || !Array.isArray(this.resource.data.data)) {
      return []
    }
    return this.ensureBookmarks(this.resource.data.data)
  }

  // TODO Temporary solution, API needs to be improved
  ensureBookmarks(bookmarkArray: any[]): any[] {
    return bookmarkArray.map((bookmark) => {
      if (!Array.isArray(bookmark.bookmarks)) {
        bookmark.bookmarks = []
      }

      if (bookmark.bookmarks.length > 0) {
        bookmark.bookmarks = this.ensureBookmarks(bookmark.bookmarks)
      }

      return bookmark
    })
  }
}

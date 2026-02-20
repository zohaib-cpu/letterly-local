export const BOOKMARK_TYPE = {
  OTHER: 'other',
  FOLDER: 'folder',
  CLASS: 'class',
  CLASS_TOPIC: 'class_topic',
  ASSIGNMENT: 'assignment'
} as const

export type BookmarkType = (typeof BOOKMARK_TYPE)[keyof typeof BOOKMARK_TYPE]

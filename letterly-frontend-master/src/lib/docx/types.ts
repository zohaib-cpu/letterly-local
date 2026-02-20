export interface TextRunOptions {
  text: string
  bold?: boolean
  italic?: boolean
  underline?: boolean
  break?: number
  strikethrough?: boolean
}

export interface Block {
  type: 'paragraph' | 'heading-one' | 'heading-two' | 'heading-three'
  children: (TextRunOptions | CommentBlock)[]
}

export interface CommentBlock {
  type: 'comment'
  commentText: string
  children: TextRunOptions[]
  knowledgePointId?: string
}

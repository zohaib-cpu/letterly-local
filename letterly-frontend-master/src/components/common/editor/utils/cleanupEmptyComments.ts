import { isEmptyComment } from './isEmptyComment'
import { Transforms, Element, Editor } from 'slate'

// Helper function to remove empty comments from the editor
export const cleanupEmptyComments = (editor: Editor) => {
  const emptyCommentNodes = Array.from(
    Editor.nodes(editor, {
      match: (n) => Element.isElement(n) && n.type === 'comment' && isEmptyComment(n),
      mode: 'all'
    })
  )

  // Remove empty comments from bottom to top to avoid path invalidation
  for (const [_, path] of emptyCommentNodes.reverse()) {
    Transforms.unwrapNodes(editor, {
      at: path,
      match: (n) => Element.isElement(n) && n.type === 'comment'
    })
  }
}

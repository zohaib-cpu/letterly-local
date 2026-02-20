import { Element, Node } from 'slate'

// Helper function to check if a comment node is empty
export const isEmptyComment = (node: Node): boolean => {
  if (!Element.isElement(node) || node.type !== 'comment') return false
  return Node.string(node).trim() === ''
}

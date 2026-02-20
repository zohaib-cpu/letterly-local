import { Descendant } from 'slate'
import { CommentElement, CustomElement, CustomText } from 'components/common/editor/types'

const isText = (node: Descendant): node is CustomText => {
  return 'text' in node
}

const isElement = (node: Descendant): node is CustomElement => {
  return 'type' in node && 'children' in node
}

const isCommentElement = (node: CustomElement): node is CommentElement => {
  return node.type === 'comment'
}

export const extractTextFromNode = (node: Descendant): string => {
  if (isText(node)) {
    return node.text
  } else if (isElement(node)) {
    if (isCommentElement(node)) {
      return ''
    }
    return node.children.map(extractTextFromNode).join('')
  }
  return ''
}

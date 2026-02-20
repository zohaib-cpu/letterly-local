import { Editor } from 'slate'

export const withComments = (editor: Editor) => {
  const { isInline, isVoid } = editor

  editor.isInline = (element) => {
    return element.type === 'comment' ? true : isInline(element)
  }

  editor.isVoid = (element) => {
    return element.type === 'comment' ? false : isVoid(element)
  }

  return editor
}

import { Editor } from 'slate'

export const withLinks = (editor: Editor) => {
  const { isInline } = editor

  editor.isInline = (element) => {
    return element.type === 'link' ? true : isInline(element)
  }

  return editor
}

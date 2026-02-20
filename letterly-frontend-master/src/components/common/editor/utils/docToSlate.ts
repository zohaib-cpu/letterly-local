import { jsx } from 'slate-hyperscript'

export const docToSlate = (node: Node): any => {
  if (node.nodeType === Node.TEXT_NODE) {
    return { text: node.textContent || '' }
  }

  if (node.nodeType !== Node.ELEMENT_NODE) {
    return null
  }

  const element = node as HTMLElement
  const children = Array.from(element.childNodes)
    .map(docToSlate)
    .flat()
    .filter((child) => child !== null)

  if (children.length === 0) {
    children.push({ text: '' })
  }

  const mergeTextNodes = (nodes: any[]) => {
    if (!nodes.length) return [{ text: '' }]

    return nodes.reduce((acc, node) => {
      if (typeof node === 'string') {
        node = { text: node }
      }
      if (acc.length === 0 || !node.text) {
        acc.push(node)
      } else {
        const lastNode = acc[acc.length - 1]
        if (node.text && Object.keys(node).length === 1 && Object.keys(lastNode).length === 1) {
          lastNode.text += node.text
        } else {
          acc.push(node)
        }
      }
      return acc
    }, [])
  }

  const createFormattedText = (text: string, format: Record<string, any>) => {
    return { text: text || '', ...format }
  }

  switch (element.nodeName.toLowerCase()) {
    case 'body': {
      const bodyNodes = mergeTextNodes(children)
      return jsx('fragment', {}, bodyNodes)
    }
    case 'p': {
      const hasLink = Array.from(element.getElementsByTagName('a')).length > 0
      if (hasLink) {
        return jsx('element', { type: 'paragraph' }, mergeTextNodes(children))
      }
      if (element.parentElement && element.parentElement.nodeName.toLowerCase() === 'p') {
        return children
      }
      return jsx('element', { type: 'paragraph' }, mergeTextNodes(children))
    }
    case 'a': {
      const url = element.getAttribute('href') || ''
      return jsx('element', { type: 'link', url }, mergeTextNodes(children))
    }
    case 'h1':
      return jsx('element', { type: 'heading-one' }, mergeTextNodes(children))
    case 'h2':
      return jsx('element', { type: 'heading-two' }, mergeTextNodes(children))
    case 'h3':
      return jsx('element', { type: 'heading-three' }, mergeTextNodes(children))
    case 'ul':
      return jsx('element', { type: 'bulleted-list' }, children)
    case 'ol':
      return jsx('element', { type: 'numbered-list' }, children)
    case 'li':
      return jsx('element', { type: 'list-item' }, mergeTextNodes(children))
    case 'strong':
    case 'b':
      return children.map((child) => createFormattedText(child.text || '', { bold: true }))
    case 'em':
    case 'i':
      return children.map((child) => createFormattedText(child.text || '', { italic: true }))
    case 'u':
      return children.map((child) => createFormattedText(child.text || '', { underline: true }))
    case 'span': {
      const style = element.getAttribute('style') || ''
      const styles = style.split(';').reduce<Record<string, string>>((acc, decl) => {
        const [prop, val] = decl.split(':').map((s) => s && s.trim())
        if (prop && val) acc[prop] = val
        return acc
      }, {})

      const color = styles['color']
      const backgroundColor = styles['background-color']

      if (color || backgroundColor) {
        return children.map((child) =>
          createFormattedText(child.text || '', {
            ...(color ? { color } : {}),
            ...(backgroundColor ? { backgroundColor } : {})
          })
        )
      }
      return children
    }
    case 'br':
      return { text: '\n' }
    default:
      return children.length ? children : [{ text: '' }]
  }
}

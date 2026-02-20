import { Element, Descendant } from 'slate'

export const cleanSlateDocument = (nodes: Descendant[] | undefined): Descendant[] => {
  if (!nodes) return []

  const processNode = (node: Descendant): Descendant[] => {
    if (!Element.isElement(node)) {
      if (node.strikethrough === true) {
        return []
      }

      const cleanNode = { ...node }
      delete cleanNode.color
      return [cleanNode]
    }

    const processedChildren = node.children.flatMap(processNode)

    if (node.type === 'comment') {
      return processedChildren
    }

    if (processedChildren.length === 0) {
      return []
    }

    return [
      {
        ...node,
        children: processedChildren
      }
    ]
  }

  return nodes.flatMap(processNode)
}

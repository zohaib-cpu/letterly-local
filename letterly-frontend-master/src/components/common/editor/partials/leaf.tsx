import React from 'react'
import { RenderLeafProps } from 'slate-react'

const Leaf: React.FC<RenderLeafProps> = ({ attributes, children, leaf }) => {
  let styledChildren = children

  if (leaf.bold) {
    styledChildren = <strong>{styledChildren}</strong>
  }

  if (leaf.italic) {
    styledChildren = <em>{styledChildren}</em>
  }

  if (leaf.underline) {
    styledChildren = <u>{styledChildren}</u>
  }

  if (leaf.strikethrough) {
    styledChildren = <s>{styledChildren}</s>
  }

  if (leaf.superscript) {
    styledChildren = <sup>{styledChildren}</sup>
  }

  if (leaf.subscript) {
    styledChildren = <sub>{styledChildren}</sub>
  }

  if (leaf.code) {
    styledChildren = (
      <code className="bg-gray-100 px-1 py-0.5 rounded text-sm font-mono">{styledChildren}</code>
    )
  }

  if (leaf.highlight) {
    styledChildren = <mark className="bg-yellow-200 px-1 rounded">{styledChildren}</mark>
  }

  const style: React.CSSProperties = {}

  if (leaf.color) {
    style.color = leaf.color
  }

  if (leaf.backgroundColor) {
    style.backgroundColor = leaf.backgroundColor
  }

  return (
    <span {...attributes} style={Object.keys(style).length > 0 ? style : undefined}>
      {styledChildren}
    </span>
  )
}

export default Leaf

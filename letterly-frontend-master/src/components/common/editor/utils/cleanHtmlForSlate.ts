export const cleanHtmlForSlate = (html: string): string => {
  const parser = new DOMParser()
  const doc = parser.parseFromString(html, 'text/html')

  const elementsToRemove = [
    'img',
    'table',
    'tr',
    'td',
    'th',
    'thead',
    'tbody',
    'tfoot',
    'figure',
    'figcaption',
    'svg',
    'canvas',
    'audio',
    'video',
    'iframe',
    'embed',
    'object',
    'noscript',
    'script',
    'style'
  ]

  elementsToRemove.forEach((tag) => {
    const elements = doc.getElementsByTagName(tag)
    for (let i = elements.length - 1; i >= 0; i--) {
      elements[i].parentNode?.removeChild(elements[i])
    }
  })

  const allElements = doc.getElementsByTagName('*')
  for (let i = 0; i < allElements.length; i++) {
    const el = allElements[i] as HTMLElement
    el.removeAttribute('class')

    const tag = el.tagName.toLowerCase()
    if (tag === 'span') {
      const styleAttr = el.getAttribute('style') || ''
      if (styleAttr) {
        const allowed: Record<string, string> = {}
        styleAttr
          .split(';')
          .map((s) => s.trim())
          .filter(Boolean)
          .forEach((decl) => {
            const [prop, val] = decl.split(':').map((s) => s && s.trim())
            if (!prop || !val) return
            const lowerProp = prop.toLowerCase()
            if (lowerProp === 'color' || lowerProp === 'background-color') {
              allowed[lowerProp] = val
            }
          })

        const serialized = Object.entries(allowed)
          .map(([k, v]) => `${k}: ${v}`)
          .join('; ')

        if (serialized) {
          el.setAttribute('style', serialized)
        } else {
          el.removeAttribute('style')
        }
      }
    } else {
      el.removeAttribute('style')
    }
  }

  return doc.body.innerHTML
}

export const denormalizeString = (urlString: string): string => {
  if (!urlString) return ''

  return urlString
    .split('-')
    .map((word) => word.charAt(0).toUpperCase() + word.slice(1))
    .join(' ')
}

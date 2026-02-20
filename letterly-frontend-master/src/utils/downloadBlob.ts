export const downloadBlob = (blob: Blob, filename: string) => {
  const url = URL.createObjectURL(blob)

  Object.assign(document.createElement('a'), {
    href: url,
    download: filename
  }).click()

  URL.revokeObjectURL(url)
}

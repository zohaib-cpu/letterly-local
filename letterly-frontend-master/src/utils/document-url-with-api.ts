export const documentUrlwithApi = (path: string) => {
  return `/api${path.startsWith('/') ? '' : '/'}${path}`
}

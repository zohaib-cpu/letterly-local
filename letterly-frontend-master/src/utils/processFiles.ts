interface FileObject {
  id: number | string
  [key: string]: any
}

type FileInput = FileObject | FileObject[] | null | undefined

export const processFiles = <T extends boolean = false>(
  input: FileInput,
  fullObjects?: T
): T extends true ? FileObject[] : number[] => {
  if (!input) return [] as any

  const items = Array.isArray(input) ? input : [input]

  return (
    fullObjects
      ? items
      : items
          .map((item) => {
            const id = item.id
            return typeof id === 'string' ? Number(id) : id
          })
          .filter((id) => !isNaN(id))
  ) as any
}

// TODO: te interface sa w obu (select/multi select) - wiec nalezy je wynieść do pliku types - i odpowiednio poprawic importy!
export interface Option<T = number> {
  id: T
  value: T
  label: string
  disabled?: boolean
  groupId?: string | number
}

export interface OptionGroup {
  id: string | number
  label: string
}

export const groupOptions = <T>(options: Option<T>[], groups?: OptionGroup[]) => {
  const result = {
    ungrouped: !groups ? options : options.filter((option) => !option.groupId),
    grouped: {} as Record<string | number, Option<T>[]>
  }

  if (groups) {
    groups.forEach((group) => {
      result.grouped[group.id] = options.filter((option) => option.groupId === group.id)
    })
  }

  return result
}

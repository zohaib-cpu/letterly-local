import React, {
  createContext,
  useContext,
  useState,
  PropsWithChildren,
  Dispatch,
  SetStateAction,
  useRef,
  useCallback
} from 'react'

type FormDataContextType<TData = any> = {
  dataContext: TData[]
  setDataContext: Dispatch<SetStateAction<TData[]>>
  editorRefs: Map<string | number, React.RefObject<{ getValue: () => any }>>
  setEditorRef: (id: string | number, ref: React.RefObject<{ getValue: () => any }>) => void
  getEditorRef: (id: string | number) => React.RefObject<{ getValue: () => any }> | undefined
}

const FormDataContext = createContext<FormDataContextType>(undefined!)

export interface FormDataProviderProps<TData> extends PropsWithChildren {
  initialData?: TData[]
}

export function FormDataProvider<TData>({
  initialData = [] as TData[],
  children
}: FormDataProviderProps<TData>) {
  const [dataContext, setDataContext] = useState<TData[]>(initialData)
  const editorRefsMap = useRef<Map<string | number, React.RefObject<{ getValue: () => any }>>>(
    new Map()
  )

  const setEditorRef = useCallback(
    (id: string | number, ref: React.RefObject<{ getValue: () => any }>) => {
      editorRefsMap.current.set(id, ref)
    },
    []
  )

  const getEditorRef = useCallback((id: string | number) => {
    return editorRefsMap.current.get(id)
  }, [])

  return (
    <FormDataContext.Provider
      value={
        {
          dataContext,
          setDataContext,
          editorRefs: editorRefsMap.current,
          setEditorRef,
          getEditorRef
        } as FormDataContextType
      }
    >
      {children}
    </FormDataContext.Provider>
  )
}

export function useFormData<T>(): FormDataContextType<T> {
  const context = useContext(FormDataContext)

  if (!context) {
    throw new Error('useFormData must be used within a FormDataProvider')
  }

  return context as FormDataContextType<T>
}

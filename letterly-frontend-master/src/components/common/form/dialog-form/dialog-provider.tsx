import { useSearchParams, useRouter } from 'next/navigation'
import React, {
  createContext,
  useContext,
  useState,
  PropsWithChildren,
  Dispatch,
  SetStateAction,
  useEffect,
  useRef
} from 'react'
import { UrlParam, urlParamsHelper } from '../../../../utils/url-param-helper'

interface BaseFormContextType {
  currentStep: number
  handleNext: () => void
  handlePrevious: () => void
  handleClose: (paramsToRemove?: UrlParam[]) => void
  handleOpen: (open: boolean) => void
  formData: any
  updateFormData: (data: any) => void
  isOpenDialog: boolean
  setIsOpenDialog: Dispatch<SetStateAction<boolean>>
}

interface DialogContextType<TData> extends BaseFormContextType {
  dialogData: TData
  updateDialogData: (data: Partial<TData>) => void
  openWithoutClosing?: boolean
  allowClose?: () => void // Function to allow the dialog to close
  shouldCloseDialogRef: React.MutableRefObject<boolean> // Ref for immediate access
}

const DialogContext = createContext<DialogContextType<any> | undefined>(undefined)

export interface DialogProviderProps<TData> extends PropsWithChildren {
  initialDialogData?: TData
  openWithoutClosing?: boolean
  params?: UrlParam[]
  onClosed?: () => void
  initialStep?: number
  allowClose?: () => void // Function to allow the dialog to close
}

export function DialogProvider<TData>(props: DialogProviderProps<TData>) {
  const {
    initialDialogData = {} as TData,
    params,
    openWithoutClosing = false,
    onClosed,
    initialStep = 0,
    allowClose,
    children
  } = props
  const router = useRouter()
  const searchParams = useSearchParams()

  const [isOpenDialog, setIsOpenDialog] = useState(openWithoutClosing)
  const [currentStep, setCurrentStep] = useState(initialStep)
  const [formData, setFormData] = useState({})
  const [dialogData, setDialogData] = useState<TData>(initialDialogData)
  const [suppressOpenFromParams, setSuppressOpenFromParams] = useState(false)
  const shouldCloseDialogRef = useRef(false)
  const debug = (..._args: any[]) => {}

  useEffect(() => {
    if (!params) return
    const paramsMatch = urlParamsHelper.checkIfParamsMatch(params)
    if (paramsMatch && !isOpenDialog && !suppressOpenFromParams) {
      debug('Params matched. Opening dialog.')
      setIsOpenDialog(true)
    }
  }, [searchParams, params, isOpenDialog, suppressOpenFromParams])

  useEffect(() => {
    if (!params) return
    const paramsMatch = urlParamsHelper.checkIfParamsMatch(params)
    if (!paramsMatch && suppressOpenFromParams) {
      setSuppressOpenFromParams(false)
    }
  }, [searchParams, params, suppressOpenFromParams])

  useEffect(() => {
    setDialogData((prev) => ({ ...prev, ...initialDialogData }))
  }, [initialDialogData])

  const handleNext = () => {
    setCurrentStep((prev) => prev + 1)
  }

  const handlePrevious = () => {
    setCurrentStep((prev) => prev - 1)
  }

  const handleOpen = (open: boolean) => {
    debug('onOpenChange called', { open, openWithoutClosing })
    if (!openWithoutClosing) {
      setIsOpenDialog(open)
    }

    if (params) {
      const paramsAlreadyPresent = urlParamsHelper.checkIfParamsMatch(params)
      if (open && !paramsAlreadyPresent) {
        debug('Updating URL to open with params', params)
        urlParamsHelper.updateUrl(params, router, true, {
          navigationType: 'replace',
          scroll: false
        })
      } else if (!open && paramsAlreadyPresent) {
        debug('Removing params to close', params)
        setSuppressOpenFromParams(true)
        urlParamsHelper.removeParams(params, router, {
          navigationType: 'replace',
          scroll: false
        })
      } else {
        debug('No URL change needed', { open, paramsAlreadyPresent })
      }
    }
  }

  const handleClose = (paramsToRemove?: UrlParam[]) => {
    debug('handleClose called, closing dialog')

    // Allow closing when handleClose is explicitly called
    if (allowClose) {
      allowClose()
    }

    setCurrentStep(initialStep)
    setIsOpenDialog(false)

    // Reset the shouldCloseDialog ref when dialog closes
    shouldCloseDialogRef.current = false

    const allParamsToRemove =
      paramsToRemove && Array.isArray(paramsToRemove)
        ? [...(params || []), ...paramsToRemove]
        : params

    if (allParamsToRemove?.length) {
      // Set suppression flag before removing params to prevent reopening
      setSuppressOpenFromParams(true)
      urlParamsHelper.removeParams(allParamsToRemove, router, {
        navigationType: 'replace',
        scroll: false
      })
    }

    if (onClosed) {
      onClosed()
    }
  }

  const updateFormData = (data: any) => {
    setFormData((prev) => ({ ...prev, ...data }))
  }

  const updateDialogData = (data: Partial<TData>) => {
    setDialogData((prev) => ({ ...prev, ...data }))
  }

  const contextValue: DialogContextType<TData> = {
    currentStep,
    handleNext,
    handlePrevious,
    handleClose,
    handleOpen,
    formData,
    updateFormData,
    dialogData,
    updateDialogData,
    isOpenDialog,
    openWithoutClosing,
    setIsOpenDialog,
    allowClose,
    shouldCloseDialogRef
  }

  return <DialogContext.Provider value={contextValue}>{children}</DialogContext.Provider>
}

export function useDialogContext<TData>() {
  const context = useContext(DialogContext)
  if (context === undefined) {
    throw new Error('useDialogContext must be used within a DialogProvider')
  }
  return context as DialogContextType<TData>
}

import React, { ReactNode } from 'react'
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
  DialogCloseProvider,
  DialogFooter
} from 'components/ui/dialog'
import { Button } from 'components/ui/button'
import { ArrowRight, ChevronLeft } from 'lucide-react'
import { CloseConfirmationPrompt } from 'components/common/form/dialog-form/partials/close-confirmation-prompt'

import {
  DialogProvider,
  DialogProviderProps,
  useDialogContext
} from 'components/common/form/dialog-form/dialog-provider'
import { FormDataProvider } from 'components/common/form/dialog-form/form-data-provider'
import { cn } from '@/utils/cn'

export interface DialogStep {
  content: ReactNode
  dialogContentStyles?: string
}

export interface DialogFormProps {
  steps: DialogStep[]
  triggerButton?: ReactNode
  header?: string
  description?: string
  withTrigger?: boolean
  showCloseInsteadOfPrevious?: boolean
  hidePreviousButton?: boolean
  // When true, clicking "X" shows a styled confirmation overlay instead of closing immediately.
  // Used for assignment dialogs (student / coach) to prevent losing work-in-progress.
  confirmOnClose?: boolean
}

interface DialogFormInternalProps extends DialogFormProps {
  allowCloseRef: React.MutableRefObject<boolean>
  allowClose: () => void
}

const DialogForm: React.FC<DialogFormInternalProps> = ({
  steps,
  header,
  description,
  triggerButton,
  withTrigger = true,
  showCloseInsteadOfPrevious = false,
  hidePreviousButton = false,
  confirmOnClose = false,
  allowCloseRef,
  allowClose
}) => {
  const { currentStep, isOpenDialog, handleOpen, handlePrevious, handleClose, openWithoutClosing } =
    useDialogContext()

  const [showCloseConfirmation, setShowCloseConfirmation] = React.useState(false)

  const handleOpenChange = (open: boolean) => {
    // Only allow closing if explicitly allowed (via close button or ESC)
    if (!open && !allowCloseRef.current) {
      return // Prevent closing
    }
    if (open) {
      allowCloseRef.current = false // Reset when opening
    }
    handleOpen(open)
  }

  const handleCloseButtonClick = () => {
    if (confirmOnClose) {
      // Instead of closing immediately, show a proper confirmation overlay.
      setShowCloseConfirmation(true)
      return
    }

    // Default behaviour – allow dialog to close normally.
    allowClose()
  }

  return (
    <Dialog open={isOpenDialog} onOpenChange={handleOpenChange}>
      {withTrigger && (
        <DialogTrigger asChild>
          {triggerButton || (
            <Button
              title="Action"
              className="p-1 h-8 w-8 bg-others-violet border-primary hover:bg-others-violet rounded-full transition-colors"
            >
              <ArrowRight className="text-primary" />
            </Button>
          )}
        </DialogTrigger>
      )}
      <DialogCloseProvider value={{ allowClose }}>
        <DialogContent
          className={cn(
            `max-h-[90vh] overflow-y-auto ${steps[currentStep]?.dialogContentStyles || ''}`,
            {
              '[&>button]:hidden': openWithoutClosing
            }
          )}
          onEscapeKeyDown={() => {
            // Allow ESC to close
            allowClose()
          }}
          onCloseButtonClick={handleCloseButtonClick}
          onClick={(e) => {
            // Prevent clicks inside dialog from propagating and potentially closing it
            e.stopPropagation()
          }}
          onPointerDown={(e) => {
            // Prevent pointer down events from propagating
            e.stopPropagation()
          }}
        >
          {header && (
            <DialogHeader>
              <DialogTitle className="text-2xl font-bold">{header}</DialogTitle>
              <DialogDescription className={description ? '' : 'sr-only'}>
                {description || 'Dialog for form input'}
              </DialogDescription>
            </DialogHeader>
          )}
          {!header && (
            <DialogDescription className="sr-only">Dialog for form input</DialogDescription>
          )}
          {steps[currentStep]?.content}
          {currentStep !== 0 && !hidePreviousButton && (
            <DialogFooter className="flex justify-start sm:justify-start">
              <Button
                onClick={() => {
                  if (showCloseInsteadOfPrevious) {
                    allowClose()
                    handleClose()
                  } else {
                    handlePrevious()
                  }
                }}
                variant="outlined"
                className="w-fit"
                type="button"
              >
                {showCloseInsteadOfPrevious ? (
                  'Close'
                ) : (
                  <>
                    <ChevronLeft /> Previous Step
                  </>
                )}
              </Button>
            </DialogFooter>
          )}

          {confirmOnClose && showCloseConfirmation && (
            <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/40 backdrop-blur-sm">
              <CloseConfirmationPrompt
                onBack={() => setShowCloseConfirmation(false)}
                onSaveComplete={() => setShowCloseConfirmation(false)}
              />
            </div>
          )}
        </DialogContent>
      </DialogCloseProvider>
    </Dialog>
  )
}

const DialogFormProvider: React.FC<DialogFormProps & DialogProviderProps<unknown>> = (props) => {
  // Track if we should allow closing (use ref for synchronous access)
  const allowCloseRef = React.useRef(false)

  // Function to allow closing - will be provided to context
  const allowClose = React.useCallback(() => {
    allowCloseRef.current = true
  }, [])

  return (
    <DialogProvider
      initialDialogData={props.initialDialogData}
      params={props.params}
      openWithoutClosing={props.openWithoutClosing}
      onClosed={props.onClosed}
      initialStep={props.initialStep}
      allowClose={allowClose}
    >
      <FormDataProvider>
        <DialogForm {...props} allowCloseRef={allowCloseRef} allowClose={allowClose} />
      </FormDataProvider>
    </DialogProvider>
  )
}

export default DialogFormProvider

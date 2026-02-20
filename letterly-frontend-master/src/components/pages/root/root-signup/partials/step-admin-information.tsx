import React from 'react'
import { FormUserType } from './form-user-type'
import { Alert, AlertDescription } from '@/components/ui/alert'

export const StepAdminInformation: React.FC = () => {
  return (
    <div className="space-y-4">
      <FormUserType />
      <Alert variant="destructive">
        <AlertDescription className="text-xs text-gray-900">
          Great news! We&lsquo;ve let the <b className="capitalize">test</b> administrator know
          about your new account. Keep an eye out for a confirmation email soon.
        </AlertDescription>
      </Alert>
    </div>
  )
}

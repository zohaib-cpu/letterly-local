'use client'

import { Button } from '@/components/ui/button'
import DialogFormProvider from '@/components/common/form/dialog-form/dialog-form'
import { COURSE_STEPS } from './steps'
import React from 'react'

export const AddCourse: React.FC = () => {
  return (
    <DialogFormProvider
      steps={COURSE_STEPS({ isEdit: false })}
      header="Add Course"
      triggerButton={
        <div className="flex mt-4">
          <Button className="ml-auto">+ Course</Button>
        </div>
      }
      initialDialogData={[]}
    />
  )
}

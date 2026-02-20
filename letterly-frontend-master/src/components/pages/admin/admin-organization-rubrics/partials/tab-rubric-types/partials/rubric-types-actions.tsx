import { ActionsEllipsisDropdown } from '@/components/common/actions-ellipsis-dropdown/actions-ellipsis-dropdown'
import React from 'react'
import { RubricTypeDto } from '@/services/LetterlyApi'
import { DialogDeleteRubricType } from '@/components/pages/admin/admin-organization-rubrics/partials/tab-rubric-types/partials/dialog-rubric-types/dialog-delete-rubric-type'
import { DialogEditRubricType } from '@/components/pages/admin/admin-organization-rubrics/partials/tab-rubric-types/partials/dialog-rubric-types/dialog-edit-rubric-type'

export const RubricsActions: React.FC<RubricTypeDto> = (props) => {
  return (
    <ActionsEllipsisDropdown>
      <DialogEditRubricType {...props} />
      <DialogDeleteRubricType {...props} />
    </ActionsEllipsisDropdown>
  )
}

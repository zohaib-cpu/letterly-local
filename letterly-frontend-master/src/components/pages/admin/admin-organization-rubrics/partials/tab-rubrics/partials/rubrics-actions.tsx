import { ActionsEllipsisDropdown } from '@/components/common/actions-ellipsis-dropdown/actions-ellipsis-dropdown'
import React from 'react'
import { RubricNameDto } from '@/services/LetterlyApi'
import { DialogEditRubricName } from '@/components/pages/admin/admin-organization-rubrics/partials/tab-rubrics/partials/rubric-names-dialog/dialog-edit-rubric-name'
import { DialogViewOwners } from '@/components/pages/admin/admin-organization-rubrics/partials/tab-rubrics/partials/rubric-names-dialog/dialog-view-owners'
import { DialogDeleteRubricName } from '@/components/pages/admin/admin-organization-rubrics/partials/tab-rubrics/partials/rubric-names-dialog/dialog-delete-rubric-name'

export const RubricsActions: React.FC<RubricNameDto> = (props) => {
  return (
    <ActionsEllipsisDropdown>
      <DialogViewOwners {...props} />
      <DialogEditRubricName {...props} />
      <DialogDeleteRubricName {...props} />
    </ActionsEllipsisDropdown>
  )
}

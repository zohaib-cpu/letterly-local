import { ActionsEllipsisDropdown } from '@/components/common/actions-ellipsis-dropdown/actions-ellipsis-dropdown'
import { KnowledgePointDto } from '@/services/LetterlyApi'
import { DialogKnowledgePointDelete } from './dialog-knowledge-point/dialog-knowledge-point-delete'
import { DialogKnowledgePointEdit } from './dialog-knowledge-point/dialog-knowledge-point-edit'

export const KnowledgePointActions = ({ data }: { data: KnowledgePointDto }) => {
  return (
    <ActionsEllipsisDropdown>
      <DialogKnowledgePointEdit data={data} />
      <DialogKnowledgePointDelete id={data.id} title={data.knowledgePointName} variant="menuItem" />
    </ActionsEllipsisDropdown>
  )
}

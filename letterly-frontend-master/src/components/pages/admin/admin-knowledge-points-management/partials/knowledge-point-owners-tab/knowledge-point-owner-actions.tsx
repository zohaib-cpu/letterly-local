import { ActionsEllipsisDropdown } from '@/components/common/actions-ellipsis-dropdown/actions-ellipsis-dropdown'
import { KnowledgePointRelationDto } from '@/services/LetterlyApi'
import { DialogKnowledgePointOwnerDelete } from './dialog-knowledge-point-owner/dialog-knowledge-point-owner-delete'

export const KnowledgePointOwnerActions = ({ data }: { data: KnowledgePointRelationDto }) => {
  return (
    <ActionsEllipsisDropdown>
      <DialogKnowledgePointOwnerDelete
        id={data.id}
        knowledgePointName={data.knowledgePoint.knowledgePointName}
        owner={`${data.ownerType} - ${data.ownerName}`}
      />
    </ActionsEllipsisDropdown>
  )
}

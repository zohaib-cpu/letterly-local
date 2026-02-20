import { ActionsEllipsisDropdown } from '@/components/common/actions-ellipsis-dropdown/actions-ellipsis-dropdown'
import { KnowledgePointClassificationDto } from '@/services/LetterlyApi'
import { DialogKnowledgePointClassificationEdit } from './dialog-knowledge-point-classifications/dialog-knowledge-point-classification-edit'
import { DialogKnowledgePointClassificationDelete } from './dialog-knowledge-point-classifications/dialog-knowledge-point-classification-delete'

export const ClassificationActions = ({ data }: { data: KnowledgePointClassificationDto }) => {
  return (
    <ActionsEllipsisDropdown>
      <DialogKnowledgePointClassificationEdit data={data} />
      <DialogKnowledgePointClassificationDelete
        id={data.id}
        title={data.knowledgePointClassificationName}
        variant="menuItem"
      />
    </ActionsEllipsisDropdown>
  )
}

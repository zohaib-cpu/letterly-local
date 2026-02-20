import { Button } from '@/components/ui/button'
import { DialogClose } from '@/components/ui/dialog'
import { useDialogContext } from '@/components/common/form/dialog-form/dialog-provider'
import { RubricNameDto, RubricNameOwnerDto } from '@/services/LetterlyApi'

export const ViewOwnersContent = () => {
  const { dialogData } = useDialogContext<RubricNameDto>()

  return (
    <div className="flex flex-col">
      {filterOwnersType(dialogData.owners, 'organization')}
      {filterOwnersType(dialogData.owners, 'assignment')}
      {filterOwnersType(dialogData.owners, 'class')}
      {filterOwnersType(dialogData.owners, 'lesson')}
      <div className="flex justify-end gap-4">
        <DialogClose asChild>
          <Button variant="outlined" type="button">
            Cancel
          </Button>
        </DialogClose>
      </div>
    </div>
  )
}

const filterOwnersType = (data: RubricNameDto['owners'], type: RubricNameOwnerDto['type']) => {
  const filteredItems = data?.filter((el) => el.type === type)

  return (
    <div className="gap-2 mb-4">
      <div className="font-bold">{type.toUpperCase()}</div>
      {filteredItems && filteredItems.length > 0 ? (
        filteredItems.map((el, index) => {
          return <div key={`${el.name}-${index}`}>{el.name}</div>
        })
      ) : (
        <div>-</div>
      )}
    </div>
  )
}

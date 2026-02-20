import React, { useState } from 'react'
import { Switch } from '@/components/ui/switch'
import { Loader2 } from 'lucide-react'
import { cn } from '@/utils/cn'
import { AssignmentDto } from '@/services/LetterlyApi'
import { useUpdateAssignmentField } from './useUpdateAssignmentField'

interface InlineEditableSwitchProps {
  assignment: AssignmentDto
  value: boolean
  label?: string
}

export const InlineEditableSwitch: React.FC<InlineEditableSwitchProps> = ({
  assignment,
  value,
  label
}) => {
  const [localValue, setLocalValue] = useState<boolean>(value)
  const { updateField, isPending } = useUpdateAssignmentField()
  const [isUpdating, setIsUpdating] = useState(false)

  React.useEffect(() => {
    setLocalValue(value)
  }, [value])

  const handleChange = async (checked: boolean) => {
    // Optimistic update - immediately show new value
    setLocalValue(checked)
    setIsUpdating(true)

    try {
      await updateField({
        assignment,
        field: 'active',
        value: checked
      })
      // Success toast is handled by the hook
    } catch (error) {
      // Error is handled by the hook with rollback
      // Local value will be reverted from props via useEffect
      setLocalValue(value)
    } finally {
      setIsUpdating(false)
    }
  }

  return (
    <div
      className={cn(
        'flex items-center gap-2',
        (isUpdating || isPending) && 'opacity-50 cursor-not-allowed'
      )}
    >
      {isUpdating || isPending ? (
        <Loader2 className="h-4 w-4 animate-spin text-muted-foreground" />
      ) : null}
      <Switch
        checked={localValue}
        onCheckedChange={handleChange}
        disabled={isUpdating || isPending}
        className={cn((isUpdating || isPending) && 'opacity-50')}
      />
      {label && (
        <span className={cn('text-sm', (isUpdating || isPending) && 'text-muted-foreground')}>
          {label}
        </span>
      )}
    </div>
  )
}

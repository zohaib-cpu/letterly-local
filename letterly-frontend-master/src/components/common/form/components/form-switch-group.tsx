import { useFormContext } from 'react-hook-form'
import { FormSwitch } from './form-switch'
import { Label } from '@/components/ui/label'
import { cn } from '@/utils/cn'
interface FormSwitchGroupProps {
  config: {
    name: string
    label: string
  }[]
  label?: string
  className?: string
  wrapperClass?: string
  disabled?: boolean
  groupClass?: string
  exclusive?: boolean
}

export const FormSwitchGroup: React.FC<FormSwitchGroupProps> = ({
  config,
  label,
  className,
  wrapperClass,
  groupClass,
  disabled,
  exclusive = false
}) => {
  const { control, watch, setValue } = useFormContext()

  const handleSwitchChange = (switchName: string, checked: boolean) => {
    if (exclusive && checked) {
      config.forEach((option) => {
        setValue(option.name, option.name === switchName)
      })
    } else {
      setValue(switchName, checked)
    }
  }

  return (
    <div className={cn('space-y-2', wrapperClass)}>
      {label && <Label>{label}</Label>}
      <div className={cn('space-y-2', groupClass)}>
        {config.map((switchOption) => (
          <FormSwitch
            key={switchOption.name}
            name={switchOption.name}
            control={control}
            checked={watch(switchOption.name)}
            label={switchOption.label}
            className={className}
            disabled={disabled}
            onChange={(checked) => handleSwitchChange(switchOption.name, checked)}
          />
        ))}
      </div>
    </div>
  )
}

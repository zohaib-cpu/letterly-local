import { ViewError } from '@/components/common/view-error/view-error'
import { useOrganization } from '../../../../../../hooks/useOrganization'
import { useParentChildDetails } from '../../../../../../hooks/useParentChildDetails'
import { useUserGuardians } from '../../../../../../services/query/useUserGuardians'
import { ViewLoadingFieldset } from '../../../../../common/view-loading/view-loading-fieldset'
import { FieldsetGuardian } from './partials/fieldset-guardian'

export const GuardiansTab = () => {
  const { organization } = useOrganization()
  const { parentHeaders, isParentChildScope } = useParentChildDetails()
  const { isPending, isError, error, data } = useUserGuardians([
    organization,
    {
      headers: parentHeaders
    }
  ])

  if (isPending) {
    return <ViewLoadingFieldset />
  }

  if (isError) {
    return <ViewError error={error} />
  }

  if (data.isEmpty) {
    return <div>No guardians available</div>
  }

  return data.rawData.map((guardian, index) => {
    return (
      <FieldsetGuardian
        isParentChildScope={isParentChildScope}
        key={guardian.id}
        {...guardian}
        guardianNumber={index}
      />
    )
  })
}

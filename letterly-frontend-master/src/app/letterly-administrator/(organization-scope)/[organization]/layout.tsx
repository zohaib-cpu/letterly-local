import {
  generateOrganizationMetadata,
  OrganizationLayout
} from '@/components/common/organization-layout/organization-layout'
import SharedScopeLayout, {
  SharedLayoutProps
} from '@/components/pages/shared/shared-scope-layout/shared-scope-layout'

export const generateMetadata = generateOrganizationMetadata

export default function LetterlyAdministratorOrganizationLayout(props: SharedLayoutProps) {
  return (
    <OrganizationLayout {...props}>
      <SharedScopeLayout menuType="LETTERLY_ADMINISTRATOR" params={props.params}>
        {props.children}
      </SharedScopeLayout>
    </OrganizationLayout>
  )
}

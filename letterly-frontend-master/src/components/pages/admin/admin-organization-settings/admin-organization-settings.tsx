import Tabs, { TabProps } from '@/components/common/tabs/tabs'
import { URL_PARAMS } from '@/data/url-params'
import { getLetterlyAdministratorOrganizations } from '@/lib/api/paths/letterly-administrator-organizations'
import { ColorsOrganizationForm } from './partials/colors-organization/colors-organization-form'
import { ViewError } from '@/components/common/view-error/view-error'
import { AssetsOrganizationForm } from './partials/assets-organization/assets-organization-form'
import { ApiSettingsOrganizationForm } from './partials/api-settings-organization/api-settings-organization-form'
import { CustomCSSOrganizationForm } from './partials/custom-css-organization/custom-css-organization-form'
import { RobotsTxtOrganizationForm } from './partials/robots-txt/robots-txt-organization-form'
import { isLetterlyHost } from './utils/is-letterly-host'
import { isLetterlyOrganization } from './utils/is-letterly-organization'

export const AdminOrganizationSettings = async ({ organization }: { organization: string }) => {
  const { data, error } = await getLetterlyAdministratorOrganizations(organization)

  if (error) {
    return <ViewError error={error} />
  }

  if (!data) {
    return null
  }

  const isValidHost = isLetterlyHost(data.frontendUrl)
  const isValidOrganization = isLetterlyOrganization(organization)

  const tabsData: TabProps[] = [
    {
      label: 'Colors',
      id: 'colors',
      content: <ColorsOrganizationForm organizationId={data.id} colors={data.colors} />
    },
    {
      label: 'Assets',
      id: 'assets',
      content: <AssetsOrganizationForm {...data} />
    },
    {
      label: 'API Settings',
      id: 'api-settings',
      content: <ApiSettingsOrganizationForm {...data} />
    },
    {
      label: 'Custom CSS',
      id: 'custom-css',
      content: <CustomCSSOrganizationForm {...data} />
    },
    {
      label: 'Robots.txt',
      id: 'robots-txt',
      content: <RobotsTxtOrganizationForm {...data} />,
      isDisabled: isValidHost && !isValidOrganization
    }
  ]

  return (
    <>
      <h1 className="text-2xl font-bold mb-6">Organization Settings</h1>
      <Tabs
        tabs={tabsData}
        paramName={URL_PARAMS.ACTIVE_TAB}
        paramsToKeep={[URL_PARAMS.ACTIVE_TAB]}
        className="space-y-6"
        variant="arrows"
      />
    </>
  )
}

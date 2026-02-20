import Tabs from '@/components/common/tabs/tabs'
import {
  PersonalInformationTab,
  NoteTab,
  SnapshotTab,
  AssignmentsTab,
  InsightsTab
} from './partials'
import { URL_PARAMS } from '@/data/url-params'
import { GuardiansTab } from '@/components/pages/shared/shared-profile/partials/guardians-tab/guardians-tab'

export const TabsSection = () => {
  const tabsData = [
    {
      label: 'Personal information',
      id: 'personal-information',
      content: <PersonalInformationTab />
    },
    {
      label: 'Enrollments',
      id: 'snapshot',
      content: <SnapshotTab />
    },
    {
      label: 'Insights',
      id: 'insights',
      content: <InsightsTab />
    },
    {
      label: 'Assignments',
      id: 'assignments',
      content: <AssignmentsTab />
    },
    {
      label: 'Guardian(s)',
      id: 'guardians',
      content: <GuardiansTab />
    },
    {
      label: 'Notes',
      id: 'notes',
      content: <NoteTab />
    }
  ]

  return <Tabs tabs={tabsData} variant="arrows" paramName={URL_PARAMS.ACTIVE_TAB} />
}

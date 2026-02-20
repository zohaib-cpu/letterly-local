import { AdminOrganizationSettings } from '@/components/pages/admin/admin-organization-settings/admin-organization-settings'

interface AdminSettingsPageProps {
  params: {
    organization: string
  }
}

export default async function AdminSettingsPage({ params }: AdminSettingsPageProps) {
  return <AdminOrganizationSettings organization={params.organization} />
}

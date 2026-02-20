import { AdminOrganizationControlProvider } from '@/context/admin-organization-provider'

export default async function LetterlyAdministratorRootLayout({
  children
}: {
  children: React.ReactNode
}) {
  return <AdminOrganizationControlProvider>{children}</AdminOrganizationControlProvider>
}

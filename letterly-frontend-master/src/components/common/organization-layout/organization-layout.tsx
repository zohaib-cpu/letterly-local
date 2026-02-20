import { Metadata } from 'next'
import { ThemeBranding } from '@/components/common/theme-branding/theme-branding'
import { getOrganizationConfiguration } from '@/lib/api'
import { createDocumentUrl } from '@/utils/create-document-url'
import { notFound } from 'next/navigation'
import { ViewError } from '../view-error/view-error'

export async function generateOrganizationMetadata({
  params
}: {
  params: { organization: string }
}): Promise<Metadata> {
  const { data: config } = await getOrganizationConfiguration(params.organization)

  const faviconUrl =
    config?.favicon && 'id' in config.favicon
      ? createDocumentUrl(params.organization, config.favicon.id)
      : '/favicon.ico'

  return {
    icons: {
      icon: faviconUrl
    }
  }
}

export async function OrganizationLayout({
  children,
  params
}: {
  children: React.ReactNode
  params: { organization: string; [key: string]: string }
}) {
  const { data: config, error } = await getOrganizationConfiguration(params.organization)

  if (error && error.isNotFound) {
    return notFound()
  }

  if (error) {
    return (
      <>
        <ViewError error={error} />
        {children}
      </>
    )
  }

  if (!config) {
    return <>{children}</>
  }

  return (
    <>
      <ThemeBranding config={config} />
      {children}
    </>
  )
}

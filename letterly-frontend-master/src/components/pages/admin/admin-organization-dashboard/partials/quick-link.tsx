import React from 'react'
import Link from 'next/link'
import { Card, CardContent } from '@/components/ui/card'
import { ArrowRight } from 'lucide-react'

interface QuickLinkType {
  title: string
  href: string
}

export const QuickLink = ({ title, href }: QuickLinkType) => {
  const isExternalLink = href.startsWith('http') || href.startsWith('https')

  return (
    <Link
      href={href}
      className="flex no-underline w-fit"
      {...(isExternalLink ? { target: '_blank', rel: 'noopener noreferrer' } : {})}
    >
      <Card className="hover:bg-gray-50 transition-colors duration-200 cursor-pointer md:min-w-52">
        <CardContent className="p-4 flex justify-between items-center">
          <span className="font-medium text-gray-800">{title}</span>
          <ArrowRight className="h-5 w-5 text-gray-500" />
        </CardContent>
      </Card>
    </Link>
  )
}

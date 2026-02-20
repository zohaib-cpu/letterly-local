import Image from 'next/image'
import notFoundImage from '../../../assets/not-found.webp'
import { Button } from '@/components/ui/button'
import Link from 'next/link'
import { cn } from '@/utils/cn'

interface NotFoundProps {
  message?: string
  showGoToDashboard?: boolean
  className?: string
}

export const NotFound = ({ message, showGoToDashboard = false, className }: NotFoundProps) => {
  return (
    <div className={cn('flex flex-col items-center justify-center min-h-screen', className)}>
      <div className="max-w-md w-full bg-white rounded-lg overflow-hidden">
        <div className="p-6">
          <Image
            alt="Person with computer"
            src={notFoundImage}
            width={400}
            height={300}
            layout="responsive"
          />
          <p className="mt-8 text-xl text-center">{message ?? 'Oops! no search results found.'}</p>
          {showGoToDashboard && (
            <div className="mt-6 text-center">
              <Button asChild>
                <Link href="/">Go back to dashboard</Link>
              </Button>
            </div>
          )}
        </div>
      </div>
    </div>
  )
}

import { redirect } from 'next/navigation'
import { getSession } from '../lib/auth'

// Trigger staging build - minor comment update

export default async function RootPage() {
  const session = await getSession()

  // Use path-only redirects so the URL is never doubled (e.g. /http:/localhost:3000/login)
  if (session) {
    redirect('/')
  } else {
    redirect('/login')
  }
}

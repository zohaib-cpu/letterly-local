import { redirect } from 'next/navigation'

// Use 'test' for local dev (seeded by backend migrations). Override with NEXT_PUBLIC_DEFAULT_ORG=letterly when that org exists.
const DEFAULT_ORG =
  process.env.NEXT_PUBLIC_DEFAULT_ORG || 'test'

/**
 * Root /login has no content; actual login lives at /[organization]/login.
 * Redirect to default org login so middleware redirect to /login works.
 */
export default function RootLoginPage() {
  redirect(`/${DEFAULT_ORG}/login`)
}

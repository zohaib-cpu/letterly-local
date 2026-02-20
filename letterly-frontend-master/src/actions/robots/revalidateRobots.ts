'use server'

import { revalidateTag } from 'next/cache'

// TODO: - we can think about revalidate specific host in future
export async function revalidateRobots() {
  revalidateTag(`robots`)
}

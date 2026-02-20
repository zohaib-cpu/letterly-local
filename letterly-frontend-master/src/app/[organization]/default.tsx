/**
 * Default component for parallel route slot when Next.js cannot recover active state from URL.
 * Prevents "No default component was found for a parallel route" warning.
 */
export default function DefaultSlot() {
  return null
}

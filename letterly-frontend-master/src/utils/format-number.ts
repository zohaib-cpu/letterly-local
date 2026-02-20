export const formatNumber = (num: number): string => {
  // Handle negative numbers
  const isNegative = num < 0
  const absNum = Math.abs(num)

  // Define thresholds
  const BILLION = 1_000_000_000
  const MILLION = 1_000_000
  const THOUSAND = 1_000
  const DISPLAY_THRESHOLD = 10_000

  let result: string

  if (absNum >= BILLION) {
    result = (absNum / BILLION).toFixed(1) + 'B'
  } else if (absNum >= MILLION) {
    result = (absNum / MILLION).toFixed(1) + 'M'
  } else if (absNum >= DISPLAY_THRESHOLD) {
    result = (absNum / THOUSAND).toFixed(1) + 'K'
  } else {
    result = absNum.toLocaleString('en-US', {
      maximumFractionDigits: 0,
      useGrouping: true
    })
  }

  // Remove .0 if present
  result = result.replace('.0K', 'K').replace('.0M', 'M').replace('.0B', 'B')

  return isNegative ? '-' + result : result
}

export const getSkillsAxisLabels = (maxValue: number, minValue: number): number[] => {
  if (maxValue <= 10) {
    return Array.from({ length: maxValue - minValue + 1 }, (_, i) => minValue + i)
  } else if (maxValue <= 40) {
    const labels = []
    for (let i = minValue; i <= maxValue; i += 5) {
      labels.push(i)
    }
    if (maxValue % 5 !== 0) {
      labels.push(maxValue)
    }
    return labels
  } else {
    const labels = []
    for (let i = minValue; i <= maxValue; i += 10) {
      labels.push(i)
    }
    if (maxValue % 10 !== 0) {
      labels.push(maxValue)
    }
    return labels
  }
}

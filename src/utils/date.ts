const MS_PER_DAY = 1000 * 60 * 60 * 24

export function getDaysSince(initDate: number): number {
  return Math.floor(
    (Date.now() - initDate) / MS_PER_DAY
  )
}

export function getStreak(prevStreak: number, currentStreak: number) {
  return prevStreak >= currentStreak ? prevStreak : currentStreak
}
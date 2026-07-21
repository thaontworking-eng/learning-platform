export const formatDate = (date: Date | string): string => {
  const d = new Date(date)
  return d.toLocaleDateString('en-US', {
    year: 'numeric',
    month: 'long',
    day: 'numeric',
  })
}

export const formatTime = (seconds: number): string => {
  const hours = Math.floor(seconds / 3600)
  const minutes = Math.floor((seconds % 3600) / 60)
  const secs = seconds % 60

  if (hours > 0) {
    return `${hours}h ${minutes}m`
  }
  if (minutes > 0) {
    return `${minutes}m ${secs}s`
  }
  return `${secs}s`
}

export const formatScore = (score: number, maxScore: number): string => {
  const percentage = (score / maxScore) * 100
  return `${score}/${maxScore} (${Math.round(percentage)}%)`
}

export const formatPrice = (cents: number, currency: string = 'USD'): string => {
  const amount = cents / 100
  return new Intl.NumberFormat('en-US', {
    style: 'currency',
    currency: currency.toUpperCase(),
  }).format(amount)
}

export const formatBandScore = (rawScore: number, maxScore: number): number => {
  const percentage = (rawScore / maxScore) * 100
  if (percentage >= 90) return 9
  if (percentage >= 85) return 8.5
  if (percentage >= 80) return 8
  if (percentage >= 75) return 7.5
  if (percentage >= 70) return 7
  if (percentage >= 65) return 6.5
  if (percentage >= 60) return 6
  if (percentage >= 55) return 5.5
  if (percentage >= 50) return 5
  if (percentage >= 45) return 4.5
  if (percentage >= 40) return 4
  return 0
}

export const truncateText = (text: string, length: number): string => {
  if (text.length <= length) return text
  return text.substring(0, length) + '...'
}

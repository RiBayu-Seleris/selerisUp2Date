export type TimeAgoDate = string | number | Date
export type TimeAgoTranslate = (key: string, count?: number) => string

export function timeAgo2(dateString: TimeAgoDate): string {
  const date = new Date(dateString)

  const now = new Date()
  const diffInSeconds = Math.floor((+now - +date) / 1000)

  const safeDiff = diffInSeconds < 0 ? 0 : diffInSeconds
  const days = Math.floor(safeDiff / (3600 * 24))
  const hours = Math.floor((safeDiff % (3600 * 24)) / 3600)
  const minutes = Math.floor((safeDiff % 3600) / 60)

  if (days > 0) {
    return `${days} Days Ago`
  } else if (hours > 0) {
    return `${hours} Hours Ago`
  } else if (minutes > 0) {
    return `${minutes} Minutes Ago`
  } else {
    return 'Just Now'
  }
}

export function timeAgo(dateString: TimeAgoDate | null | undefined, t: TimeAgoTranslate): string {
  if (!dateString) return '-'

  const date = new Date(dateString)

  if (isNaN(date.getTime())) {
    console.warn('Invalid date:', dateString)
    return '-'
  }

  const now = new Date()
  const diffMs = +now - +date

  const seconds = Math.floor(diffMs / 1000)
  const minutes = Math.floor(seconds / 60)
  const hours = Math.floor(minutes / 60)
  const days = Math.floor(hours / 24)
  const months = Math.floor(days / 30)
  const years = Math.floor(days / 365)

  if (years > 0) return t('misc.timeAgo.years', years)
  if (months > 0) return t('misc.timeAgo.months', months)
  if (days > 0) return t('misc.timeAgo.days', days)
  if (hours > 0) return t('misc.timeAgo.hours', hours)
  if (minutes > 0) return t('misc.timeAgo.minutes', minutes)
  return t('misc.timeAgo.justNow')
}

export function formatNumber(num: number | null | undefined): string {
  if (num == null) return '-'
  if (num >= 1_000_000) {
    return (num / 1_000_000).toFixed(1).replace(/\.0$/, '') + 'M'
  } else if (num >= 1_000) {
    return (num / 1_000).toFixed(1).replace(/\.0$/, '') + 'k'
  } else {
    return num.toString()
  }
}

export function formatNumberSeparator(num: number | bigint | string | null | undefined): string {
  if (num == null) return '-'
  return new Intl.NumberFormat('id-ID').format(num as number | bigint | Intl.StringNumericLiteral)
}

export function formatRupiahSmart(num: number | null | undefined): string {
  if (num == null || isNaN(num)) return '-'

  const units = ['', 'rb', 'jt', 'M', 'T', 'P', 'E']
  let unitIndex = 0
  let value = num

  while (value >= 1000 && unitIndex < units.length - 1) {
    value /= 1000
    unitIndex++
  }

  const formatted = value.toFixed(2).replace(/\.?0+$/, '')

  return formatted + units[unitIndex]
}

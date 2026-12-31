const BILLION = 1_000_000_000
const MILLION = 1_000_000
const THOUSAND = 1000

function fromISODate(dateString: string | null | undefined, locale = 'en-US'): string {
  if (!dateString) return '-'
  const date = new Date(dateString)
  const day = date.toLocaleDateString(locale, { day: '2-digit' })
  const month = date.toLocaleDateString(locale, { month: 'short' })
  const year = date.getFullYear()
  return `${day} ${month}, ${year}`
}

function shortNumber(num: number | string | null | undefined): string {
  if (num === null || num === undefined) return '-'
  const value = Number(num)
  if (isNaN(value)) return '-'
  if (value >= BILLION) return (value / BILLION).toFixed(value % BILLION === 0 ? 0 : 1) + 'B'
  if (value >= MILLION) return (value / MILLION).toFixed(value % MILLION === 0 ? 0 : 1) + 'M'
  if (value >= THOUSAND) return (value / THOUSAND).toFixed(value % THOUSAND === 0 ? 0 : 1) + 'k'
  return String(num)
}

function fromISODateSlash(dateString: string | null | undefined, _locale = 'en-US'): string {
  if (!dateString) return '-'
  const date = new Date(dateString)
  const day = String(date.getDate()).padStart(2, '0')
  const month = String(date.getMonth() + 1).padStart(2, '0')
  const year = date.getFullYear()
  return `${day}/${month}/${year}`
}

function separatorNumber(num: string | number | null | undefined): string {
  if (!num) return ''
  const digitsOnly = num.toString().replace(/\D/g, '')
  return digitsOnly.replace(/\B(?=(\d{3})+(?!\d))/g, '.')
}

function cleanNumber(value: string | number | null | undefined): string | null {
  return value?.toString().replace(/\D/g, '') || null
}

function formatToDDMMYYYY(dateString: string | null | undefined): string | null {
  if (!dateString) return null
  const [year, month, day] = dateString.split('-')
  return `${day}-${month}-${year}`
}

function formatTextToArray(value: string | null | undefined): string[] {
  if (!value) return []
  return value
    .split(',')
    .map((part) => part.trim())
    .filter(Boolean)
}

const utilsStore = {
  fromISODate,
  shortNumber,
  fromISODateSlash,
  separatorNumber,
  cleanNumber,
  formatToDDMMYYYY,
  formatTextToArray,
}

export function useUtilsStore() {
  return utilsStore
}

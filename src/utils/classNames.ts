export type ClassValue = string | number | null | undefined | false | ClassValue[] | Record<string, unknown>

function appendClass(classes: string[], value: ClassValue): void {
  if (!value) return
  if (typeof value === 'string' || typeof value === 'number') {
    classes.push(String(value))
    return
  }
  if (Array.isArray(value)) {
    for (const item of value) appendClass(classes, item)
    return
  }
  for (const [className, isActive] of Object.entries(value)) {
    if (isActive) classes.push(className)
  }
}

export function classNames(...values: ClassValue[]): string {
  const classes: string[] = []
  for (const value of values) appendClass(classes, value)
  return classes.join(' ').trim()
}

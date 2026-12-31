import { useMemo } from 'react'
import { useI18n } from '@/i18n'

export type LocalizedItem<Item, Field extends string> = Item & Record<Field, string>

export function useLocalizedList<Item extends object, Field extends string>(
  namespace: string,
  list: readonly Item[],
  fields: readonly Field[],
): LocalizedItem<Item, Field>[] {
  const { t } = useI18n()
  return useMemo(
    () =>
      list.map((item, index) => {
        const texts = Object.fromEntries(fields.map((field) => [field, t(`${namespace}.${index}.${field}`)])) as Record<
          Field,
          string
        >
        return { ...item, ...texts }
      }),
    [t, namespace, list, fields],
  )
}

export function emptyItems(count: number): Record<string, never>[] {
  return Array.from({ length: count }, () => ({}))
}

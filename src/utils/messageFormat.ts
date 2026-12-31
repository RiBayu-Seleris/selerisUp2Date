export type MessageValue = string | MessageValue[] | { [key: string]: MessageValue | undefined }

export type NamedValues = Record<string, unknown>

export type TranslateArgument = NamedValues | unknown[] | number | undefined

interface FormatOptions {
  named: NamedValues
  list: unknown[]
  plural?: number
}

const PLACEHOLDER_PATTERN = /\{\s*(?:'([^']*)'|([A-Za-z_$][\w$]*)|(\d+))\s*\}/g

export function resolveMessagePath(messages: MessageValue, key: string): MessageValue | undefined {
  let node: MessageValue | undefined = messages
  for (const segment of key.split('.')) {
    if (node === undefined || typeof node === 'string') return undefined
    node = Array.isArray(node) ? node[Number(segment)] : node[segment]
  }
  return node
}

function toDisplayString(value: unknown): string {
  if (value === null || value === undefined) return ''
  if (typeof value === 'object') return JSON.stringify(value, null, 2)
  return String(value)
}

function selectPluralIndex(choice: number, choicesLength: number): number {
  const amount = Math.abs(choice)
  if (choicesLength === 2) {
    if (!amount) return 1
    return amount > 1 ? 1 : 0
  }
  return amount ? Math.min(amount, 2) : 0
}

function pluralChoiceOf(options: FormatOptions): number {
  const { count, n } = options.named
  if (typeof count === 'number') return count
  if (typeof n === 'number') return n
  return options.plural ?? -1
}

function interpolate(message: string, named: NamedValues, list: unknown[]): string {
  return message.replace(
    PLACEHOLDER_PATTERN,
    (_match, literal: string | undefined, name: string | undefined, index: string | undefined) => {
      if (literal !== undefined) return literal
      if (name !== undefined) return toDisplayString(named[name])
      return toDisplayString(list[Number(index)])
    },
  )
}

function readArguments(first: TranslateArgument, second: TranslateArgument): FormatOptions {
  const options: FormatOptions = { named: {}, list: [] }
  for (const argument of [first, second]) {
    if (typeof argument === 'number') options.plural = argument
    else if (Array.isArray(argument)) options.list = argument
    else if (argument && typeof argument === 'object') options.named = argument
  }
  if (options.plural !== undefined) {
    options.named = { count: options.plural, n: options.plural, ...options.named }
  }
  return options
}

export function formatMessage(message: string, first?: TranslateArgument, second?: TranslateArgument): string {
  const options = readArguments(first, second)
  const choices = message.split('|')
  if (choices.length === 1) return interpolate(message, options.named, options.list)
  const chosen = choices[selectPluralIndex(pluralChoiceOf(options), choices.length)] ?? ''
  return interpolate(chosen.trim(), options.named, options.list)
}

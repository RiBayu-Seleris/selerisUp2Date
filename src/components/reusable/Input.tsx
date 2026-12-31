import { useState } from 'react'
import type { ComponentPropsWithRef } from 'react'
import { classNames } from '@/utils/classNames'

export interface InputProps extends ComponentPropsWithRef<'div'> {
  modelValue?: string
  onUpdateModelValue?: (value: string) => void
  name?: string
  label?: string
  type?: string
  placeholder?: string
  required?: boolean
}

export default function Input(props: InputProps) {
  const {
    modelValue = '',
    onUpdateModelValue,
    name,
    label,
    type,
    placeholder,
    required = false,
    className,
    ...attributes
  } = props
  const [model, setModel] = useState({ previous: modelValue, local: modelValue })
  const [compositionValue, setCompositionValue] = useState<string | null>(null)
  const isControlled = 'modelValue' in props && Boolean(onUpdateModelValue)

  if (model.previous !== modelValue) setModel({ previous: modelValue, local: modelValue })

  const value = isControlled ? modelValue : model.local

  function updateValue(nextValue: string) {
    if (nextValue === value) return
    if (!isControlled) setModel({ previous: modelValue, local: nextValue })
    onUpdateModelValue?.(nextValue)
  }

  function finishComposition(nextValue: string) {
    if (compositionValue === null) return
    setCompositionValue(null)
    updateValue(nextValue)
  }

  return (
    <div className={classNames('w-full h-auto flex flex-col space-y-1', className)} {...attributes}>
      <div className="w-full h-auto">
        <label htmlFor={name}>
          {`${label ?? ''} `}
          {required ? <span className="text-red-500">*</span> : null}
        </label>
      </div>
      <div className="w-full h-auto">
        <input
          id={name}
          value={compositionValue ?? value}
          onChange={(event) => {
            const nextValue = event.currentTarget.value
            if (compositionValue === null) updateValue(nextValue)
            else setCompositionValue(nextValue)
          }}
          onCompositionStart={(event) => setCompositionValue(event.currentTarget.value)}
          onCompositionEnd={(event) => finishComposition(event.currentTarget.value)}
          onBlur={(event) => finishComposition(event.currentTarget.value)}
          name={name}
          type={type}
          required={required}
          aria-label={name}
          className={classNames(
            'w-full p-2 rounded-[8px] border-gray-300 placeholder-[6F6F6F] dark:bg-[#323232]',
            'border dark:border-[#FAFAFA]/25 focus:outline-none focus:ring-1 focus:ring-[#2AB857]',
          )}
          placeholder={placeholder}
        />
      </div>
    </div>
  )
}

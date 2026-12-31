import type { InputHTMLAttributes } from 'react'
import type { WorkshopRegistrationField } from '@/composables/useWorkshopRegistration'

export function fieldAttributes(
  field: WorkshopRegistrationField,
  error: string | undefined,
): Pick<InputHTMLAttributes<HTMLInputElement>, 'id' | 'aria-invalid' | 'aria-describedby'> {
  return {
    id: `hp-${field}`,
    'aria-invalid': error ? 'true' : 'false',
    'aria-describedby': error ? `hp-${field}-error` : undefined,
  }
}

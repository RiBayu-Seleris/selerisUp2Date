import { createContext, useContext } from 'react'

export const WorkshopRegistrationContext = createContext<() => void>(() => {})

export function useOpenRegistration(): () => void {
  return useContext(WorkshopRegistrationContext)
}

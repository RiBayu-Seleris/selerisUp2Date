import { createStore, useStoreValue } from '@/stores/createStore'

export const sidebarStore = createStore({ isOpen: false })

function setIsOpen(isOpen: boolean): void {
  if (sidebarStore.getState().isOpen === isOpen) return
  sidebarStore.setState({ isOpen })
  document.body.style.overflow = isOpen ? 'hidden' : ''
}

export function toggleSidebar(): void {
  setIsOpen(!sidebarStore.getState().isOpen)
}

export function openSidebar(): void {
  setIsOpen(true)
}

export function closeSidebar(): void {
  setIsOpen(false)
}

export function useSidebarStore() {
  const isOpen = useStoreValue(sidebarStore, (state) => state.isOpen)
  return { isOpen, toggle: toggleSidebar, open: openSidebar, close: closeSidebar }
}

import { createContext, useContext, useState } from 'react'

const CallbackContext = createContext(null)

export function CallbackProvider({ children }) {
  const [isOpen, setIsOpen] = useState(false)

  const openCallbackModal = () => setIsOpen(true)
  const closeCallbackModal = () => setIsOpen(false)

  return (
    <CallbackContext.Provider value={{ isOpen, openCallbackModal, closeCallbackModal }}>
      {children}
    </CallbackContext.Provider>
  )
}

export function useCallbackModal() {
  const ctx = useContext(CallbackContext)
  if (!ctx) throw new Error('useCallbackModal must be used within CallbackProvider')
  return ctx
}

import { useEffect, useState } from 'react'

const FAQ_INTERVAL_MS = 4000
const FAQ_SWAP_DELAY_MS = 500

export function useRotatingFaq(count: number) {
  const [currentIndex, setCurrentIndex] = useState(0)
  const [show, setShow] = useState(true)

  useEffect(() => {
    const interval = window.setInterval(() => {
      setShow(false)
      window.setTimeout(() => {
        setCurrentIndex((current) => (current + 1) % count)
        setShow(true)
      }, FAQ_SWAP_DELAY_MS)
    }, FAQ_INTERVAL_MS)
    return () => window.clearInterval(interval)
  }, [count])

  return { currentIndex, show }
}

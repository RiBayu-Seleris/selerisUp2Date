import { useEffect, useState } from 'react'
import type { RefObject } from 'react'

const PLAY_VISIBILITY_THRESHOLD = 0.6

export function useVideoOnView(
  videoRef: RefObject<HTMLVideoElement | null>,
  targetRef: RefObject<Element | null>,
  options: IntersectionObserverInit = {},
) {
  const [observerOptions] = useState(() => ({ threshold: PLAY_VISIBILITY_THRESHOLD, ...options }))

  useEffect(() => {
    let isPlaying = false
    const observer = new IntersectionObserver(([entry]) => {
      const video = videoRef.current
      if (!video) return

      if (entry.isIntersecting) {
        if (!isPlaying) {
          video.currentTime = 0
          const playback = video.play()
          if (playback) playback.catch(() => {})
          isPlaying = true
        }
      } else {
        video.pause()
        isPlaying = false
      }
    }, observerOptions)

    if (targetRef.current) observer.observe(targetRef.current)
    return () => observer.disconnect()
  }, [videoRef, targetRef, observerOptions])
}

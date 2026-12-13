'use client'

import { useEffect, useRef } from 'react'
import { timelineMessages } from '@/i18n/timeline'
import type { Locale } from '@/lib/locale'

export function TimelineVideo({ locale }: { locale: Locale }) {
  const copy = timelineMessages[locale]
  const player = useRef<HTMLVideoElement>(null)

  useEffect(() => {
    const video = player.current
    if (!video) return

    const motion = window.matchMedia('(prefers-reduced-motion: reduce)')
    let inView = false
    let active = false
    let resume = !motion.matches

    function updatePlayback() {
      const visible = inView && !document.hidden
      if (!video || visible === active) return
      active = visible

      if (!active) {
        // Preserve a manual pause when the visitor scrolls away and back.
        resume = !video.paused && !motion.matches
        video.pause()
      } else if (resume) {
        // Native controls remain available if the browser blocks autoplay.
        void video.play().catch(() => {})
      }
    }

    function onMotionChange() {
      resume = !motion.matches
      if (motion.matches) video?.pause()
    }

    const observer = new IntersectionObserver(([entry]) => {
      inView = entry.isIntersecting
      updatePlayback()
    })
    observer.observe(video)
    document.addEventListener('visibilitychange', updatePlayback)
    motion.addEventListener('change', onMotionChange)

    return () => {
      observer.disconnect()
      document.removeEventListener('visibilitychange', updatePlayback)
      motion.removeEventListener('change', onMotionChange)
    }
  }, [])

  return (
    <video
      ref={player}
      className="mx-auto aspect-video w-full lg:max-w-2xl rounded-2xl bg-black ring-1 ring-border focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-primary fullscreen:max-w-none fullscreen:rounded-none"
      aria-label={`${copy.videoTitle}, ${copy.videoInfo}`}
      src="/videos/web3-in-motion.mp4"
      poster="/videos/web3-in-motion.jpg"
      preload="none"
      controls
      playsInline
      muted
      loop
    />
  )
}

'use client'

import { useEffect, useState } from 'react'

export function HeaderScroll() {
  useEffect(() => {
    const root = document.documentElement
    let last = scrollY
    let frame = 0
    const update = () => {
      frame = 0
      const y = scrollY
      if (Math.abs(y - last) < 6) return
      root.dataset.scroll = y > last && y > 160 ? 'down' : 'up'
      last = y
    }
    const onScroll = () => {
      if (!frame) frame = requestAnimationFrame(update)
    }
    addEventListener('scroll', onScroll, { passive: true })
    return () => {
      removeEventListener('scroll', onScroll)
      cancelAnimationFrame(frame)
      delete root.dataset.scroll
    }
  }, [])

  return null
}

export function HeroVideo({ id, title, mobile }: { id: string; title: string; mobile: boolean }) {
  const [on, setOn] = useState(false)

  useEffect(() => {
    if (matchMedia('(prefers-reduced-motion: reduce)').matches) return
    if (!mobile && matchMedia('(max-width: 699px)').matches) return
    if ((navigator as Navigator & { connection?: { saveData?: boolean } }).connection?.saveData) return
    const start = () => setOn(true)
    if (document.readyState === 'complete') {
      const timer = setTimeout(start, 400)
      return () => clearTimeout(timer)
    }
    addEventListener('load', start, { once: true })
    return () => removeEventListener('load', start)
  }, [mobile])

  if (!on) return null
  const query = new URLSearchParams({ autoplay: '1', mute: '1', loop: '1', playlist: id, controls: '0', playsinline: '1', rel: '0', disablekb: '1', iv_load_policy: '3' })

  return <iframe className="hero-video" src={`https://www.youtube-nocookie.com/embed/${id}?${query}`} title={title} tabIndex={-1} allow="autoplay; encrypted-media; picture-in-picture" />
}

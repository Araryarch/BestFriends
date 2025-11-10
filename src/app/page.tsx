'use client'

import { useState, useRef, useEffect } from 'react'
import { motion } from 'framer-motion'
import { lyrics } from '@/constants/lyrics'
import { MusicIcon } from 'lucide-react'

export default function Page() {
  const audioRef = useRef<HTMLAudioElement | null>(null)
  const [currentTime, setCurrentTime] = useState(0)
  const [isPlaying, setIsPlaying] = useState(false)

  useEffect(() => {
    const audio = audioRef.current
    if (!audio) return

    const update = () => setCurrentTime(audio.currentTime)
    audio.addEventListener('timeupdate', update)
    return () => audio.removeEventListener('timeupdate', update)
  }, [])

  const togglePlay = () => {
    const audio = audioRef.current
    if (!audio) return
    if (isPlaying) {
      audio.pause()
      setIsPlaying(false)
    } else {
      audio.play()
      setIsPlaying(true)
    }
  }

  const activeIndex = lyrics.findLastIndex((l) => currentTime >= l.progress)

  const before = lyrics[activeIndex - 1]?.text ?? ''
  const active = lyrics[activeIndex]?.text ?? ''
  const after = lyrics[activeIndex + 1]?.text ?? ''

  return (
    <div className="relative w-full min-h-screen bg-black text-white flex flex-col items-center justify-center">
      <audio ref={audioRef} src="/audio/assets-music.m4a" />

      <div className="fixed bottom-6 left-6 bg-white/10 backdrop-blur-md p-4 rounded-xl w-fit border border-white/20 flex flex-col gap-3 shadow-md">
        <button
          onClick={togglePlay}
          className="px-4 py-2 bg-white/20 rounded-md hover:bg-white/30 transition"
        >
          {isPlaying ? 'Pause' : 'Play'}
        </button>

        <div className="flex flex-col text-xs gap-1 overflow-hidden">
          <p className="text-white/40 truncate">{before}</p>

          <motion.p
            key={activeIndex}
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.3 }}
            className="text-white font-semibold text-sm flex gap-2 truncate"
          >
            {active}{' '}
            <span className="text-white">
              <MusicIcon />
            </span>
          </motion.p>

          <p className="text-white/40 truncate">{after}</p>
        </div>
      </div>
    </div>
  )
}

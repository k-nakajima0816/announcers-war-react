import { motion } from 'framer-motion'
import { useEffect, useState } from 'react'

export default function Preloader({ onComplete }) {
  const [count, setCount] = useState(0)

  useEffect(() => {
    const interval = setInterval(() => {
      setCount((prev) => {
        if (prev >= 100) {
          clearInterval(interval)
          return 100
        }
        // Accelerating count
        const step = prev < 60 ? 2 : prev < 90 ? 3 : 5
        return Math.min(prev + step, 100)
      })
    }, 40)
    return () => clearInterval(interval)
  }, [])

  useEffect(() => {
    if (count === 100) {
      const timer = setTimeout(onComplete, 800)
      return () => clearTimeout(timer)
    }
  }, [count, onComplete])

  const lines = [
    '臨時ニュースを',
    '申し上げます——',
  ]

  return (
    <motion.div
      className="fixed inset-0 z-[200] bg-bg flex flex-col items-center justify-center"
      exit={{ opacity: 0 }}
      transition={{ duration: 0.8, ease: [0.76, 0, 0.24, 1] }}
    >
      {/* Cinematic bars */}
      <motion.div
        className="absolute top-0 left-0 right-0 h-[12vh] bg-black z-10"
        exit={{ height: 0 }}
        transition={{ duration: 1.2, ease: [0.76, 0, 0.24, 1] }}
      />
      <motion.div
        className="absolute bottom-0 left-0 right-0 h-[12vh] bg-black z-10"
        exit={{ height: 0 }}
        transition={{ duration: 1.2, ease: [0.76, 0, 0.24, 1] }}
      />

      {/* Center content */}
      <div className="relative">
        {lines.map((line, i) => (
          <div key={i} className="overflow-hidden">
            <motion.p
              className="font-serif text-2xl md:text-4xl text-sepia tracking-[0.15em] text-center"
              initial={{ y: '100%' }}
              animate={{ y: 0 }}
              transition={{ duration: 0.8, delay: 0.3 + i * 0.2, ease: [0.76, 0, 0.24, 1] }}
            >
              {line}
            </motion.p>
          </div>
        ))}
      </div>

      {/* Progress bar */}
      <div className="absolute bottom-[14vh] left-1/2 -translate-x-1/2 w-48">
        <div className="h-px bg-white/5 w-full">
          <motion.div
            className="h-full bg-warm/40"
            style={{ width: `${count}%` }}
            transition={{ duration: 0.1 }}
          />
        </div>
        <p className="text-faint text-[10px] tracking-[0.5em] text-center mt-3 font-light">
          {String(count).padStart(3, '0')}
        </p>
      </div>
    </motion.div>
  )
}

import { motion, AnimatePresence } from 'framer-motion'
import { useState } from 'react'

const videos = [
  { id: 'I1Xl5uBuJtw', label: '予告編', labelEn: 'Trailer' },
  { id: 'o1uSrvTkXh0', label: '特報', labelEn: 'Teaser' },
]

function VideoPlayer({ videoId, onClose }) {
  return (
    <motion.div
      className="absolute inset-0 z-20 bg-black"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      transition={{ duration: 0.5 }}
    >
      <iframe
        className="w-full h-full"
        src={`https://www.youtube.com/embed/${videoId}?autoplay=1&rel=0&modestbranding=1`}
        title="動画"
        allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
        allowFullScreen
      />
      <button
        onClick={onClose}
        className="absolute top-4 right-4 w-10 h-10 rounded-full border border-white/20 bg-black/60 backdrop-blur-sm flex items-center justify-center hover:border-warm/50 transition-colors z-30"
        aria-label="閉じる"
        data-hover
      >
        <svg className="w-4 h-4 text-body" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.5" d="M6 18L18 6M6 6l12 12" />
        </svg>
      </button>
    </motion.div>
  )
}

export default function Trailer() {
  const [activeTab, setActiveTab] = useState(0)
  const [hovered, setHovered] = useState(false)
  const [playing, setPlaying] = useState(false)

  const current = videos[activeTab]

  const handleTabChange = (i) => {
    if (i === activeTab) return
    setPlaying(false)
    setActiveTab(i)
  }

  return (
    <section id="trailer" className="py-36 bg-bg-alt border-t border-faint">
      <div className="max-w-5xl mx-auto px-6">
        <motion.div
          className="text-center mb-10"
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 1 }}
        >
          <p className="text-warm-dim text-[10px] tracking-[0.5em] uppercase mb-2">Trailer</p>
          <p className="text-faint text-[10px] tracking-[0.3em]">映像</p>
        </motion.div>

        {/* Tabs */}
        <motion.div
          className="flex items-center justify-center gap-1 mb-8"
          initial={{ opacity: 0, y: 10 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.2 }}
        >
          {videos.map((v, i) => (
            <button
              key={v.id}
              onClick={() => handleTabChange(i)}
              className={`relative px-6 py-2.5 text-[11px] tracking-[0.2em] uppercase transition-colors duration-400 ${
                activeTab === i ? 'text-sepia' : 'text-muted hover:text-body'
              }`}
              data-hover
            >
              {v.label}
              {/* Active underline */}
              {activeTab === i && (
                <motion.div
                  className="absolute bottom-0 left-1/2 h-px bg-warm/40"
                  layoutId="tab-underline"
                  style={{ translateX: '-50%' }}
                  initial={false}
                  transition={{ type: 'spring', stiffness: 400, damping: 30 }}
                >
                  <div className="w-8 h-px bg-warm/40" />
                </motion.div>
              )}
            </button>
          ))}
        </motion.div>

        {/* Video area */}
        <motion.div
          className="relative aspect-video border border-faint overflow-hidden group"
          data-hover
          initial={{ opacity: 0, scale: 0.96 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true, margin: '-80px' }}
          transition={{ duration: 1, ease: [0.25, 0.46, 0.45, 0.94] }}
          onHoverStart={() => setHovered(true)}
          onHoverEnd={() => setHovered(false)}
        >
          {/* Thumbnail — crossfade on tab switch */}
          <AnimatePresence mode="wait">
            <motion.div
              key={current.id}
              className="absolute inset-0"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.5 }}
            >
              <img
                src={`https://img.youtube.com/vi/${current.id}/maxresdefault.jpg`}
                alt={`${current.label}サムネイル`}
                className="w-full h-full object-cover"
                onError={(e) => {
                  e.target.src = `https://img.youtube.com/vi/${current.id}/hqdefault.jpg`
                }}
              />
              <div className="absolute inset-0 bg-black/50 group-hover:bg-black/35 transition-colors duration-700" />
            </motion.div>
          </AnimatePresence>

          {/* Scan lines */}
          <motion.div
            className="absolute inset-0 pointer-events-none z-[1]"
            style={{
              backgroundImage: 'repeating-linear-gradient(0deg, transparent, transparent 2px, rgba(255,255,255,0.008) 2px, rgba(255,255,255,0.008) 4px)',
            }}
            animate={{ y: [0, 4, 0] }}
            transition={{ duration: 4, repeat: Infinity, ease: 'linear' }}
          />

          {/* Play button or player */}
          <AnimatePresence mode="wait">
            {playing ? (
              <VideoPlayer
                key={`player-${current.id}`}
                videoId={current.id}
                onClose={() => setPlaying(false)}
              />
            ) : (
              <div key={`btn-${current.id}`} className="absolute inset-0 flex flex-col items-center justify-center z-10">
                <motion.div
                  className="relative cursor-pointer"
                  animate={hovered ? { scale: 1.15 } : { scale: 1 }}
                  transition={{ duration: 0.4, ease: [0.25, 0.46, 0.45, 0.94] }}
                  onClick={() => setPlaying(true)}
                >
                  <AnimatePresence>
                    {hovered && (
                      <>
                        <motion.div
                          className="absolute inset-0 rounded-full border border-warm/20"
                          initial={{ scale: 1, opacity: 0.5 }}
                          animate={{ scale: 2.2, opacity: 0 }}
                          exit={{ opacity: 0 }}
                          transition={{ duration: 1.5, repeat: Infinity }}
                        />
                        <motion.div
                          className="absolute inset-0 rounded-full border border-warm/15"
                          initial={{ scale: 1, opacity: 0.3 }}
                          animate={{ scale: 2.8, opacity: 0 }}
                          exit={{ opacity: 0 }}
                          transition={{ duration: 1.5, delay: 0.4, repeat: Infinity }}
                        />
                      </>
                    )}
                  </AnimatePresence>
                  <div className="w-20 h-20 md:w-24 md:h-24 rounded-full border border-warm/30 flex items-center justify-center backdrop-blur-sm bg-faint hover:border-warm/50 transition-colors duration-500">
                    <svg className="w-7 h-7 md:w-8 md:h-8 text-warm ml-1" fill="currentColor" viewBox="0 0 24 24">
                      <path d="M8 5v14l11-7z" />
                    </svg>
                  </div>
                </motion.div>
              </div>
            )}
          </AnimatePresence>
        </motion.div>
      </div>
    </section>
  )
}

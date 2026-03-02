import { motion, useScroll, useTransform } from 'framer-motion'
import { useRef } from 'react'

const BASE = 'https://thevoices-at-war-movie.com/'

export default function Hero() {
  const ref = useRef(null)
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ['start start', 'end start'],
  })

  const y = useTransform(scrollYProgress, [0, 1], [0, 200])
  const opacity = useTransform(scrollYProgress, [0, 0.6], [1, 0])
  const imgScale = useTransform(scrollYProgress, [0, 1], [1, 1.15])

  return (
    <section
      id="hero"
      ref={ref}
      className="relative min-h-screen flex items-center justify-center overflow-hidden"
    >
      {/* Key visual background */}
      <motion.div className="absolute inset-0" style={{ scale: imgScale }}>
        <picture>
          <source media="(max-width: 768px)" srcSet={`${BASE}images/top/spmain2.jpg`} />
          <img
            src={`${BASE}images/top/main.jpg`}
            alt="メインビジュアル"
            className="w-full h-full object-cover"
          />
        </picture>
        {/* Gradient overlays */}
        <div className="absolute inset-0 bg-gradient-to-t from-bg via-bg/60 to-bg/30" />
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,transparent_30%,rgba(12,11,10,0.7)_100%)]" />
      </motion.div>

      {/* Animated atmospheric lines */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        {[...Array(4)].map((_, i) => (
          <motion.div
            key={i}
            className="absolute h-px bg-gradient-to-r from-transparent via-warm/5 to-transparent"
            style={{ top: `${25 + i * 18}%`, left: '-10%', right: '-10%' }}
            animate={{ x: ['-5%', '5%', '-5%'] }}
            transition={{ duration: 8 + i * 2, repeat: Infinity, ease: 'linear' }}
          />
        ))}
      </div>

      {/* Content */}
      <motion.div
        className="relative z-10 text-center px-6 max-w-4xl"
        style={{ y, opacity }}
      >
        {/* Release badge */}
        <motion.div
          className="inline-flex items-center gap-3 mb-10 border border-warm/10 rounded-full px-5 py-2"
          initial={{ opacity: 0, scale: 0.8 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ delay: 0.6, duration: 0.6 }}
        >
          <span className="w-1.5 h-1.5 rounded-full bg-warm/40 animate-pulse" />
          <span className="text-warm-dim text-[10px] tracking-[0.4em] uppercase">
            2024.8.16 Fri Roadshow
          </span>
        </motion.div>

        {/* Tagline */}
        <div className="mb-10 overflow-hidden">
          <motion.p
            className="font-serif text-body text-sm md:text-base tracking-[0.12em] leading-loose"
            initial={{ y: 60, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            transition={{ delay: 0.9, duration: 0.8, ease: [0.76, 0, 0.24, 1] }}
          >
            報道は&ldquo;真実&rdquo;ではなかった——。
          </motion.p>
        </div>

        {/* Logo */}
        <motion.div
          className="mb-10"
          initial={{ opacity: 0, y: 40 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 1.2, duration: 1, ease: [0.76, 0, 0.24, 1] }}
        >
          <img
            src={`${BASE}images/top/logo.svg`}
            alt="劇場版 アナウンサーたちの戦争"
            className="mx-auto w-[280px] md:w-[420px] lg:w-[500px] invert brightness-90 opacity-90"
          />
        </motion.div>

        {/* Thin animated line */}
        <motion.div
          className="mx-auto mb-10 h-px bg-gradient-to-r from-transparent via-warm/30 to-transparent"
          initial={{ width: 0 }}
          animate={{ width: '120px' }}
          transition={{ delay: 2.0, duration: 1.2, ease: [0.76, 0, 0.24, 1] }}
        />

        {/* Credits */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 2.2, duration: 1 }}
        >
          <p className="text-muted text-[11px] tracking-[0.12em] leading-relaxed">
            森田剛&#8195;橋本愛&#8195;高良健吾&#8195;安田顕&#8195;大東駿介&#8195;浜野謙太&#8195;水上恒司
          </p>
          <p className="text-muted text-[11px] tracking-[0.12em] leading-relaxed mt-1">
            藤原さくら&#8195;中島歩&#8195;渋川清彦&#8195;眞島秀和&#8195;古舘寛治&#8195;小日向文世&#8195;降谷建志
          </p>
          <p className="text-faint text-[10px] tracking-wider mt-4">
            演出: 一木正恵 ｜ 脚本: 倉光泰子 ｜ 音楽: 堤裕介
          </p>
        </motion.div>
      </motion.div>

      {/* Scroll indicator */}
      <motion.div
        className="absolute bottom-10 left-1/2 -translate-x-1/2 flex flex-col items-center gap-3"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 2.5 }}
      >
        <span className="text-faint text-[9px] tracking-[0.4em] uppercase">Scroll</span>
        <motion.div
          className="w-px h-10 bg-gradient-to-b from-warm/20 to-transparent"
          animate={{ scaleY: [1, 0.5, 1] }}
          transition={{ duration: 2, repeat: Infinity, ease: 'easeInOut' }}
          style={{ transformOrigin: 'top' }}
        />
      </motion.div>
    </section>
  )
}

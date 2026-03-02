import { motion, useScroll, useTransform } from 'framer-motion'
import { useRef } from 'react'

function RevealLine({ children, delay = 0 }) {
  return (
    <div className="overflow-hidden">
      <motion.div
        initial={{ y: '100%' }}
        whileInView={{ y: 0 }}
        viewport={{ once: true, margin: '-100px' }}
        transition={{ duration: 0.8, delay, ease: [0.76, 0, 0.24, 1] }}
      >
        {children}
      </motion.div>
    </div>
  )
}

export default function Introduction() {
  const ref = useRef(null)
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ['start end', 'end start'],
  })

  const quoteOpacity = useTransform(scrollYProgress, [0.1, 0.3], [0, 1])
  const quoteScale = useTransform(scrollYProgress, [0.1, 0.3], [0.95, 1])

  return (
    <section id="introduction" ref={ref} className="py-36 md:py-44 border-t border-faint bg-bg-alt">
      <div className="max-w-3xl mx-auto px-6">
        {/* Section label */}
        <motion.div
          className="text-center mb-20"
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 1 }}
        >
          <p className="text-warm-dim text-[10px] tracking-[0.5em] uppercase mb-2">Introduction</p>
          <p className="text-faint text-[10px] tracking-[0.3em]">作品紹介</p>
        </motion.div>

        {/* Catchcopy */}
        <motion.div
          className="relative mb-16"
          style={{ opacity: quoteOpacity, scale: quoteScale }}
        >
          <span className="absolute -top-8 -left-2 md:-left-6 text-6xl md:text-8xl text-faint font-serif select-none">
            &ldquo;
          </span>
          <RevealLine>
            <p className="font-serif text-lg md:text-2xl text-heading leading-loose tracking-[0.08em] text-center">
              報道は&ldquo;真実&rdquo;ではなかった——。
            </p>
          </RevealLine>
          <RevealLine delay={0.15}>
            <p className="font-serif text-lg md:text-2xl text-heading leading-loose tracking-[0.08em] text-center">
              今の時代にこそ伝えたい、
            </p>
          </RevealLine>
          <RevealLine delay={0.3}>
            <p className="font-serif text-lg md:text-2xl text-heading leading-loose tracking-[0.08em] text-center">
              アナウンサーたちの苦悩と葛藤の実話が映画化
            </p>
          </RevealLine>
        </motion.div>

        {/* Divider */}
        <motion.div
          className="mx-auto mb-16 h-px bg-gradient-to-r from-transparent via-warm/20 to-transparent"
          initial={{ width: 0 }}
          whileInView={{ width: '60px' }}
          viewport={{ once: true }}
          transition={{ duration: 1, delay: 0.4 }}
        />

        {/* Body */}
        <div className="space-y-8">
          {[
            '太平洋戦争では、日本軍の戦いをもう一つの戦いが支えていた。ラジオ放送による「電波戦」。ナチスのプロパガンダ戦に倣い「声の力」で戦意高揚・国威発揚を図り、偽情報で敵を混乱させた。そしてそれを行ったのは日本放送協会とそのアナウンサーたち。戦時中の彼らの活動を、事実を基に映像化して放送と戦争の知られざる関わりを描く。',
            '戦争を語る人がますます少なくなっている現代、本作を通してまた新しいアプローチの考察と共感、そして感動を呼び起こし、決して風化させてはいけない戦争の事実に目を向けてほしいと願い、映画化の運びとなった本作。先人の苦悩は、現代を生きる私たちにとって学びになっているのか。',
            '政治・経済・社会状況、そしてエンターテイメントにおいても、なお連綿と受け継がれる「不都合な真実の隠蔽」と「不条理な大衆扇動」がまだそこには、ある。本作が映画化となり、戦時中における放送と戦争の知られざる関わりを通して、そこに関与する人間たちの苦悩を私たちは突き付けられるだろう。',
          ].map((text, i) => (
            <motion.p
              key={i}
              className="text-body text-sm md:text-base leading-[2.4] tracking-wide"
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-50px' }}
              transition={{ duration: 0.8, delay: i * 0.15, ease: [0.25, 0.46, 0.45, 0.94] }}
            >
              {text}
            </motion.p>
          ))}
        </div>

        {/* Metadata */}
        <motion.div
          className="flex flex-wrap items-center justify-center gap-x-4 gap-y-2 mt-16 text-[11px] text-faint tracking-wider"
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ delay: 0.5 }}
        >
          {['2024年', '日本', '113分', 'G', '配給: ナカチカピクチャーズ'].map((item, i) => (
            <span key={i} className="flex items-center gap-4">
              {i > 0 && <span className="w-1 h-1 rounded-full bg-white/8" />}
              {item}
            </span>
          ))}
        </motion.div>
      </div>
    </section>
  )
}

import { motion, useScroll, useTransform } from 'framer-motion'
import { useRef } from 'react'

const storyParagraphs = [
  '国民にとって太平洋戦争はラジオの開戦ニュースで始まり玉音放送で終わった。奇しくも両方に関わったのが天才と呼ばれた和田信賢アナ（森田剛）と新進気鋭の館野守男アナ（高良健吾）。1941年12月8日、大本営からの開戦の第一報を和田が受け、それを館野が力強く読み、国民を熱狂させた。以後、和田も館野も緒戦の勝利を力強く伝え続け国民の戦意を高揚させた。同僚アナたちは南方占領地に開設した放送局に次々と赴任し、現地の日本化を進めた。和田の恩人・米良忠麿（安田顕）も"電波戦士"として前線のマニラ放送局に派遣される。',
  '一方、新人女性アナウンサーの実枝子（橋本愛）は、雄々しい放送を求める軍や情報局の圧力で活躍の場を奪われる。やがて戦況悪化の中、大本営発表を疑問視し始めた和田と「国家の宣伝者」を自認する館野は伝え方をめぐって激しく衝突する。原稿を読む無力さに苦悩する和田。妻となった実枝子はそんな和田を叱咤し、自ら取材した言葉にこそ魂は宿ると激励する。',
  'しかし和田は任された学徒出陣実況をやり遂げようと取材を深めるもその罪深さに葛藤するのだった。そして館野もインパール作戦の最前線に派遣され戦争の現実を自ら知る事になる。戦争末期、マニラでは最後の放送を終えた米良に米軍機が迫る。そして戦争終結に向け動きだした和田たちにも…。',
]

export default function Story() {
  const sectionRef = useRef(null)
  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ['start end', 'end start'],
  })

  const verticalY = useTransform(scrollYProgress, [0, 1], [100, -100])

  return (
    <section id="story" ref={sectionRef} className="py-36 md:py-44 border-t border-faint bg-[#0f0e0d]">
      <div className="max-w-5xl mx-auto px-6">
        <motion.div
          className="text-center mb-20"
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 1 }}
        >
          <p className="text-warm-dim text-[10px] tracking-[0.5em] uppercase mb-2">Story</p>
          <p className="text-faint text-[10px] tracking-[0.3em]">物語</p>
        </motion.div>

        <div className="grid md:grid-cols-5 gap-12 md:gap-16 items-start">
          {/* Vertical parallax text */}
          <div className="hidden md:flex md:col-span-1 justify-end">
            <motion.p
              className="vertical-text font-serif text-faint text-xs tracking-[0.5em] leading-loose select-none"
              style={{ y: verticalY }}
            >
              臨時ニュースを申し上げます
            </motion.p>
          </div>

          {/* Story paragraphs */}
          <div className="md:col-span-4 space-y-10">
            {storyParagraphs.map((text, i) => (
              <motion.p
                key={i}
                className="text-body text-sm md:text-base leading-[2.6] tracking-wide"
                initial={{ opacity: 0, y: 40 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: '-80px' }}
                transition={{
                  duration: 1,
                  delay: i * 0.2,
                  ease: [0.25, 0.46, 0.45, 0.94],
                }}
              >
                {text}
              </motion.p>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}

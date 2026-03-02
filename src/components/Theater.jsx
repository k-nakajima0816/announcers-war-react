import { motion } from 'framer-motion'

const theaters = [
  { area: '東京', name: 'TOHOシネマズ 日比谷' },
  { area: '東京', name: '角川シネマ有楽町' },
  { area: '大阪', name: 'TOHOシネマズ 梅田' },
  { area: '京都', name: 'MOVIX京都' },
  { area: '名古屋', name: 'ミッドランドスクエア シネマ' },
  { area: '福岡', name: 'T・ジョイ博多' },
  { area: '札幌', name: '札幌シネマフロンティア' },
  { area: '広島', name: '広島バルト11' },
]

export default function Theater() {
  return (
    <section id="theater" className="py-36 md:py-44 bg-bg-alt border-t border-faint">
      <div className="max-w-4xl mx-auto px-6">
        <motion.div
          className="text-center mb-16"
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 1 }}
        >
          <p className="text-warm-dim text-[10px] tracking-[0.5em] uppercase mb-2">Theater</p>
          <p className="text-faint text-[10px] tracking-[0.3em]">上映劇場</p>
        </motion.div>

        <motion.p
          className="text-center font-serif text-muted text-base md:text-lg tracking-[0.1em] mb-16"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
        >
          2024年8月16日（金）全国公開
        </motion.p>

        <div className="grid md:grid-cols-2 gap-x-12">
          {theaters.map((theater, i) => (
            <motion.div
              key={`${theater.area}-${theater.name}`}
              className="py-4 flex items-center justify-between border-b border-faint group"
              initial={{ opacity: 0, x: i % 2 === 0 ? -20 : 20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: i * 0.06 }}
            >
              <div className="flex items-center gap-4">
                <span className="text-warm-dim text-[10px] tracking-[0.2em] w-14 group-hover:text-warm transition-colors duration-500">
                  {theater.area}
                </span>
                <span className="text-muted text-sm group-hover:text-body transition-colors duration-500">
                  {theater.name}
                </span>
              </div>
            </motion.div>
          ))}
        </div>

        <motion.p
          className="text-center text-faint text-[10px] mt-14 tracking-[0.2em]"
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ delay: 0.5 }}
        >
          ※ 上映劇場・日程は変更になる場合があります
        </motion.p>
      </div>
    </section>
  )
}

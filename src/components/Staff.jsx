import { motion } from 'framer-motion'

const staff = [
  { role: '演出', name: '一木 正恵' },
  { role: '脚本', name: '倉光 泰子' },
  { role: '編集', name: '松本 哲夫' },
  { role: '音楽', name: '堤 裕介' },
  { role: '原作', name: 'NHKスペシャル ドラマ「アナウンサーたちの戦争」', sub: '（2023年8月14日放送）' },
]

export default function Staff() {
  return (
    <section id="staff" className="py-36 border-t border-faint">
      <div className="max-w-3xl mx-auto px-6">
        <motion.div
          className="text-center mb-20"
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 1 }}
        >
          <p className="text-warm-dim text-[10px] tracking-[0.5em] uppercase mb-2">Staff</p>
          <p className="text-faint text-[10px] tracking-[0.3em]">スタッフ</p>
        </motion.div>

        <div>
          {staff.map((item, i) => (
            <motion.div
              key={item.role}
              className="py-6 flex items-baseline gap-8 border-b border-faint group"
              initial={{ opacity: 0, x: -20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: i * 0.1, ease: [0.25, 0.46, 0.45, 0.94] }}
            >
              <span className="text-warm-dim text-[10px] tracking-[0.3em] w-16 md:w-20 shrink-0 uppercase group-hover:text-warm transition-colors duration-500">
                {item.role}
              </span>
              <span className="font-serif text-body text-sm tracking-wider group-hover:text-heading transition-colors duration-500">
                {item.name}
                {item.sub && <span className="text-muted text-xs ml-2">{item.sub}</span>}
              </span>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  )
}

import { motion } from 'framer-motion'

export default function Footer() {
  return (
    <footer className="py-24 border-t border-faint">
      <div className="max-w-4xl mx-auto px-6">
        <motion.div
          className="text-center mb-12"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
        >
          <p className="font-serif text-lg tracking-[0.2em] text-warm mb-6">
            劇場版 アナウンサーたちの戦争
          </p>

          {/* SNS links */}
          <div className="flex items-center justify-center gap-6 mb-8">
            <a
              href="https://twitter.com/voice_is_at_war"
              target="_blank"
              rel="noopener noreferrer"
              className="text-faint hover:text-warm-dim transition-colors duration-500"
              aria-label="公式X"
              data-hover
            >
              <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 24 24">
                <path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z" />
              </svg>
            </a>
            <a
              href="https://www.tiktok.com/@voice_is_at_war"
              target="_blank"
              rel="noopener noreferrer"
              className="text-faint hover:text-warm-dim transition-colors duration-500"
              aria-label="公式TikTok"
              data-hover
            >
              <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 24 24">
                <path d="M19.59 6.69a4.83 4.83 0 01-3.77-4.25V2h-3.45v13.67a2.89 2.89 0 01-2.88 2.5 2.89 2.89 0 01-2.89-2.89 2.89 2.89 0 012.89-2.89c.28 0 .54.04.79.1v-3.5a6.37 6.37 0 00-.79-.05A6.34 6.34 0 003.15 15.2a6.34 6.34 0 006.34 6.34 6.34 6.34 0 006.34-6.34V8.73a8.19 8.19 0 004.76 1.52V6.8a4.84 4.84 0 01-1-.11z" />
              </svg>
            </a>
          </div>
        </motion.div>

        <motion.div
          className="text-center space-y-2"
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ delay: 0.3, duration: 0.8 }}
        >
          <p className="text-faint text-[10px] tracking-wider">
            演出: 一木正恵 ｜ 脚本: 倉光泰子 ｜ 編集: 松本哲夫 ｜ 音楽: 堤裕介
          </p>
          <p className="text-faint text-[10px] tracking-wider">
            製作: NHK ｜ 配給: ナカチカピクチャーズ
          </p>
          <p className="text-faint text-[10px] tracking-wider">
            2024年 / 日本 / 113分 / レーティング: G
          </p>
          <p className="text-faint text-[10px] tracking-wider mt-8">
            &copy; NHK
          </p>
        </motion.div>
      </div>
    </footer>
  )
}

import { motion, AnimatePresence } from 'framer-motion'
import { useState } from 'react'

const BASE = 'https://thevoices-at-war-movie.com/'

const castData = [
  {
    name: '森田 剛',
    role: '和田信賢 役',
    img: 'sn01.jpg',
    desc: '戦前から人気があった伝説のアナウンサー。スポーツ中継から朗読、ニュースまで多彩にこなし、「不世出の天才」と呼ばれた。大の酒好きで、型破りなアナウンスをすることでも知られている。',
    comment: '終わった話ではなく、今生きている自分達の話だと思います。言葉の重さ、命の重さを受け取ってもらいたいです。そして多くの人の目に触れてほしいと思っています。',
  },
  {
    name: '橋本 愛',
    role: '和田実枝子 役',
    img: 'sn02.jpg',
    desc: '戦前の1939年に入局した女性アナウンサーの草分け。のちに和田信賢と結婚。昭和の最後までラジオアナウンスを続けた。',
    comment: '戦争のために、私たちの命も、メディアも、すべてが支配されることの恐ろしさ、そして憤りを感じながら演じたことを思い出します。今も世界を見渡せば、そのあまりの残酷さに胸が張り裂けそうになります。スタッフもキャストも、きっと全員が全身全霊を込めて取り組んだ作品です。どうか届きますように。',
  },
  {
    name: '高良 健吾',
    role: '館野守男 役',
    img: 'sn03.jpg',
    desc: '開戦の臨時ニュースを読み一躍名をあげた、新進気鋭のアナウンサー。ビルマではインパール作戦の最前線で従軍報道を試みた。',
    comment: '言霊という言葉があるように、言葉には凄まじい力があります。その言葉がどのように扱われ、利用され、皆が信じていたものが崩れていったのか、この作品に関わる事で、役を演じる事で、自分自身苦しい想いをした事を今でも思い出します。',
  },
  {
    name: '安田 顕',
    role: '米良忠麿 役',
    img: 'sn04.jpg',
    desc: '和田信賢の先輩アナ。面倒見がよく後輩から慕われ、事務処理能力が高く、開戦後に赴任したマニラ局ではナンバー２として局長を支えた。',
    comment: '"言葉"という、誰もが持っているものが人を救ったり時には凶器になったりすることを突き付けられる作品です。',
  },
  {
    name: '大東 駿介',
    role: '志村正順 役',
    img: 'sn05.jpg',
    desc: '和田信賢の１期下の後輩で信賢にスポーツ実況を学ぶ。戦後もＮＨＫを代表するスポーツアナウンサーとして活躍し続け野球殿堂入りした。',
  },
  {
    name: '浜野 謙太',
    role: '今福祝 役',
    img: 'sn06.jpg',
    desc: '開戦直前、秘密裏にベトナムに派遣され、偽ニュースで敵軍を攪乱する謀略放送に従事した。戦後のテレビニュースキャスターの草分け。',
  },
  {
    name: '水上 恒司',
    role: '朝倉寿喜 役',
    img: 'sn07.jpg',
    desc: '早稲田の野球部主将。1943年10月、神宮外苑の出陣学徒壮行会で送られ出征。終戦の年、特攻隊員として飛び立つ。',
  },
  {
    name: '藤原 さくら',
    role: '赤沼ツヤ 役',
    img: 'sn08.jpg',
    desc: '開戦の２年前に実枝子と同期で入局したアナウンサー。戦時中、空襲下でも疎開せずアナウンスを続けた。',
  },
  {
    name: '中島 歩',
    role: '川添照夫 役',
    img: 'sn09.jpg',
    desc: '「宣伝・情熱は危険だ」と勇気ある苦言を呈し続けた反骨のアナウンサー。',
  },
  {
    name: '渋川 清彦',
    role: '長笠原栄風 役',
    img: 'sn10.jpg',
    desc: '潜水艇からの中継などアイデアマンのアナウンサー。サイゴン局からの謀略放送で軍の進攻を支援した。',
  },
  {
    name: '眞島 秀和',
    role: '並河亮 役',
    img: 'sn11.jpg',
    desc: '日本放送協会で海外放送を担当した番組制作のホープ。放送担当情報官として出向。',
  },
  {
    name: '遠山 俊也',
    role: '中村茂 役',
    img: 'sn12.jpg',
    desc: '放送開始の1925年に入局した最古参アナ。二・二六事件では「兵に告ぐ」の名放送で投降を勧告。',
  },
  {
    name: '古舘 寛治',
    role: '松内則三 役',
    img: 'sn13.jpg',
    desc: '日本のスポーツ放送の原型を作り、講談調の実況で国民的人気のアナウンサー。開戦直後にマニラに赴任。',
  },
  {
    name: '小日向 文世',
    role: '下村宏 役',
    img: 'sn14.jpg',
    desc: '終戦の年、戦争終結に動いた情報局総裁。玉音放送を企画・準備した。',
  },
  {
    name: '降谷 建志',
    role: 'チャーリー吉井 役',
    img: 'sn15.jpg',
    desc: '日系アメリカ人二世。日本放送協会が海外放送開始時に英語アナウンサーとして招聘。和田信賢とは戦後に至るまで仲が良かった。',
  },
]

function CastModal({ cast, onClose }) {
  return (
    <motion.div
      className="fixed inset-0 z-[100] flex items-center justify-center p-4"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      transition={{ duration: 0.3 }}
    >
      {/* Backdrop */}
      <div className="absolute inset-0 bg-black/80 backdrop-blur-sm" onClick={onClose} />

      {/* Modal */}
      <motion.div
        className="relative bg-bg-alt border border-faint max-w-lg w-full max-h-[80vh] overflow-y-auto"
        initial={{ scale: 0.95, y: 20 }}
        animate={{ scale: 1, y: 0 }}
        exit={{ scale: 0.95, y: 20 }}
        transition={{ duration: 0.3, ease: [0.25, 0.46, 0.45, 0.94] }}
      >
        <button
          onClick={onClose}
          className="absolute top-4 right-4 w-8 h-8 rounded-full border border-white/10 flex items-center justify-center hover:border-warm/40 transition-colors z-10"
          data-hover
        >
          <svg className="w-3 h-3 text-muted" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M6 18L18 6M6 6l12 12" />
          </svg>
        </button>

        <div className="aspect-[3/4] relative overflow-hidden">
          <img
            src={`${BASE}images/cast/${cast.img}`}
            alt={cast.name}
            className="w-full h-full object-cover"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-bg-alt via-transparent to-transparent" />
        </div>

        <div className="p-8 -mt-16 relative z-10">
          <p className="text-warm-dim text-[10px] tracking-[0.3em] mb-2">{cast.role}</p>
          <p className="font-serif text-2xl tracking-wider text-heading mb-4">{cast.name}</p>
          <p className="text-muted text-xs leading-relaxed mb-6">{cast.desc}</p>
          {cast.comment && (
            <>
              <div className="w-6 h-px bg-warm/20 mb-4" />
              <p className="text-muted text-[10px] tracking-wider uppercase mb-2">Comment</p>
              <p className="text-muted text-xs leading-[2.2] italic">&ldquo;{cast.comment}&rdquo;</p>
            </>
          )}
        </div>
      </motion.div>
    </motion.div>
  )
}

export default function Cast() {
  const [selected, setSelected] = useState(null)
  const lead = castData.slice(0, 4)
  const supporting = castData.slice(4)

  return (
    <section id="cast" className="py-36 md:py-44 bg-bg-alt border-t border-faint">
      <div className="max-w-6xl mx-auto px-6">
        <motion.div
          className="text-center mb-20"
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 1 }}
        >
          <p className="text-warm-dim text-[10px] tracking-[0.5em] uppercase mb-2">Cast</p>
          <p className="text-faint text-[10px] tracking-[0.3em]">出演</p>
        </motion.div>

        {/* Lead cast — large cards */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4 md:gap-6 mb-12">
          {lead.map((actor, i) => (
            <motion.div
              key={actor.name}
              className="relative group overflow-hidden border border-faint cursor-pointer"
              initial={{ opacity: 0, y: 50 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-60px' }}
              transition={{ duration: 0.8, delay: i * 0.1 }}
              onClick={() => setSelected(actor)}
              data-hover
            >
              <div className="aspect-[3/4] relative overflow-hidden">
                <img
                  src={`${BASE}images/cast/${actor.img}`}
                  alt={actor.name}
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-bg via-bg/40 to-transparent" />
              </div>
              <div className="absolute bottom-0 left-0 right-0 p-4 md:p-6 z-[1]">
                <p className="text-warm-dim text-[9px] tracking-[0.2em] mb-1">{actor.role}</p>
                <p className="font-serif text-sm md:text-lg tracking-wider text-heading">{actor.name}</p>
              </div>
              <div className="absolute inset-0 border border-warm/0 group-hover:border-warm/10 transition-colors duration-500 pointer-events-none" />
            </motion.div>
          ))}
        </div>

        {/* Supporting cast — smaller grid */}
        <div className="grid grid-cols-3 md:grid-cols-5 lg:grid-cols-6 gap-3 md:gap-4">
          {supporting.map((actor, i) => (
            <motion.div
              key={actor.name}
              className="group cursor-pointer"
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: i * 0.05 }}
              onClick={() => setSelected(actor)}
              data-hover
            >
              <div className="aspect-[3/4] overflow-hidden border border-faint mb-3 relative">
                <img
                  src={`${BASE}images/cast/${actor.img}`}
                  alt={actor.name}
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-bg/60 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
              </div>
              <p className="text-warm-dim text-[8px] md:text-[9px] tracking-[0.15em] mb-0.5 truncate">{actor.role}</p>
              <p className="font-serif text-[11px] md:text-xs text-body tracking-wider group-hover:text-heading transition-colors">{actor.name}</p>
            </motion.div>
          ))}
        </div>
      </div>

      {/* Modal */}
      <AnimatePresence>
        {selected && <CastModal cast={selected} onClose={() => setSelected(null)} />}
      </AnimatePresence>
    </section>
  )
}

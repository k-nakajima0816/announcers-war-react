import { useState, useEffect } from 'react'
import { motion, AnimatePresence } from 'framer-motion'

const links = [
  { label: 'Introduction', href: '#introduction' },
  { label: 'Trailer', href: '#trailer' },
  { label: 'Story', href: '#story' },
  { label: 'Cast', href: '#cast' },
  { label: 'Staff', href: '#staff' },
  { label: 'Theater', href: '#theater' },
]

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false)
  const [menuOpen, setMenuOpen] = useState(false)

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 80)
    window.addEventListener('scroll', onScroll)
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  return (
    <motion.nav
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-500 ${
        scrolled ? 'bg-bg/95 backdrop-blur-md border-b border-faint' : ''
      }`}
      initial={{ y: -100 }}
      animate={{ y: 0 }}
      transition={{ duration: 0.8, delay: 0.5, ease: [0.76, 0, 0.24, 1] }}
    >
      <div className="max-w-6xl mx-auto px-6 py-5 flex items-center justify-between">
        <a href="#hero" className="font-serif text-sm tracking-[0.2em] text-sepia hover:text-sepia transition-colors">
          アナウンサーたちの戦争
        </a>

        {/* Desktop links */}
        <div className="hidden md:flex items-center gap-8">
          {links.map((link, i) => (
            <motion.a
              key={link.href}
              href={link.href}
              className="relative text-[10px] text-muted hover:text-heading uppercase tracking-[0.2em] transition-colors group"
              initial={{ opacity: 0, y: -10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.8 + i * 0.08 }}
            >
              {link.label}
              <span className="absolute bottom-[-2px] left-1/2 w-0 h-px bg-warm group-hover:w-full group-hover:left-0 transition-all duration-300" />
            </motion.a>
          ))}
        </div>

        {/* Mobile hamburger */}
        <button
          className="md:hidden text-muted relative w-6 h-4"
          onClick={() => setMenuOpen(!menuOpen)}
          aria-label="メニュー"
        >
          <motion.span
            className="absolute left-0 right-0 h-px bg-white/50"
            animate={{ top: menuOpen ? '50%' : '0%', rotate: menuOpen ? 45 : 0 }}
            transition={{ duration: 0.3 }}
          />
          <motion.span
            className="absolute left-0 right-0 top-1/2 h-px bg-white/50"
            animate={{ opacity: menuOpen ? 0 : 1 }}
            transition={{ duration: 0.2 }}
          />
          <motion.span
            className="absolute left-0 right-0 h-px bg-white/50"
            animate={{ bottom: menuOpen ? '50%' : '0%', top: menuOpen ? '50%' : 'auto', rotate: menuOpen ? -45 : 0 }}
            transition={{ duration: 0.3 }}
          />
        </button>
      </div>

      {/* Mobile fullscreen menu */}
      <AnimatePresence>
        {menuOpen && (
          <motion.div
            className="fixed inset-0 bg-bg/98 backdrop-blur-lg z-40 flex flex-col items-center justify-center gap-8 md:hidden"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.4 }}
          >
            {links.map((link, i) => (
              <motion.a
                key={link.href}
                href={link.href}
                className="font-serif text-2xl text-body hover:text-sepia tracking-[0.15em] transition-colors"
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -20 }}
                transition={{ delay: i * 0.06 }}
                onClick={() => setMenuOpen(false)}
              >
                {link.label}
              </motion.a>
            ))}
          </motion.div>
        )}
      </AnimatePresence>
    </motion.nav>
  )
}

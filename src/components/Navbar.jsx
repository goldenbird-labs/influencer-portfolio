import { useState, useEffect } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { Menu, X } from 'lucide-react'

const links = [
  { label: 'Story', href: '#story' },
  { label: 'Gallery', href: '#gallery' },
  { label: 'Collabs', href: '#collabs' },
  { label: 'Contact', href: '#contact' },
]

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false)
  const [open, setOpen] = useState(false)

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 60)
    window.addEventListener('scroll', onScroll)
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  return (
    <motion.nav
      initial={{ y: -60, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-500 ${
        scrolled ? 'bg-white/95 backdrop-blur-md border-b border-[#E8E8E4]' : 'bg-transparent'
      }`}
    >
      <div className="max-w-7xl mx-auto px-6 sm:px-10 py-4 sm:py-5 flex items-center justify-between">
        {/* Wordmark */}
        <a href="#" className="font-display text-xl sm:text-2xl font-semibold tracking-wide text-[#0D0D0D]">
          SOPHIA <span className="gold-shimmer">LAURENT</span>
        </a>

        {/* Desktop links */}
        <div className="hidden md:flex items-center gap-8">
          {links.map(l => (
            <a
              key={l.label}
              href={l.href}
              className="text-xs font-medium tracking-[0.15em] uppercase text-[#6B6B6B] hover:text-[#C4A265] transition-colors duration-300"
            >
              {l.label}
            </a>
          ))}
          <a href="#contact" className="btn-gold py-2.5 px-6 text-[10px]">
            <span>Work With Me</span>
          </a>
        </div>

        {/* Mobile toggle */}
        <button className="md:hidden text-[#0D0D0D] p-1" onClick={() => setOpen(!open)}>
          {open ? <X size={20} /> : <Menu size={20} />}
        </button>
      </div>

      {/* Mobile menu */}
      <AnimatePresence>
        {open && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            className="md:hidden bg-white border-t border-[#E8E8E4] px-6 py-6 flex flex-col gap-5"
          >
            {links.map(l => (
              <a
                key={l.label}
                href={l.href}
                onClick={() => setOpen(false)}
                className="text-xs font-medium tracking-[0.15em] uppercase text-[#6B6B6B] hover:text-[#C4A265] transition-colors"
              >
                {l.label}
              </a>
            ))}
            <a href="#contact" onClick={() => setOpen(false)} className="btn-gold py-3 text-center text-[10px]">
              <span>Work With Me</span>
            </a>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.nav>
  )
}

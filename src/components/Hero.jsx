import { motion } from 'framer-motion'
import { ArrowDown, Instagram, Youtube } from 'lucide-react'

const fadeUp = (delay = 0) => ({
  initial: { opacity: 0, y: 40 },
  animate: { opacity: 1, y: 0 },
  transition: { duration: 0.9, delay, ease: [0.22, 1, 0.36, 1] },
})

// TikTok SVG icon
function TikTokIcon({ size = 16 }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="currentColor">
      <path d="M19.59 6.69a4.83 4.83 0 0 1-3.77-4.25V2h-3.45v13.67a2.89 2.89 0 0 1-2.88 2.5 2.89 2.89 0 0 1-2.89-2.89 2.89 2.89 0 0 1 2.89-2.89c.28 0 .54.04.79.1V9.01a6.33 6.33 0 0 0-.79-.05 6.34 6.34 0 0 0-6.34 6.34 6.34 6.34 0 0 0 6.34 6.34 6.34 6.34 0 0 0 6.33-6.34V8.69a8.18 8.18 0 0 0 4.78 1.52V6.76a4.85 4.85 0 0 1-1.01-.07z" />
    </svg>
  )
}

export default function Hero() {
  return (
    <section className="relative min-h-screen bg-[#FAF8F5] overflow-hidden">
      {/* Background text */}
      <div
        className="absolute bottom-0 left-0 right-0 text-center select-none pointer-events-none overflow-hidden"
        style={{ lineHeight: 0.85 }}
      >
        <span
          className="font-display font-700 text-[20vw] text-[#0D0D0D]/[0.03] tracking-tighter leading-none"
          style={{ fontFamily: 'Cormorant Garamond, serif', fontWeight: 700 }}
        >
          SOPHIA
        </span>
      </div>

      <div className="max-w-7xl mx-auto px-6 sm:px-10 grid lg:grid-cols-2 gap-0 min-h-screen items-center">
        {/* Left: Text content */}
        <div className="pt-32 pb-16 lg:py-0 flex flex-col justify-center">
          <motion.div {...fadeUp(0.2)} className="mb-6">
            <span className="section-label">Fashion · Lifestyle · Beauty</span>
          </motion.div>

          <motion.h1
            {...fadeUp(0.35)}
            className="heading-display text-[clamp(52px,8vw,96px)] text-[#0D0D0D] mb-6 leading-[0.95]"
          >
            SOPHIA<br />
            <em className="font-light">Laurent</em>
          </motion.h1>

          <motion.div {...fadeUp(0.5)} className="flex items-center gap-4 mb-8">
            <span className="gold-line" />
            <p className="text-sm text-[#6B6B6B] tracking-wide">
              Where lifestyle meets luxury
            </p>
          </motion.div>

          <motion.p {...fadeUp(0.6)} className="text-[#6B6B6B] text-base leading-relaxed max-w-sm mb-10">
            Creating authentic content at the intersection of fashion, travel, and modern living.
            Based in New York · Available worldwide.
          </motion.p>

          <motion.div {...fadeUp(0.7)} className="flex flex-wrap gap-4 mb-12">
            <a href="#contact" className="btn-dark">
              <span>Work With Me</span>
            </a>
            <a href="#gallery" className="btn-gold">
              <span>View Portfolio</span>
            </a>
          </motion.div>

          {/* Social pills */}
          <motion.div {...fadeUp(0.85)} className="flex flex-wrap gap-3">
            {[
              { icon: Instagram, label: '1.2M', platform: 'Instagram', href: '#' },
              { icon: TikTokIcon, label: '850K', platform: 'TikTok', href: '#' },
              { icon: Youtube, label: '500K', platform: 'YouTube', href: '#' },
            ].map(({ icon: Icon, label, platform, href }) => (
              <a
                key={platform}
                href={href}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-2 px-4 py-2 bg-white border border-[#E8E8E4] rounded-full text-xs font-medium text-[#0D0D0D] hover:border-[#C4A265] hover:text-[#C4A265] transition-all duration-300"
              >
                <Icon size={13} />
                <span className="font-semibold">{label}</span>
                <span className="text-[#6B6B6B]">{platform}</span>
              </a>
            ))}
          </motion.div>
        </div>

        {/* Right: Hero image */}
        <motion.div
          initial={{ opacity: 0, scale: 1.05 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 1.2, ease: [0.22, 1, 0.36, 1] }}
          className="relative h-full min-h-[60vh] lg:min-h-screen lg:max-h-screen"
        >
          {/* Main portrait */}
          <div className="absolute inset-0 lg:inset-y-0 img-zoom">
            <img
              src="https://images.unsplash.com/photo-1544005313-94ddf0286df2?w=800&h=1100&fit=crop&q=85"
              alt="Sophia Laurent"
              className="w-full h-full object-cover object-top"
            />
            {/* Subtle gradient fade */}
            <div className="absolute inset-0 bg-gradient-to-r from-[#FAF8F5] via-transparent to-transparent lg:block hidden" />
            <div className="absolute bottom-0 left-0 right-0 h-32 bg-gradient-to-t from-[#FAF8F5] to-transparent lg:hidden" />
          </div>

          {/* Available badge */}
          <motion.div
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: 1.2, duration: 0.6 }}
            className="absolute top-8 right-6 sm:right-10 lg:top-32 lg:right-10 bg-white px-4 py-3 shadow-lg border border-[#E8E8E4]"
          >
            <div className="flex items-center gap-2">
              <span className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse" />
              <span className="text-xs font-medium tracking-wide text-[#0D0D0D]">Available for Collabs</span>
            </div>
          </motion.div>

          {/* Engagement card */}
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: 1.4, duration: 0.6 }}
            className="absolute bottom-20 left-4 sm:left-8 lg:bottom-32 lg:left-auto lg:right-10 bg-white px-5 py-4 shadow-lg border border-[#E8E8E4]"
          >
            <p className="text-[10px] tracking-[0.15em] uppercase text-[#6B6B6B] mb-1">Avg. Engagement</p>
            <p className="font-display text-3xl font-semibold text-[#0D0D0D]">4.8<span className="text-[#C4A265]">%</span></p>
          </motion.div>
        </motion.div>
      </div>

      {/* Scroll indicator */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1.8 }}
        className="absolute bottom-8 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2 text-[#6B6B6B]"
      >
        <span className="text-[10px] tracking-[0.2em] uppercase">Scroll</span>
        <motion.div animate={{ y: [0, 6, 0] }} transition={{ repeat: Infinity, duration: 1.5 }}>
          <ArrowDown size={14} className="text-[#C4A265]" />
        </motion.div>
      </motion.div>
    </section>
  )
}

import { useEffect, useRef, useState } from 'react'
import { motion } from 'framer-motion'
import { Instagram, Youtube } from 'lucide-react'

function TikTokIcon({ size = 18 }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="currentColor">
      <path d="M19.59 6.69a4.83 4.83 0 0 1-3.77-4.25V2h-3.45v13.67a2.89 2.89 0 0 1-2.88 2.5 2.89 2.89 0 0 1-2.89-2.89 2.89 2.89 0 0 1 2.89-2.89c.28 0 .54.04.79.1V9.01a6.33 6.33 0 0 0-.79-.05 6.34 6.34 0 0 0-6.34 6.34 6.34 6.34 0 0 0 6.34 6.34 6.34 6.34 0 0 0 6.33-6.34V8.69a8.18 8.18 0 0 0 4.78 1.52V6.76a4.85 4.85 0 0 1-1.01-.07z" />
    </svg>
  )
}

function PinterestIcon({ size = 18 }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="currentColor">
      <path d="M12 0C5.373 0 0 5.373 0 12c0 5.084 3.163 9.426 7.627 11.174-.105-.949-.2-2.405.042-3.441.218-.937 1.407-5.965 1.407-5.965s-.359-.719-.359-1.782c0-1.668.967-2.914 2.171-2.914 1.023 0 1.518.769 1.518 1.69 0 1.029-.655 2.568-.994 3.995-.283 1.194.599 2.169 1.777 2.169 2.133 0 3.772-2.249 3.772-5.495 0-2.873-2.064-4.882-5.012-4.882-3.414 0-5.418 2.561-5.418 5.207 0 1.031.397 2.138.893 2.738a.36.36 0 0 1 .083.345l-.333 1.36c-.053.22-.174.267-.402.161-1.499-.698-2.436-2.889-2.436-4.649 0-3.785 2.75-7.262 7.929-7.262 4.163 0 7.398 2.967 7.398 6.931 0 4.136-2.607 7.464-6.227 7.464-1.216 0-2.359-.632-2.75-1.378l-.748 2.853c-.271 1.043-1.002 2.35-1.492 3.146C9.57 23.812 10.763 24 12 24c6.627 0 12-5.373 12-12S18.627 0 12 0z" />
    </svg>
  )
}

function useCounter(target, duration = 2000, inView = false) {
  const [count, setCount] = useState(0)
  useEffect(() => {
    if (!inView) return
    let start = 0
    const increment = target / (duration / 16)
    const timer = setInterval(() => {
      start += increment
      if (start >= target) { setCount(target); clearInterval(timer) }
      else setCount(Math.floor(start))
    }, 16)
    return () => clearInterval(timer)
  }, [inView, target, duration])
  return count
}

const platforms = [
  { icon: Instagram, label: 'Instagram', followers: 1200, unit: 'K', color: '#E1306C', bg: '#FDE8F0' },
  { icon: TikTokIcon, label: 'TikTok', followers: 850, unit: 'K', color: '#000000', bg: '#F0F0F0' },
  { icon: Youtube, label: 'YouTube', followers: 500, unit: 'K', color: '#FF0000', bg: '#FFE8E8' },
  { icon: PinterestIcon, label: 'Pinterest', followers: 320, unit: 'K', color: '#E60023', bg: '#FDEAEA' },
]

const metrics = [
  { value: 4.8, label: 'Avg Engagement', suffix: '%' },
  { value: 320, label: 'Posts Published', suffix: '+' },
  { value: 50, label: 'Brand Collabs', suffix: '+' },
  { value: 12, label: 'Countries Reached', suffix: 'M+' },
]

function StatCard({ platform, inView }) {
  const { icon: Icon, label, followers, unit, color, bg } = platform
  const count = useCounter(followers, 1800, inView)
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.6 }}
      className="flex flex-col items-center p-8 bg-white border border-[#E8E8E4] hover:border-[#C4A265] hover:shadow-lg transition-all duration-300 group"
    >
      <div className="w-14 h-14 rounded-full flex items-center justify-center mb-4 transition-transform duration-300 group-hover:scale-110" style={{ background: bg }}>
        <Icon size={20} style={{ color }} />
      </div>
      <p className="font-display text-4xl font-semibold text-[#0D0D0D] mb-1">
        {count}<span className="text-[#C4A265]">{unit}</span>
      </p>
      <p className="text-xs tracking-[0.15em] uppercase text-[#6B6B6B]">{label}</p>
    </motion.div>
  )
}

export default function Stats() {
  const ref = useRef(null)
  const [inView, setInView] = useState(false)

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => { if (entry.isIntersecting) setInView(true) },
      { threshold: 0.3 }
    )
    if (ref.current) observer.observe(ref.current)
    return () => observer.disconnect()
  }, [])

  return (
    <section ref={ref} className="bg-[#FAF8F5] py-24 sm:py-32 px-6 sm:px-10">
      <div className="max-w-7xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7 }}
          className="text-center mb-16"
        >
          <span className="section-label">By the Numbers</span>
          <h2 className="heading-display text-[clamp(36px,5vw,60px)] text-[#0D0D0D] mt-4">
            Reach & <em className="font-light">Impact</em>
          </h2>
        </motion.div>

        {/* Platform grid */}
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-px bg-[#E8E8E4] border border-[#E8E8E4] mb-16">
          {platforms.map(p => (
            <StatCard key={p.label} platform={p} inView={inView} />
          ))}
        </div>

        {/* Metrics row */}
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-8 sm:gap-12 text-center">
          {metrics.map((m, i) => (
            <motion.div
              key={m.label}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: i * 0.1 }}
            >
              <p className="font-display text-5xl sm:text-6xl font-semibold text-[#0D0D0D]">
                {m.value}<span className="text-[#C4A265] text-3xl">{m.suffix}</span>
              </p>
              <p className="text-xs tracking-[0.12em] uppercase text-[#6B6B6B] mt-2">{m.label}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  )
}

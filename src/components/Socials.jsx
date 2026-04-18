import { motion } from 'framer-motion'
import { Instagram, Youtube, ExternalLink } from 'lucide-react'

function TikTokIcon({ size = 22 }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="currentColor">
      <path d="M19.59 6.69a4.83 4.83 0 0 1-3.77-4.25V2h-3.45v13.67a2.89 2.89 0 0 1-2.88 2.5 2.89 2.89 0 0 1-2.89-2.89 2.89 2.89 0 0 1 2.89-2.89c.28 0 .54.04.79.1V9.01a6.33 6.33 0 0 0-.79-.05 6.34 6.34 0 0 0-6.34 6.34 6.34 6.34 0 0 0 6.34 6.34 6.34 6.34 0 0 0 6.33-6.34V8.69a8.18 8.18 0 0 0 4.78 1.52V6.76a4.85 4.85 0 0 1-1.01-.07z" />
    </svg>
  )
}

function PinterestIcon({ size = 22 }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="currentColor">
      <path d="M12 0C5.373 0 0 5.373 0 12c0 5.084 3.163 9.426 7.627 11.174-.105-.949-.2-2.405.042-3.441.218-.937 1.407-5.965 1.407-5.965s-.359-.719-.359-1.782c0-1.668.967-2.914 2.171-2.914 1.023 0 1.518.769 1.518 1.69 0 1.029-.655 2.568-.994 3.995-.283 1.194.599 2.169 1.777 2.169 2.133 0 3.772-2.249 3.772-5.495 0-2.873-2.064-4.882-5.012-4.882-3.414 0-5.418 2.561-5.418 5.207 0 1.031.397 2.138.893 2.738a.36.36 0 0 1 .083.345l-.333 1.36c-.053.22-.174.267-.402.161-1.499-.698-2.436-2.889-2.436-4.649 0-3.785 2.75-7.262 7.929-7.262 4.163 0 7.398 2.967 7.398 6.931 0 4.136-2.607 7.464-6.227 7.464-1.216 0-2.359-.632-2.75-1.378l-.748 2.853c-.271 1.043-1.002 2.35-1.492 3.146C9.57 23.812 10.763 24 12 24c6.627 0 12-5.373 12-12S18.627 0 12 0z" />
    </svg>
  )
}

function XIcon({ size = 22 }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="currentColor">
      <path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z" />
    </svg>
  )
}

const platforms = [
  {
    name: 'Instagram',
    handle: '@sophialaurent',
    followers: '1.2M Followers',
    description: 'Daily fashion, beauty & lifestyle content. Behind-the-scenes moments and OOTD inspiration.',
    icon: Instagram,
    color: '#E1306C',
    gradient: 'from-[#833AB4] via-[#E1306C] to-[#FCAF45]',
    href: '#',
    bg: '#FFF0F5',
  },
  {
    name: 'TikTok',
    handle: '@sophialaurent',
    followers: '850K Followers',
    description: 'Get-ready-with-me videos, styling tips, travel vlogs, and viral fashion moments.',
    icon: TikTokIcon,
    color: '#000000',
    gradient: 'from-[#010101] via-[#EE1D52] to-[#69C9D0]',
    href: '#',
    bg: '#F5F5F5',
  },
  {
    name: 'YouTube',
    handle: 'Sophia Laurent',
    followers: '500K Subscribers',
    description: 'Long-form content: hauls, travel diaries, brand reviews and creator Q&As.',
    icon: Youtube,
    color: '#FF0000',
    gradient: 'from-[#FF0000] to-[#FF4444]',
    href: '#',
    bg: '#FFF5F5',
  },
  {
    name: 'Pinterest',
    handle: 'sophialaurent',
    followers: '320K Followers',
    description: 'Curated mood boards for fashion, interior design, travel, and creative inspiration.',
    icon: PinterestIcon,
    color: '#E60023',
    gradient: 'from-[#E60023] to-[#BD081C]',
    href: '#',
    bg: '#FFF0F0',
  },
  {
    name: 'X / Twitter',
    handle: '@sophialaurent',
    followers: '180K Followers',
    description: 'Real-time thoughts, industry commentary, and conversations with the community.',
    icon: XIcon,
    color: '#000000',
    gradient: 'from-[#000000] to-[#333]',
    href: '#',
    bg: '#F5F5F5',
  },
]

export default function Socials() {
  return (
    <section id="socials" className="bg-white py-24 sm:py-32 px-6 sm:px-10">
      <div className="max-w-7xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7 }}
          className="mb-14 sm:mb-20"
        >
          <span className="section-label">Find Me Online</span>
          <h2 className="heading-display text-[clamp(36px,5vw,60px)] text-[#0D0D0D] mt-4">
            Let's <em className="font-light">Connect</em>
          </h2>
        </motion.div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
          {platforms.map((p, i) => {
            const Icon = p.icon
            return (
              <motion.a
                key={p.name}
                href={p.href}
                target="_blank"
                rel="noopener noreferrer"
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: i * 0.08 }}
                className="group relative p-7 border border-[#E8E8E4] hover:border-transparent transition-all duration-400 overflow-hidden flex flex-col gap-4"
                style={{ '--hover-bg': p.bg }}
              >
                {/* Hover bg */}
                <div
                  className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-300"
                  style={{ background: p.bg }}
                />

                <div className="relative flex items-start justify-between">
                  <div
                    className="w-12 h-12 rounded-2xl flex items-center justify-center transition-transform duration-300 group-hover:scale-110"
                    style={{ background: p.bg }}
                  >
                    <Icon size={22} style={{ color: p.color }} />
                  </div>
                  <ExternalLink
                    size={14}
                    className="text-[#E8E8E4] group-hover:text-[#C4A265] transition-colors mt-1"
                  />
                </div>

                <div className="relative">
                  <p className="font-semibold text-[#0D0D0D] mb-0.5">{p.name}</p>
                  <p className="text-xs text-[#C4A265] tracking-wide mb-3">{p.handle} · {p.followers}</p>
                  <p className="text-sm text-[#6B6B6B] leading-relaxed">{p.description}</p>
                </div>
              </motion.a>
            )
          })}

          {/* CTA card */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: 0.4 }}
            className="p-7 bg-[#0D0D0D] flex flex-col justify-between gap-6"
          >
            <div>
              <p className="heading-display text-3xl font-semibold text-white leading-tight">
                Want to work<br />
                <em className="font-light text-[#C4A265]">together?</em>
              </p>
              <p className="text-sm text-white/50 mt-3 leading-relaxed">
                Open for brand partnerships, campaigns, and creative collaborations.
              </p>
            </div>
            <a href="#contact" className="btn-gold self-start">
              <span>Get In Touch</span>
            </a>
          </motion.div>
        </div>
      </div>
    </section>
  )
}

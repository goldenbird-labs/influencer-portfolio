import { Instagram, Youtube, Mail } from 'lucide-react'

function TikTokIcon({ size = 14 }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="currentColor">
      <path d="M19.59 6.69a4.83 4.83 0 0 1-3.77-4.25V2h-3.45v13.67a2.89 2.89 0 0 1-2.88 2.5 2.89 2.89 0 0 1-2.89-2.89 2.89 2.89 0 0 1 2.89-2.89c.28 0 .54.04.79.1V9.01a6.33 6.33 0 0 0-.79-.05 6.34 6.34 0 0 0-6.34 6.34 6.34 6.34 0 0 0 6.34 6.34 6.34 6.34 0 0 0 6.33-6.34V8.69a8.18 8.18 0 0 0 4.78 1.52V6.76a4.85 4.85 0 0 1-1.01-.07z" />
    </svg>
  )
}

const socials = [
  { icon: Instagram, href: '#', label: 'Instagram' },
  { icon: TikTokIcon, href: '#', label: 'TikTok' },
  { icon: Youtube, href: '#', label: 'YouTube' },
  { icon: Mail, href: 'mailto:hello@sophialaurent.com', label: 'Email' },
]

export default function Footer() {
  return (
    <footer className="bg-[#0D0D0D] text-white py-12 sm:py-16 px-6 sm:px-10">
      <div className="max-w-7xl mx-auto">
        <div className="flex flex-col sm:flex-row items-center justify-between gap-8">
          {/* Wordmark */}
          <div>
            <p className="font-display text-2xl font-semibold tracking-wide">
              SOPHIA <span className="text-[#C4A265]">LAURENT</span>
            </p>
            <p className="text-[#6B6B6B] text-xs tracking-[0.15em] uppercase mt-1">
              Fashion · Lifestyle · Beauty
            </p>
          </div>

          {/* Social icons */}
          <div className="flex items-center gap-4">
            {socials.map(({ icon: Icon, href, label }) => (
              <a
                key={label}
                href={href}
                target="_blank"
                rel="noopener noreferrer"
                aria-label={label}
                className="w-9 h-9 rounded-full border border-white/10 flex items-center justify-center text-white/50 hover:text-[#C4A265] hover:border-[#C4A265]/40 transition-all duration-300"
              >
                <Icon size={14} />
              </a>
            ))}
          </div>
        </div>

        {/* Divider */}
        <div className="my-8 border-t border-white/5" />

        <div className="flex flex-col sm:flex-row items-center justify-between gap-4 text-[#6B6B6B] text-xs">
          <p>© {new Date().getFullYear()} Sophia Laurent. All rights reserved.</p>
          <div className="flex gap-6">
            <a href="#" className="hover:text-[#C4A265] transition-colors">Privacy Policy</a>
            <a href="#" className="hover:text-[#C4A265] transition-colors">Terms</a>
            <a href="#contact" className="hover:text-[#C4A265] transition-colors">Contact</a>
          </div>
        </div>
      </div>
    </footer>
  )
}

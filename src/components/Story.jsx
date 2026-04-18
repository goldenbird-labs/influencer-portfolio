import { motion } from 'framer-motion'
import { ArrowRight } from 'lucide-react'

const fadeUp = (delay = 0) => ({
  initial: { opacity: 0, y: 30 },
  whileInView: { opacity: 1, y: 0 },
  viewport: { once: true },
  transition: { duration: 0.8, delay, ease: [0.22, 1, 0.36, 1] },
})

export default function Story() {
  return (
    <section id="story" className="bg-white py-24 sm:py-32 px-6 sm:px-10">
      <div className="max-w-7xl mx-auto">
        {/* Top row label */}
        <motion.div {...fadeUp()} className="flex items-center gap-4 mb-16 sm:mb-24">
          <span className="section-label">My Story</span>
          <span className="gold-line flex-1 max-w-[80px]" />
        </motion.div>

        <div className="grid lg:grid-cols-2 gap-12 lg:gap-24 items-center">
          {/* Image */}
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 1, ease: [0.22, 1, 0.36, 1] }}
            className="relative"
          >
            <div className="img-zoom aspect-[3/4]">
              <img
                src="https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=700&h=920&fit=crop&q=85"
                alt="Sophia's story"
                className="w-full h-full object-cover"
              />
            </div>

            {/* Decorative gold border offset */}
            <div
              className="absolute -bottom-5 -right-5 w-full h-full border border-[#C4A265]/30 pointer-events-none hidden sm:block"
              style={{ top: '20px', left: '20px', right: '-20px', bottom: '-20px', zIndex: -1 }}
            />

            {/* Years badge */}
            <div className="absolute -bottom-6 left-8 sm:left-auto sm:-right-8 bg-[#0D0D0D] text-white px-6 py-5">
              <p className="font-display text-4xl font-semibold leading-none">5+</p>
              <p className="text-[10px] tracking-[0.15em] uppercase text-[#C4A265] mt-1">Years Creating</p>
            </div>
          </motion.div>

          {/* Text */}
          <div className="pt-8 lg:pt-0">
            <motion.blockquote {...fadeUp(0.1)} className="mb-10">
              <p className="font-display text-[clamp(24px,3.5vw,38px)] font-light italic text-[#0D0D0D] leading-[1.35]">
                "I don't just create content — I craft experiences that make people feel something."
              </p>
            </motion.blockquote>

            <motion.div {...fadeUp(0.2)} className="space-y-5 text-[#6B6B6B] text-sm sm:text-base leading-relaxed mb-10">
              <p>
                Born and raised in Montreal, I moved to New York at 22 with nothing but a camera and a vision.
                What started as personal style documentation quickly grew into a community of over 2.5 million people
                who share my passion for authentic living.
              </p>
              <p>
                My content sits at the intersection of fashion, beauty, and mindful living — always rooted in
                genuine storytelling rather than perfected performance. I've collaborated with global names like
                Chanel, Dior, Revolve, and over 50 lifestyle brands.
              </p>
              <p>
                When I'm not shooting, I'm traveling, reading, or mentoring emerging creators on turning
                their passion into a career.
              </p>
            </motion.div>

            {/* Highlights */}
            <motion.div {...fadeUp(0.3)} className="grid grid-cols-2 gap-6 mb-10 border-t border-b border-[#E8E8E4] py-8">
              {[
                { label: 'Based In', value: 'New York, USA' },
                { label: 'Niche', value: 'Fashion & Lifestyle' },
                { label: 'Collabs', value: '50+ Brands' },
                { label: 'Languages', value: 'EN · FR · ES' },
              ].map(item => (
                <div key={item.label}>
                  <p className="text-[10px] tracking-[0.15em] uppercase text-[#C4A265] mb-1">{item.label}</p>
                  <p className="text-sm font-medium text-[#0D0D0D]">{item.value}</p>
                </div>
              ))}
            </motion.div>

            <motion.div {...fadeUp(0.4)}>
              <a href="#contact" className="btn-gold inline-flex">
                <span>Let's Collaborate</span>
                <ArrowRight size={14} />
              </a>
            </motion.div>
          </div>
        </div>
      </div>
    </section>
  )
}

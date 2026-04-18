import { motion } from 'framer-motion'

// Brand placeholders — replace with actual logos when available
const brands = [
  { name: 'CHANEL', style: 'font-display font-semibold text-xl tracking-[0.2em]' },
  { name: 'DIOR', style: 'font-display font-semibold text-xl tracking-[0.2em]' },
  { name: 'REVOLVE', style: 'font-sans font-semibold text-sm tracking-[0.3em]' },
  { name: 'SEPHORA', style: 'font-sans font-semibold text-sm tracking-[0.25em]' },
  { name: 'ZARA', style: 'font-display font-semibold text-xl tracking-[0.3em]' },
  { name: 'LOUIS VUITTON', style: 'font-display font-semibold text-lg tracking-[0.15em]' },
  { name: 'FENDI', style: 'font-display font-semibold text-xl tracking-[0.2em]' },
  { name: 'H&M', style: 'font-sans font-bold text-2xl tracking-[0.1em]' },
  { name: 'MANGO', style: 'font-sans font-semibold text-sm tracking-[0.3em]' },
  { name: 'AMAZON FASHION', style: 'font-sans font-semibold text-xs tracking-[0.2em]' },
]

// Duplicate for seamless scroll
const items = [...brands, ...brands]

const featured = [
  {
    brand: 'CHANEL',
    type: 'Brand Ambassador',
    year: '2024',
    img: 'https://images.unsplash.com/photo-1469334031218-e382a71b716b?w=400&h=300&fit=crop&q=80',
  },
  {
    brand: 'DIOR BEAUTY',
    type: 'Campaign Shoot',
    year: '2024',
    img: 'https://images.unsplash.com/photo-1522337360788-8b13dee7a37e?w=400&h=300&fit=crop&q=80',
  },
  {
    brand: 'REVOLVE',
    type: 'Collection Collab',
    year: '2023',
    img: 'https://images.unsplash.com/photo-1515886657613-9f3515b0c78f?w=400&h=300&fit=crop&q=80',
  },
]

export default function Collabs() {
  return (
    <section id="collabs" className="bg-[#FAF8F5] py-24 sm:py-32 overflow-hidden">
      <div className="max-w-7xl mx-auto px-6 sm:px-10 mb-16">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7 }}
          className="text-center"
        >
          <span className="section-label">Collaborations</span>
          <h2 className="heading-display text-[clamp(36px,5vw,60px)] text-[#0D0D0D] mt-4">
            Trusted by <em className="font-light">Leading Brands</em>
          </h2>
          <p className="text-[#6B6B6B] text-sm mt-4 max-w-md mx-auto leading-relaxed">
            Proud to have partnered with some of the world's most iconic fashion and lifestyle brands.
          </p>
        </motion.div>
      </div>

      {/* Featured collabs */}
      <div className="max-w-7xl mx-auto px-6 sm:px-10 mb-16">
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
          {featured.map((f, i) => (
            <motion.div
              key={f.brand}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: i * 0.1 }}
              className="relative img-zoom group overflow-hidden"
            >
              <img src={f.img} alt={f.brand} className="w-full h-52 object-cover" />
              <div className="absolute inset-0 bg-gradient-to-t from-[#0D0D0D]/80 via-transparent to-transparent" />
              <div className="absolute bottom-0 left-0 right-0 p-5">
                <p className="text-[#C4A265] text-[10px] tracking-[0.15em] uppercase mb-1">{f.type} · {f.year}</p>
                <p className="font-display text-xl font-semibold text-white tracking-wide">{f.brand}</p>
              </div>
            </motion.div>
          ))}
        </div>
      </div>

      {/* Marquee brand strip */}
      <div className="marquee-wrapper py-6">
        <div className="marquee-track">
          {items.map((brand, i) => (
            <div key={i} className="flex items-center gap-0 shrink-0">
              <span
                className={`px-10 text-[#0D0D0D]/40 hover:text-[#C4A265] transition-colors duration-300 cursor-default ${brand.style}`}
              >
                {brand.name}
              </span>
              <span className="text-[#C4A265]/30 text-lg">·</span>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}

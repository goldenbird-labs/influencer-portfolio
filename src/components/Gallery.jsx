import { motion } from 'framer-motion'
import { Instagram, ExternalLink } from 'lucide-react'

const photos = [
  {
    id: 1,
    src: 'https://images.unsplash.com/photo-1483985988355-763728e1935b?w=500&h=650&fit=crop&q=85',
    caption: 'SS Collection Drop',
    platform: 'Instagram',
    likes: '48.2K',
    span: 'row-span-2',
  },
  {
    id: 2,
    src: 'https://images.unsplash.com/photo-1558618666-fcd25c85cd64?w=500&h=400&fit=crop&q=85',
    caption: 'Paris Fashion Week',
    platform: 'Instagram',
    likes: '62.1K',
    span: '',
  },
  {
    id: 3,
    src: 'https://images.unsplash.com/photo-1502716119720-b23a93e5fe1b?w=500&h=400&fit=crop&q=85',
    caption: 'Morning Rituals',
    platform: 'TikTok',
    likes: '124K',
    span: '',
  },
  {
    id: 4,
    src: 'https://images.unsplash.com/photo-1496747611176-843222e1e57c?w=500&h=650&fit=crop&q=85',
    caption: 'Golden Hour Shoot',
    platform: 'Instagram',
    likes: '71.8K',
    span: 'row-span-2',
  },
  {
    id: 5,
    src: 'https://images.unsplash.com/photo-1490481651871-ab68de25d43d?w=500&h=400&fit=crop&q=85',
    caption: 'Summer Capsule',
    platform: 'Instagram',
    likes: '39.5K',
    span: '',
  },
  {
    id: 6,
    src: 'https://images.unsplash.com/photo-1581044777550-4cfa60707c03?w=500&h=400&fit=crop&q=85',
    caption: 'Brand Collab x Dior',
    platform: 'Instagram',
    likes: '95.3K',
    span: '',
  },
]

export default function Gallery() {
  return (
    <section id="gallery" className="bg-white py-24 sm:py-32 px-6 sm:px-10">
      <div className="max-w-7xl mx-auto">
        {/* Header */}
        <div className="flex items-end justify-between mb-12 sm:mb-16">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7 }}
          >
            <span className="section-label">Portfolio</span>
            <h2 className="heading-display text-[clamp(36px,5vw,60px)] text-[#0D0D0D] mt-3">
              Featured <em className="font-light">Work</em>
            </h2>
          </motion.div>

          <motion.a
            href="#"
            target="_blank"
            rel="noopener noreferrer"
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            transition={{ delay: 0.3 }}
            className="hidden sm:flex items-center gap-2 text-xs tracking-[0.12em] uppercase text-[#C4A265] hover:text-[#9E7A40] transition-colors"
          >
            <Instagram size={14} />
            Follow on Instagram
          </motion.a>
        </div>

        {/* Masonry grid */}
        <div className="grid grid-cols-2 lg:grid-cols-3 gap-3 sm:gap-4 auto-rows-[200px] sm:auto-rows-[260px]">
          {photos.map((photo, i) => (
            <motion.div
              key={photo.id}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: i * 0.08 }}
              className={`img-zoom relative group cursor-pointer ${photo.span}`}
            >
              <img
                src={photo.src}
                alt={photo.caption}
                className="w-full h-full object-cover"
              />
              {/* Hover overlay */}
              <div className="absolute inset-0 bg-[#0D0D0D]/60 opacity-0 group-hover:opacity-100 transition-opacity duration-400 flex flex-col items-center justify-center gap-3">
                <ExternalLink size={20} className="text-white" />
                <div className="text-center px-4">
                  <p className="text-white font-medium text-sm">{photo.caption}</p>
                  <p className="text-[#C4A265] text-xs mt-1">♥ {photo.likes}</p>
                </div>
              </div>

              {/* Platform badge */}
              <div className="absolute top-3 left-3 bg-white/90 backdrop-blur-sm px-2.5 py-1 text-[10px] font-medium tracking-wide text-[#0D0D0D] opacity-0 group-hover:opacity-100 transition-opacity">
                {photo.platform}
              </div>
            </motion.div>
          ))}
        </div>

        {/* View more */}
        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ delay: 0.4 }}
          className="text-center mt-12"
        >
          <a href="#" target="_blank" rel="noopener noreferrer" className="btn-gold inline-flex">
            <span>View Full Instagram</span>
            <ExternalLink size={13} />
          </a>
        </motion.div>
      </div>
    </section>
  )
}

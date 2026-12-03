import { useState } from 'react'
import { motion } from 'motion/react'
import { ZoomIn } from 'lucide-react'
import Lightbox from './Lightbox'
import { gallery as galleryData } from '../data/gallery'

export default function Gallery() {
  const [open, setOpen] = useState(false)
  const [idx, setIdx] = useState(0)

  const openAt = (i) => { setIdx(i); setOpen(true) }
  const next = () => setIdx((i) => (i + 1) % galleryData.length)
  const prev = () => setIdx((i) => (i - 1 + galleryData.length) % galleryData.length)

  return (
    <div>
      <div className="grid grid-cols-2 md:grid-cols-4 gap-3">
        {galleryData.map((img, i) => (
          <motion.button
            key={img.src}
            onClick={() => openAt(i)}
            whileHover={{ scale: 1.02 }}
            className="group relative aspect-video rounded-xl overflow-hidden border border-line bg-brand-50 cursor-zoom-in"
            aria-label={`Perbesar ${img.caption}`}
          >
            <img
              src={img.src}
              alt={img.alt}
              className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
              loading="lazy"
            />
            <div className="absolute inset-0 bg-brand-900/0 group-hover:bg-brand-900/40 transition-colors flex items-center justify-center">
              <ZoomIn className="text-white opacity-0 group-hover:opacity-100 transition-opacity" size={24} />
            </div>
            <div className="absolute inset-x-0 bottom-0 p-2 bg-gradient-to-t from-brand-900/80 to-transparent">
              <p className="text-[10px] text-white font-medium truncate">{img.caption}</p>
            </div>
          </motion.button>
        ))}
      </div>

      <Lightbox
        open={open}
        images={galleryData}
        index={idx}
        onClose={() => setOpen(false)}
        onNext={next}
        onPrev={prev}
      />
    </div>
  )
}
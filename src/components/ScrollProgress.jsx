import { motion, useScroll, useSpring, useReducedMotion } from 'motion/react'

export default function ScrollProgress() {
  const { scrollYProgress } = useScroll()
  const scaleX = useSpring(scrollYProgress, { stiffness: 120, damping: 30, mass: 0.2 })
  const reduce = useReducedMotion()
  if (reduce) return null
  return (
    <motion.div
      aria-hidden
      className="fixed top-0 inset-x-0 h-0.5 bg-brand-700 origin-left z-50"
      style={{ scaleX }}
    />
  )
}
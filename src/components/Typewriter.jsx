import { useEffect, useState } from 'react'
import { useReducedMotion } from 'motion/react'

export default function Typewriter({
  words = [],
  typeSpeed = 70,
  deleteSpeed = 40,
  holdTime = 1600,
  className = '',
}) {
  const reduce = useReducedMotion()
  const [index, setIndex] = useState(0)
  const [text, setText] = useState(words[0] || '')
  const [deleting, setDeleting] = useState(false)

  useEffect(() => {
    if (reduce || words.length < 2) return
    const current = words[index]
    let timeout
    if (!deleting && text === current) {
      timeout = setTimeout(() => setDeleting(true), holdTime)
    } else if (deleting && text === '') {
      setDeleting(false)
      setIndex((i) => (i + 1) % words.length)
    } else {
      timeout = setTimeout(() => {
        setText(current.slice(0, text.length + (deleting ? -1 : 1)))
      }, deleting ? deleteSpeed : typeSpeed)
    }
    return () => clearTimeout(timeout)
  }, [text, deleting, index, words, typeSpeed, deleteSpeed, holdTime, reduce])

  return (
    <span className={className}>
      {text}
      <span className="inline-block w-0.5 h-[1em] align-[-0.12em] bg-brand-500 animate-pulse ml-0.5" />
    </span>
  )
}
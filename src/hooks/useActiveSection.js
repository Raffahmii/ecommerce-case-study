import { useEffect, useState } from 'react'

/**
 * Scroll-spy: mengembalikan id section yang sedang berada di tengah layar.
 * `ids` HARUS array yang stabil (didefinisikan di luar komponen).
 * Section di halaman Home di-load lazy, jadi elemen dicari ulang
 * beberapa kali sampai ketemu.
 */
export function useActiveSection(ids, enabled = true) {
  const [active, setActive] = useState(ids[0])

  useEffect(() => {
    if (!enabled) return
    let observer
    let timer
    let tries = 0

    const attach = () => {
      const els = ids.map((id) => document.getElementById(id)).filter(Boolean)
      if (els.length < ids.length && tries++ < 20) {
        timer = setTimeout(attach, 100)
        return
      }
      observer = new IntersectionObserver(
        (entries) => {
          entries.forEach((e) => {
            if (e.isIntersecting) setActive(e.target.id)
          })
        },
        { rootMargin: '-40% 0px -50% 0px', threshold: 0 }
      )
      els.forEach((el) => observer.observe(el))
    }

    attach()
    return () => {
      clearTimeout(timer)
      observer?.disconnect()
    }
  }, [ids, enabled])

  return active
}

import { useEffect, useRef, useState } from 'react'

// Splits "25,000+" into { prefix: '', target: 25000, suffix: '+' } so any
// stat value (₹, +, %, plain number...) can drive the same count-up.
function parseValue(raw) {
  const match = String(raw).match(/^(\D*)([\d,]+)(.*)$/)
  if (!match) return { prefix: '', target: 0, suffix: String(raw) }
  const [, prefix, digits, suffix] = match
  return { prefix, target: Number(digits.replace(/,/g, '')), suffix }
}

const formatNumber = (n) => Math.round(n).toLocaleString('en-US')

export default function AnimatedCounter({ value, duration = 1800 }) {
  const { prefix, target, suffix } = parseValue(value)
  const [display, setDisplay] = useState(0)
  const elRef = useRef(null)
  const hasAnimated = useRef(false)

  useEffect(() => {
    const el = elRef.current
    if (!el) return

    const runAnimation = () => {
      const start = performance.now()
      const tick = (now) => {
        const progress = Math.min((now - start) / duration, 1)
        const eased = 1 - Math.pow(1 - progress, 3) // ease-out cubic
        setDisplay(target * eased)
        if (progress < 1) requestAnimationFrame(tick)
      }
      requestAnimationFrame(tick)
    }

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting && !hasAnimated.current) {
          hasAnimated.current = true
          runAnimation()
          observer.disconnect()
        }
      },
      { threshold: 0.4 },
    )
    observer.observe(el)
    return () => observer.disconnect()
  }, [target, duration])

  return (
    <span ref={elRef}>
      {prefix}
      {formatNumber(display)}
      {suffix}
    </span>
  )
}

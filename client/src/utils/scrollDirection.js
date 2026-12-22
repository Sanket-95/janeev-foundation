// Lightweight, single shared scroll-direction tracker. One passive scroll
// listener for the whole app instead of one per component — components
// just call getScrollDirection() at the moment they need it (e.g. inside
// an IntersectionObserver callback), no subscriptions needed.
let lastY = typeof window !== 'undefined' ? window.scrollY : 0
let direction = 'down'
let ticking = false

function update() {
  const y = window.scrollY
  if (y > lastY) direction = 'down'
  else if (y < lastY) direction = 'up'
  lastY = y
  ticking = false
}

if (typeof window !== 'undefined') {
  window.addEventListener(
    'scroll',
    () => {
      if (!ticking) {
        requestAnimationFrame(update)
        ticking = true
      }
    },
    { passive: true },
  )
}

export const getScrollDirection = () => direction

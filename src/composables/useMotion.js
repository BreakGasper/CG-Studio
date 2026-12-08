// Movimiento de la página: scroll suave (Lenis, solo escritorio), barra de progreso y entrada del hero (GSAP).
// Todo respeta "reducir movimiento" y se carga después del primer pintado.
import Lenis from 'lenis'
import { gsap } from 'gsap'
import { MOBILE_QUERY } from './useUi'

let lenis = null
const reduced = () => matchMedia('(prefers-reduced-motion:reduce)').matches

// Lleva a un elemento con el mismo scroll suave de Lenis (o nativo si Lenis no está activo).
export function smoothTo(el, opts = {}) {
  if (lenis) lenis.scrollTo(el, { offset: -8, duration: 1.1, ...opts })
  else el.scrollIntoView({ behavior: reduced() ? 'auto' : 'smooth', block: 'start' })
}

function progressBar() {
  const bar = document.createElement('div')
  bar.className = 'scroll-progress'
  bar.setAttribute('aria-hidden', 'true')
  document.body.appendChild(bar)
  let ticking = false
  const update = () => {
    ticking = false
    const max = document.documentElement.scrollHeight - innerHeight
    bar.style.transform = `scaleX(${max > 0 ? Math.min(1, scrollY / max) : 0})`
  }
  addEventListener('scroll', () => { if (!ticking) { ticking = true; requestAnimationFrame(update) } }, { passive: true })
  update()
}

function heroEntrance() {
  const targets = ['.hero .hav', '.hero h1', '.hero .sub','.hero .hcta','.hero .frame', '.hero .hstats > div', '.top-meta, .topbar']
    .flatMap((s) => [...document.querySelectorAll(s)])
  if (!targets.length) return
  gsap.from(targets, { opacity: 0, y: 26, duration: 0.9, ease: 'power3.out', stagger: 0.09, clearProps: 'transform,opacity' })
}

// El hero espera a las tipografías para no "saltar" al cambiar de fuente (CLS); máximo 1.8 s.
const fontsReady = () => (document.fonts?.ready ?? Promise.resolve()).then(() => document.documentElement.classList.remove('fonts-wait'))

export function setupMotion() {
  if (reduced()) { fontsReady(); return }
  fontsReady().then(heroEntrance)
  progressBar()
  if (!matchMedia(MOBILE_QUERY).matches) {
    lenis = new Lenis({ lerp: 0.12, wheelMultiplier: 0.95, anchors: false })
    document.documentElement.classList.add('lenis')
    gsap.ticker.add((t) => lenis.raf(t * 1000))
    gsap.ticker.lagSmoothing(0)
  }
}

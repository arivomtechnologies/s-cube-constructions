import { createContext, useContext, useEffect, useRef, useState, type ReactNode } from 'react'
import { animate, motion, useInView, useScroll, useTransform, type MotionValue } from 'framer-motion'
import Lenis from 'lenis'

export const easeOut = [0.22, 1, 0.36, 1] as const
export const entry = { once: true, amount: 0.18 } as const
export const focusReveal = 'focus-within:opacity-100! focus-within:transform-none!'
const getPreferences = () => ({
  reduced: window.matchMedia('(prefers-reduced-motion: reduce)').matches,
  compact: window.matchMedia('(max-width: 767px), (pointer: coarse)').matches,
})
const MotionPreferences = createContext({ reduced: false, compact: false })
export const useMotionPreferences = () => useContext(MotionPreferences)

export function ScrollMotion({ children }: { children: ReactNode }) {
  const [preferences, setPreferences] = useState(getPreferences)
  useEffect(() => {
    const queries = [window.matchMedia('(prefers-reduced-motion: reduce)'), window.matchMedia('(max-width: 767px), (pointer: coarse)')]
    const update = () => setPreferences(getPreferences())
    queries.forEach(query => query.addEventListener('change', update))
    return () => queries.forEach(query => query.removeEventListener('change', update))
  }, [])

  useEffect(() => {
    if (preferences.reduced || preferences.compact) return
    const lenis = new Lenis({ autoRaf: true, lerp: 0.1, smoothWheel: true, stopInertiaOnNavigate: true })
    function onAnchor(event: MouseEvent) {
      if (event.defaultPrevented || event.button !== 0 || event.metaKey || event.ctrlKey || event.altKey || event.shiftKey) return
      const link = event.target instanceof Element ? event.target.closest<HTMLAnchorElement>('a[href^="#"]') : null
      const hash = link?.getAttribute('href')
      if (!hash || hash === '#main') return
      const target = document.getElementById(hash.slice(1))
      if (!target) return
      event.preventDefault()
      if (window.location.hash !== hash) window.history.pushState(null, '', hash)
      const margin = parseFloat(getComputedStyle(target).scrollMarginTop) || 0
      if (event.detail === 0) {
        target.focus({ preventScroll: true })
      }
      lenis.scrollTo(target.getBoundingClientRect().top + window.scrollY - margin)
    }
    document.addEventListener('click', onAnchor)
    return () => {
      document.removeEventListener('click', onAnchor)
      lenis.destroy()
    }
  }, [preferences.reduced, preferences.compact])
  return <MotionPreferences.Provider value={preferences}>{children}</MotionPreferences.Provider>
}

export function useReveal(delay = 0, side: 'up' | 'left' | 'right' | 'scale' = 'up') {
  const { reduced, compact } = useMotionPreferences()
  const offset = compact ? 12 : 27
  return {
    initial: reduced ? false as const : { opacity: 0, x: compact ? 0 : side === 'left' ? -32 : side === 'right' ? 32 : 0, y: side === 'up' || compact ? offset : 0, scale: side === 'scale' ? .96 : 1 },
    animate: reduced ? { opacity: 1, x: 0, y: 0, scale: 1 } : undefined,
    whileInView: { opacity: 1, x: 0, y: 0, scale: 1 },
    viewport: entry,
    transition: { duration: reduced ? 0 : compact ? .6 : .74, delay: reduced ? 0 : delay * (compact ? .55 : 1), ease: easeOut },
  }
}

export function Reveal({ children, className = '', delay = 0, side = 'up' }: {
  children: ReactNode; className?: string; delay?: number; side?: 'up' | 'left' | 'right' | 'scale'
}) {
  const props = useReveal(delay, side)
  return <motion.div className={`${focusReveal} ${className}`} {...props}>{children}</motion.div>
}

export function Words({ text, instant = false, delay = 0 }: { text: string; instant?: boolean; delay?: number }) {
  const { reduced, compact } = useMotionPreferences()
  return <><span className="sr-only">{text}</span><span aria-hidden="true">{text.split(' ').map((word, i) => <span key={i}>{i > 0 ? ' ' : ''}<motion.span
    className="inline-block"
    initial={reduced ? false : { y: compact ? 10 : 21, opacity: 0 }}
    {...(instant || reduced ? { animate: { y: 0, opacity: 1 } } : { whileInView: { y: 0, opacity: 1 }, viewport: entry })}
    transition={{ duration: reduced ? 0 : .7, delay: reduced ? 0 : (delay + i * .065) * (compact ? .6 : 1), ease: easeOut }}
  >{word}</motion.span></span>)}</span></>
}

export function DrawLine({ className = '', delay = 0 }: { className?: string; delay?: number }) {
  const { reduced } = useMotionPreferences()
  return <motion.span aria-hidden="true" className={`block h-px origin-center bg-gold ${className}`} initial={reduced ? false : { scaleX: 0 }} animate={reduced ? { scaleX: 1 } : undefined} whileInView={{ scaleX: 1 }} viewport={entry} transition={{ duration: reduced ? 0 : .8, delay: reduced ? 0 : delay, ease: easeOut }} />
}

export function Curtain({ className = '', delay = 0 }: { className?: string; delay?: number }) {
  const { reduced, compact } = useMotionPreferences()
  if (reduced) return null
  return <motion.span aria-hidden="true" className={`pointer-events-none absolute inset-0 z-10 origin-right bg-emerald ${className}`} initial={{ scaleX: 1, opacity: 1 }} whileInView={{ scaleX: 0, opacity: .85 }} viewport={entry} transition={{ duration: compact ? .6 : .85, delay, ease: easeOut }} />
}

export function Count({ value, suffix = '' }: { value: number; suffix?: string }) {
  const { reduced } = useMotionPreferences()
  const ref = useRef<HTMLSpanElement>(null)
  const visible = useInView(ref, { once: true })
  useEffect(() => {
    const el = ref.current
    if (!el || reduced || !visible) return
    const control = animate(0, value, { duration: .88, ease: easeOut, onUpdate: amount => { el.textContent = `${Math.round(amount)}${suffix}` } })
    return () => { control.stop(); el.textContent = `${value}${suffix}` }
  }, [reduced, visible, value, suffix])
  return <><span className="sr-only">{value}{suffix}</span><span ref={ref} aria-hidden="true" className="tabular-nums">{value}{suffix}</span></>
}

export function Blueprint({ dark = false, className = '' }: { dark?: boolean; className?: string }) {
  const ref = useRef<HTMLDivElement>(null)
  const { reduced, compact } = useMotionPreferences()
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start end', 'end start'] })
  const y = useTransform(scrollYProgress, [0, 1], [24, -42])
  const x = useTransform(scrollYProgress, [0, 1], [26, -20])
  return <div ref={ref} aria-hidden="true" className={`pointer-events-none absolute inset-0 -z-10 overflow-hidden ${className}`}>
    <motion.div style={reduced || compact ? undefined : { y, x }} className={`absolute inset-y-0 right-0 flex w-[min(100%,610px)] items-center justify-end ${dark ? 'text-[#e1bd66]/22' : 'text-forest/17'}`}>
      <svg viewBox="0 0 560 300" fill="none" stroke="currentColor" strokeWidth="1" className="h-auto w-full">
        <path strokeDasharray="3 6" d="M8 256h544M8 217h544M8 168h544M8 109h544M8 63h544M95 13v274M183 13v274M268 13v274M370 13v274M475 13v274" />
        <path d="M32 254h511M95 254V147l92-37 147 29v115M95 147l146 33 93-41M241 180v74M117 254v-83l101 24v59M132 254v-65m27 65v-60m26 60v-53M187 110V71l91-37 198 34v186M187 71l195 37 94-40M382 108v146M211 87v26m25-21v25m26-20v26m26-20v24m26-19v25m26-20v25M398 115v106l57-22V94Zm19-8v107m18-115v107m-37-57 57-24m-57 48 57-24m-57 48 57-24M276 188v66m24-78v78m23-87v87m152-78 33 13v65M30 266h510m-453 7h397" />
        <path d="M89 241v-92m-5 3 10-4m-10 96 10-4m379 24v13m-85-13v13m0-7h85" />
      </svg>
    </motion.div>
  </div>
}

export function ScrollSwoosh({ className = '' }: { className?: string }) {
  const ref = useRef<HTMLDivElement>(null)
  const { reduced, compact } = useMotionPreferences()
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start end', 'end start'] })
  const x = useTransform(scrollYProgress, [0, 1], [-32, 32])
  return <div ref={ref} aria-hidden="true" className={`pointer-events-none absolute inset-x-0 -bottom-px overflow-hidden ${className}`}>
    <motion.svg viewBox="0 0 1440 42" preserveAspectRatio="none" className="block h-6 w-[calc(100%+64px)] -ml-8 sm:h-10" style={reduced || compact ? undefined : { x }}>
      <path d="M0 32C300 46 420 7 715 15s414 24 725-11" fill="none" stroke="currentColor" strokeWidth="1" />
      <path d="M0 37C300 50 430 14 715 21s414 22 725-11" fill="none" stroke="currentColor" strokeOpacity=".37" />
    </motion.svg>
  </div>
}

export function Milestone({ progress, index, total, className = '' }: { progress: MotionValue<number>; index: number; total: number; className?: string }) {
  const { reduced } = useMotionPreferences()
  const stop = index / total
  const scaleX = useTransform(progress, [stop, (index + 1) / total], [0, 1])
  const opacity = useTransform(progress, [Math.max(0, stop - .065), stop + .045], [0, 1])
  return <span aria-hidden="true" className={`pointer-events-none absolute inset-x-0 top-0 h-px bg-gold/65 ${className}`}>
    <motion.span className="absolute inset-0 origin-left bg-forest" style={{ scaleX: reduced ? 1 : scaleX }} />
    <motion.span className="absolute -top-1 left-0 size-2.5 rounded-full bg-lime shadow-[0_0_13px_#3ddc63]" style={{ opacity: reduced ? 1 : opacity }} />
  </span>
}

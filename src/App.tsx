import { useEffect, useRef, useState, type FormEvent, type ReactNode } from 'react'
import { animate, AnimatePresence, motion, MotionConfig, useInView, useMotionValueEvent, useScroll, useTransform } from 'framer-motion'
import {
  ArrowDown, ArrowDownRight, ArrowLeft, ArrowRight, ArrowUp, ArrowUpRight, Building2, Check,
  ChevronLeft, ChevronRight, Compass, Headphones,
  Mail, MapPin, Menu, Pause, Phone, Play, Plus, Quote, ShieldCheck, X,
} from 'lucide-react'
import { about, contact, faqs, hero, nav, process, reasons, services, testimonials, values } from './data/content.js'
import { aboutImage, comparison, heroSlides, logo, projects } from './data/media.js'
import { Blueprint, Count, Curtain, DrawLine, easeOut, entry, focusReveal, Milestone, Reveal, ScrollMotion, ScrollSwoosh, useMotionPreferences, useReveal, Words } from './scroll-motion'

const wrap = 'mx-auto w-full max-w-[1328px] px-5 sm:px-9 lg:px-14'
const spacing = 'py-18 md:py-26 lg:py-30'
const button = 'inline-flex min-h-12 items-center justify-center gap-3 px-5 py-3 text-sm font-semibold transition-colors sm:px-6'
const goldButton = `${button} bg-gold text-night hover:bg-[#e0bd69]`
const greenButton = `${button} bg-emerald text-white hover:bg-forest`
const iconButton = 'grid size-11 shrink-0 cursor-pointer place-items-center rounded-full border transition-colors'
const tel = (phone: string) => `tel:+91${phone}`
const whatsApp = `https://wa.me/91${contact.phones[0]}?text=${encodeURIComponent('Hello S Cube Constructions, I’d like to discuss a project.')}`
const number = (index: number) => String(index).padStart(2, '0')

function WhatsApp({ size = 21 }: { size?: number }) {
  return <svg aria-hidden="true" width={size} height={size} viewBox="0 0 24 24" fill="currentColor"><path d="M12.03 2a9.83 9.83 0 0 0-8.5 14.79L2.1 22l5.33-1.4A9.9 9.9 0 1 0 12.03 2Zm0 18.1a8.2 8.2 0 0 1-4.18-1.14l-.3-.18-3.16.83.84-3.08-.2-.31a8.24 8.24 0 1 1 7 3.88Zm4.52-6.16c-.25-.13-1.46-.72-1.68-.8-.23-.08-.4-.13-.57.12-.16.25-.63.8-.78.97-.14.16-.29.19-.54.06a6.59 6.59 0 0 1-1.98-1.22 7.4 7.4 0 0 1-1.37-1.71c-.14-.25 0-.38.11-.5.11-.11.25-.29.38-.43.12-.14.16-.25.25-.41.08-.17.04-.31-.03-.44-.06-.12-.55-1.34-.76-1.84-.2-.48-.4-.41-.55-.41h-.48c-.16 0-.43.06-.66.31-.22.25-.86.84-.86 2.06 0 1.21.88 2.38 1 2.55.13.16 1.74 2.65 4.2 3.72.59.25 1.05.4 1.4.52.6.19 1.13.16 1.55.1.47-.07 1.46-.6 1.67-1.18.2-.58.2-1.07.14-1.17-.06-.1-.22-.16-.47-.29Z" /></svg>
}

function Image({ src, alt, className = '', eager = false }: { src: string; alt: string; className?: string; eager?: boolean }) {
  const [failed, setFailed] = useState(false)
  if (failed) return <div role="img" aria-label={alt || 'Image unavailable'} className={`${className} grid place-items-center bg-forest p-5 text-center text-sm text-white`}><span><Building2 className="mx-auto mb-2" />Image unavailable</span></div>
  return <img src={src} alt={alt} loading={eager ? 'eager' : 'lazy'} decoding="async" className={className} onError={() => setFailed(true)} />
}

function Brand({ footer = false }: { footer?: boolean }) {
  return <a href="#home" className="inline-flex min-h-14 shrink-0 items-center gap-3 text-cream" aria-label="S Cube Constructions home">
    <Image src={logo} alt="Original S Cube Constructions logo" eager className={`${footer ? 'size-16' : 'size-12'} shrink-0 object-contain`} />
    <span><span className="block font-display text-[27px] leading-none font-bold whitespace-nowrap">S Cube</span><span className="mt-0.5 block text-xs leading-none font-semibold tracking-[.15em] uppercase">Constructions</span></span>
  </a>
}

function Eyebrow({ children, light = false }: { children: ReactNode; light?: boolean }) {
  return <p className={`flex items-center gap-3 text-sm font-semibold tracking-[.19em] uppercase ${light ? 'text-[#e1bd66]' : 'text-forest'}`}><DrawLine className="w-7 shrink-0" />{children}</p>
}

function Heading({ label, title, accent, light = false }: { label: string; title: string; accent?: string; light?: boolean }) {
  return <div>
    <Eyebrow light={light}>{label}</Eyebrow>
    <h2 className={`mt-4 font-display text-[clamp(2.65rem,5.1vw,4.9rem)] leading-[.94] font-semibold tracking-[-.045em] ${light ? 'text-cream' : 'text-ink'}`}>
      <Words text={title} />{accent && <> <em className={`font-medium ${light ? 'text-[#e1bd66]' : 'text-forest'}`}><Words text={accent} delay={title.split(' ').length * .065} /></em></>}
    </h2>
  </div>
}

function Header() {
  const [menu, setMenu] = useState(false)
  const [current, setCurrent] = useState('home')
  const [compactNav, setCompactNav] = useState(false)
  const { reduced } = useMotionPreferences()
  const { scrollY, scrollYProgress } = useScroll()
  const topOpacity = useTransform(scrollY, [0, 49], [1, 0])
  useMotionValueEvent(scrollY, 'change', y => setCompactNav(y > 63))
  useEffect(() => {
    function update() {
      const section = [...nav].reverse().find(item => {
        const element = document.getElementById(item.id)
        return element && element.getBoundingClientRect().top <= 130
      })
      setCurrent(section?.id ?? 'home')
    }
    window.addEventListener('scroll', update, { passive: true })
    update()
    return () => window.removeEventListener('scroll', update)
  }, [])
  return <>
    {!reduced && <motion.div aria-hidden="true" style={{ scaleX: scrollYProgress }} className="pointer-events-none fixed inset-x-0 top-0 z-50 h-[3px] origin-left bg-lime" />}
    <motion.div id="home" tabIndex={-1} style={reduced ? undefined : { opacity: topOpacity }} className="bg-forest text-cream focus-within:opacity-100!">
      <div className={`${wrap} flex min-h-11 items-center justify-between gap-x-5 gap-y-0 max-sm:flex-wrap`}>
        <a href={tel(contact.phones[0])} className="inline-flex min-h-11 items-center gap-2 text-sm hover:text-[#f2d995]"><Phone size={14} className="text-[#f2d995]" /> +91 {contact.phones[0]}</a>
        <a href={`mailto:${contact.email}`} className="inline-flex min-h-11 items-center gap-2 text-sm hover:text-[#f2d995] sm:mr-auto"><Mail size={15} className="text-[#f2d995]" /> {contact.email}</a>
        <span className="hidden items-center gap-2.5 text-sm font-medium tracking-[.04em] md:flex"><span className="size-1.5 rounded-full bg-lime" /> {contact.tagline}</span>
      </div>
    </motion.div>
    <header className="sticky top-0 z-40 isolate h-[76px] text-cream" onKeyDown={event => { if (event.key === 'Escape' && menu) { setMenu(false); document.getElementById('menu-toggle')?.focus() } }}>
      <motion.div aria-hidden="true" className="pointer-events-none absolute inset-0 -z-10 origin-top border-b border-white/12 bg-night" initial={false} animate={{ scaleY: compactNav ? .85 : 1, opacity: compactNav ? 0 : 1 }} transition={{ duration: reduced ? 0 : .32, ease: easeOut }} />
      <motion.div aria-hidden="true" className="pointer-events-none absolute inset-x-0 top-0 -z-10 h-16 border-b border-white/18 bg-night/93 backdrop-blur-md" initial={false} animate={{ opacity: compactNav ? 1 : 0 }} transition={{ duration: reduced ? 0 : .32 }} />
      <motion.div initial={false} animate={{ y: compactNav ? -6 : 0 }} transition={{ duration: reduced ? 0 : .32, ease: easeOut }} className={`${wrap} flex min-h-[76px] items-center justify-between gap-5`}>
        <Brand />
        <nav aria-label="Main navigation" className="hidden items-center gap-5 lg:flex xl:gap-8">
          {nav.map(item => <a key={item.id} href={`#${item.id}`} aria-current={current === item.id ? 'location' : undefined} className={`relative inline-flex min-h-12 items-center text-sm font-medium hover:text-[#e8c874] ${current === item.id ? 'text-[#e8c874] after:absolute after:inset-x-0 after:bottom-1 after:h-px after:bg-gold' : ''}`}>{item.label}</a>)}
        </nav>
        <a href="#contact" className={`${goldButton} hidden lg:inline-flex`}>Get a Quote <ArrowUpRight size={17} /></a>
        <button id="menu-toggle" type="button" aria-expanded={menu} aria-controls="mobile-menu" aria-label={menu ? 'Close menu' : 'Open menu'} onClick={() => setMenu(!menu)} className={`${iconButton} border-white/35 hover:bg-forest lg:hidden`}>{menu ? <X size={22} /> : <Menu size={22} />}</button>
      </motion.div>
      <nav id="mobile-menu" aria-label="Mobile navigation" hidden={!menu} className={`absolute inset-x-0 ${compactNav ? 'top-16' : 'top-full'} border-t border-white/15 bg-night shadow-xl lg:hidden`}>
        <div className={`${wrap} grid py-3`}>
          {nav.map(item => <a key={item.id} href={`#${item.id}`} onClick={() => setMenu(false)} aria-current={current === item.id ? 'location' : undefined} className="flex min-h-11 items-center justify-between border-b border-white/15 text-sm hover:text-[#e8c874]">{item.label} <ArrowUpRight size={14} /></a>)}
          <a href="#contact" onClick={() => setMenu(false)} className={`${goldButton} mt-4 justify-self-start`}>Get a Quote <ArrowUpRight size={17} /></a>
        </div>
      </nav>
    </header>
  </>
}

function Preloader() {
  const [visible, setVisible] = useState(true)
  const { reduced } = useMotionPreferences()
  useEffect(() => {
    if (reduced) return
    const timeout = window.setTimeout(() => setVisible(false), 430)
    return () => window.clearTimeout(timeout)
  }, [reduced])
  return <AnimatePresence>{visible && !reduced && <motion.div aria-hidden="true" className="pointer-events-none fixed inset-0 z-60 grid place-items-center bg-night text-cream" exit={{ opacity: 0 }} transition={{ duration: .28 }}>
    <div className="grid justify-items-center gap-4"><Image src={logo} alt="" eager className="size-24 object-contain" /><p className="text-sm tracking-[.2em] uppercase">{contact.tagline}</p><div className="h-0.5 w-32 bg-white/20"><motion.div className="h-full origin-left bg-gold" initial={{ scaleX: 0 }} animate={{ scaleX: 1 }} transition={{ duration: .42 }} /></div></div>
  </motion.div>}</AnimatePresence>
}

function Hero() {
  const [index, setIndex] = useState(0)
  const [playing, setPlaying] = useState(true)
  const [hovering, setHovering] = useState(false)
  const [focused, setFocused] = useState(false)
  const { reduced, compact } = useMotionPreferences()
  const scene = useRef<HTMLElement>(null)
  const { scrollYProgress } = useScroll({ target: scene, offset: ['start start', 'end start'] })
  const heroImageY = useTransform(scrollYProgress, [0, 1], [0, 105])
  const heroTextY = useTransform(scrollYProgress, [0, .72], [0, -66])
  const heroTextOpacity = useTransform(scrollYProgress, [0, .24, .76], [1, 1, 0])
  const touchStart = useRef<number | null>(null)
  const video = useRef<HTMLVideoElement>(null)
  const slide = heroSlides[index]
  const [kicker, title, accent, description] = hero[index]
  const active = playing && !reduced && !hovering && !focused
  const move = (direction: number) => setIndex(prev => (prev + direction + heroSlides.length) % heroSlides.length)
  useEffect(() => {
    if (!active) return
    const timer = window.setTimeout(() => setIndex(prev => (prev + 1) % heroSlides.length), 6000)
    return () => window.clearTimeout(timer)
  }, [active, index])
  useEffect(() => {
    if (!video.current) return
    if (playing && !reduced) void video.current.play().catch(() => {})
    else video.current.pause()
  }, [index, playing, reduced])
  return <section ref={scene} aria-label="Featured construction work" aria-roledescription="carousel"
    onMouseEnter={() => setHovering(true)} onMouseLeave={() => setHovering(false)}
    onFocusCapture={() => setFocused(true)} onBlurCapture={event => { if (!event.currentTarget.contains(event.relatedTarget)) setFocused(false) }}
    onTouchStart={event => { touchStart.current = event.touches[0].clientX }} onTouchEnd={event => {
      if (touchStart.current === null) return
      const difference = touchStart.current - event.changedTouches[0].clientX
      if (Math.abs(difference) > 55) move(difference > 0 ? 1 : -1)
      touchStart.current = null
    }}
    className="relative isolate flex min-h-[max(38rem,calc(100svh-120px))] flex-col justify-center overflow-hidden bg-night text-cream">
    <motion.div className="absolute -inset-y-[9%] inset-x-0 -z-20" style={reduced || compact ? undefined : { y: heroImageY }}>
    <AnimatePresence initial={false}>
      <motion.div key={index} className="absolute inset-0 -z-20" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} transition={{ duration: reduced ? 0 : .7 }}>
        <Image key={slide.image} src={slide.image} alt={slide.alt} eager className="absolute inset-0 size-full object-cover object-[60%_center]" />
        {slide.video && !reduced && <video ref={video} muted playsInline loop poster={slide.image} src={slide.video} aria-hidden="true" className="absolute inset-0 size-full object-cover object-[60%_center]" onError={event => { event.currentTarget.hidden = true }} />}
      </motion.div>
    </AnimatePresence>
    </motion.div>
    <div className="absolute inset-0 -z-10 bg-[linear-gradient(90deg,rgba(5,27,20,.93)_0%,rgba(5,27,20,.70)_38%,rgba(5,27,20,.20)_76%),linear-gradient(0deg,rgba(5,27,20,.8),transparent_34%)]" />
    <motion.div style={reduced || compact ? undefined : { y: heroTextY, opacity: heroTextOpacity }} className={`${wrap} ${focusReveal} pt-19 pb-38 sm:pt-22 sm:pb-30`}>
      <AnimatePresence mode="wait" initial={false}>
        <motion.div key={index} initial={{ opacity: 0, y: reduced ? 0 : 12 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0 }} transition={{ duration: reduced ? 0 : .24 }}>
          <p className="inline-flex items-center gap-3 border border-[#e1bd66]/50 bg-night/65 px-3.5 py-2 text-sm font-semibold tracking-[.16em] text-[#f2d995] uppercase"><span className="h-px w-5 bg-gold" />{kicker}</p>
          <h1 className="mt-6 font-display text-[clamp(3.6rem,8.5vw,7.9rem)] leading-[.90] font-semibold tracking-[-.05em]"><Words text={title} instant /><span className="mt-1 block font-medium text-[#e1bd66] italic"><Words text={accent} instant delay={.15} /></span></h1>
          <p className="mt-7 max-w-[31rem] text-base leading-[1.75] text-cream sm:text-lg">{description}</p>
        </motion.div>
      </AnimatePresence>
      <div className="mt-8 flex flex-wrap gap-3.5">
        <a href="#projects" className={goldButton}>Explore Our Work <ArrowUpRight size={17} /></a>
        <a href="#contact" className={`${button} border border-cream/60 bg-night/45 text-cream hover:bg-emerald`}>Get a Free Quote <ArrowRight size={16} /></a>
      </div>
      <dl className="mt-6 flex max-w-lg flex-wrap gap-x-5 gap-y-3 border-t border-gold/55 pt-3 sm:mt-7 sm:gap-x-8">
        {[[services.length, '', 'Services'], [process.length, '', 'Build stages'], [24, '/7', 'Support']].map(([count, suffix, label]) => <div key={label} className="flex items-baseline gap-2">
          <dt className="order-2 text-sm font-medium text-cream">{label}</dt><dd className="font-display text-[30px] leading-none font-semibold text-[#f2d995]"><Count value={Number(count)} suffix={String(suffix)} /></dd>
        </div>)}
      </dl>
    </motion.div>
    <div className={`${wrap} absolute inset-x-0 bottom-0 flex min-h-[76px] flex-wrap items-center justify-between gap-2 border-t border-white/20 py-2 sm:flex-nowrap`}>
      <a href="#about" className="hidden min-h-11 items-center gap-3 text-sm font-semibold tracking-[.12em] uppercase hover:text-[#e1bd66] sm:inline-flex"><ArrowDown size={17} className="text-[#e1bd66]" /> Scroll to explore</a>
      <div className="flex min-w-0 items-center gap-1 sm:ml-auto sm:gap-2" aria-label="Slide selection">
        {heroSlides.map((entry, i) => <button key={i} type="button" onClick={() => setIndex(i)} aria-label={`Show slide ${i + 1}${entry.video ? ', video' : ''}`} aria-current={index === i ? 'true' : undefined} className="group grid h-11 w-11 cursor-pointer place-items-center max-[390px]:w-9"><span className={`h-0.5 rounded-full transition-all ${index === i ? 'w-8 bg-gold' : 'w-4 bg-white/65 group-hover:bg-white'}`} /></button>)}
      </div>
      <div className="flex items-center gap-1.5 sm:ml-5 sm:gap-2">
        <span className="mr-2 hidden text-sm font-medium tabular-nums md:inline"><span className="text-[#edce81]">{number(index + 1)}</span> / {number(heroSlides.length)}</span>
        <button type="button" className={`${iconButton} border-white/40 hover:bg-forest`} onClick={() => move(-1)} aria-label="Previous slide"><ChevronLeft size={19} /></button>
        <button type="button" className={`${iconButton} border-white/40 hover:bg-forest`} onClick={() => move(1)} aria-label="Next slide"><ChevronRight size={19} /></button>
        {!reduced && <button type="button" className={`${iconButton} border-white/40 hover:bg-forest`} onClick={() => setPlaying(!playing)} aria-label={playing ? 'Pause slideshow' : 'Play slideshow'}>{playing ? <Pause size={16} /> : <Play size={16} />}</button>}
      </div>
    </div>
  </section>
}

function About() {
  const icons = [ShieldCheck, Compass, Headphones]
  const collage = useRef<HTMLDivElement>(null)
  const { reduced, compact } = useMotionPreferences()
  const { scrollYProgress } = useScroll({ target: collage, offset: ['start end', 'end start'] })
  const photoY = useTransform(scrollYProgress, [0, 1], [-28, 28])
  const badgeY = useTransform(scrollYProgress, [0, 1], [18, -18])
  const frameY = useTransform(scrollYProgress, [0, 1], [-12, 22])
  const parallax = !reduced && !compact
  return <section id="about" tabIndex={-1} className="relative isolate">
    <Blueprint className="top-30" />
    <div className="border-b border-white/15 bg-emerald text-cream">
      <div className={`${wrap} grid grid-cols-1 py-2 sm:grid-cols-3 sm:py-0`}>
        {values.map(([title, description], i) => {
          const Icon = icons[i]
          return <Reveal key={title} delay={i * .09} className={`flex min-h-[77px] items-center gap-4 py-3 sm:min-h-[100px] sm:justify-center ${i > 0 ? 'border-t border-white/20 sm:border-t-0 sm:border-l' : ''}`}>
            <span className="grid size-11 shrink-0 place-items-center border border-gold/60 text-[#e1bd66]"><Icon size={21} strokeWidth={1.55} /></span>
            <div><h2 className="font-display text-[29px] leading-none font-semibold">{title}</h2><p className="mt-1 text-sm text-cream">{description}</p></div>
          </Reveal>
        })}
      </div>
    </div>
    <div className={`${wrap} ${spacing} grid items-center gap-12 md:grid-cols-2 lg:gap-23`}>
      <div ref={collage} className="relative pr-4 pb-4 sm:pr-7 sm:pb-7">
        <motion.div aria-hidden="true" style={parallax ? { y: frameY } : undefined} className="absolute inset-0 top-7 left-7 border border-gold sm:top-11 sm:left-11" />
        <div className="relative aspect-[1.18] overflow-hidden bg-emerald [clip-path:inset(0)]">
          <motion.div style={parallax ? { y: photoY } : undefined} className="absolute -inset-y-[9%] inset-x-0"><Image src={aboutImage} alt="Contemporary villa with concrete terraces, timber screens and tropical landscaping" className="size-full object-cover object-[center_53%]" /></motion.div>
          <Curtain />
        </div>
        <motion.div style={parallax ? { y: badgeY } : undefined} className="absolute right-0 bottom-0 z-10">
          <Reveal delay={.14} className="bg-emerald px-5 py-3.5 text-cream sm:px-7 sm:py-4"><span className="block font-display text-[28px] leading-none font-semibold italic text-[#e1bd66]">{contact.tagline}</span></Reveal>
        </motion.div>
      </div>
      <Reveal side="right">
        <Heading label="Who we are" title={about.title} accent={about.accent} />
        <p className="mt-6 text-base leading-7 text-muted">{about.body}</p>
        <p className="mt-3 text-base leading-7 text-muted">{about.detail}</p>
        <ul className="mt-5 flex flex-wrap gap-x-5 gap-y-2">
          {['Scope and budget agreed up front', 'Updates throughout the build', 'Final walkthrough'].map((item, i) => <li key={item}><Reveal delay={.10 + i * .09} className="flex items-center gap-2 text-sm font-semibold text-forest"><Check size={16} strokeWidth={2.5} />{item}</Reveal></li>)}
        </ul>
        <a href="#services" className={`${greenButton} mt-6`}>Discover Our Services <ArrowUpRight size={17} /></a>
      </Reveal>
    </div>
  </section>
}

const servicePaths = [
  'M3 10.5 12 3l9 7.5V20a1 1 0 0 1-1 1h-5v-7H9v7H4a1 1 0 0 1-1-1Z',
  'M3 21h18M5 21V5l10-2v18m0-13h4v13M8 8h3m-3 4h3m-3 4h3',
  'M2 18h20v3H2Zm2 0v-3a8 8 0 0 1 16 0v3M9 12V5h6v7',
  'm12 3 9 5-9 5-9-5Zm-9 9 9 5 9-5M3 16l9 5 9-5',
  'M21 12a9 9 0 1 1-18 0 9 9 0 0 1 18 0Zm-5-4-2 6-6 2 2-6 6-2Z',
  'M9 5H5v16h14V5h-4M9 3h6v5H9Zm-1 9h8m-8 4h8',
]

function ServiceCard({ title, description, index, onService }: { title: string; description: string; index: number; onService: (service: string) => void }) {
  const reveal = useReveal((index % 3) * .10)
  const { reduced } = useMotionPreferences()
  return <motion.article {...reveal} className={`${focusReveal} group flex min-h-63 flex-col bg-cream p-6 transition-colors hover:bg-white lg:p-8`}>
    <div className="mb-6 flex items-center justify-between">
      <span className="grid size-12 place-items-center border border-gold/75 text-forest">
        <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
          <path d={servicePaths[index]} opacity=".14" />
          <motion.path d={servicePaths[index]} initial={reduced ? false : { pathLength: 0 }} animate={reduced ? { pathLength: 1 } : undefined} whileInView={{ pathLength: 1 }} viewport={entry} transition={{ duration: reduced ? 0 : .8, delay: reduced ? 0 : (index % 3) * .10, ease: easeOut }} />
        </svg>
      </span>
      <span className="text-sm font-semibold tracking-widest text-muted">{number(index + 1)}</span>
    </div>
    <h3 className="font-display text-[32px] leading-none font-semibold">{title}</h3>
    <p className="mt-3 mb-2 text-sm leading-6 text-muted">{description}</p>
    <a href="#contact" onClick={() => onService(title)} aria-label={`Enquire about ${title}`} className="mt-auto inline-flex min-h-11 items-center gap-2 self-start text-sm font-semibold text-forest hover:underline">Enquire now <ArrowUpRight size={15} /></a>
  </motion.article>
}

function Services({ onService }: { onService: (service: string) => void }) {
  return <section id="services" tabIndex={-1} className={`relative isolate border-y border-emerald/10 bg-[#f0ede2] ${spacing}`}>
    <Blueprint />
    <div className={wrap}>
      <div className="mb-10 grid items-end gap-5 md:grid-cols-[1.4fr_1fr]">
        <Heading label="What we do" title="Expertise from" accent="the ground up." />
        <Reveal className="max-w-md text-base leading-7 text-muted md:justify-self-end"><p>From early plans to the final coat of paint, get the right team for the work your project needs.</p></Reveal>
      </div>
      <div className="grid gap-px border border-emerald/15 bg-emerald/15 sm:grid-cols-2 lg:grid-cols-3">
        {services.map(([title, description], i) => <ServiceCard key={title} title={title} description={description} index={i} onService={onService} />)}
      </div>
    </div>
  </section>
}

function Support() {
  const { reduced, compact } = useMotionPreferences()
  return <section className="relative isolate bg-emerald py-13 text-cream" aria-label="24/7 support">
    <Blueprint dark />
    <ScrollSwoosh className="text-gold/60" />
    <div className={`${wrap} flex flex-wrap items-center justify-between gap-6`}>
      <Reveal className="flex items-center gap-5">
        <motion.span initial={reduced ? false : { scale: .85, opacity: .3 }} whileInView={{ scale: reduced || compact ? 1 : [.85, 1.11, 1], opacity: 1 }} viewport={entry} transition={{ duration: reduced ? 0 : .8, ease: easeOut }} className="grid size-14 shrink-0 place-items-center border border-gold/65 text-[#e1bd66] sm:size-17"><Headphones size={29} strokeWidth={1.5} /></motion.span>
        <div><h2 className="font-display text-4xl leading-none font-semibold sm:text-5xl"><Words text="24/7 Support" /></h2><p className="mt-2 text-sm leading-6">Have a question or need to reach us about your project? Call anytime.</p></div>
      </Reveal>
      <div className="flex flex-wrap gap-3">
        <Reveal delay={.12}><a href={tel(contact.phones[0])} className={`${goldButton} border border-gold`}><Phone size={17} /> Call +91 {contact.phones[0]}</a></Reveal>
        <Reveal delay={.23}><a href={whatsApp} target="_blank" rel="noreferrer" className={`${button} border border-white/30 bg-white/8 hover:bg-white/15`}><WhatsApp size={18} /> WhatsApp Us</a></Reveal>
      </div>
    </div>
  </section>
}

function Why() {
  const pillars = useRef<HTMLDivElement>(null)
  const { scrollYProgress } = useScroll({ target: pillars, offset: ['start 92%', 'end 45%'] })
  return <section className={`relative isolate ${spacing}`}>
    <Blueprint />
    <div className={`${wrap} grid gap-10 lg:grid-cols-[.9fr_1.1fr] lg:gap-20`}>
      <Reveal side="left"><Heading label="Why choose us" title="Confidence at" accent="every step." /><p className="mt-6 max-w-md text-base leading-7 text-muted">A good build starts with knowing who’s responsible, what’s planned and what happens next.</p><a href="#process" className="mt-4 inline-flex min-h-11 items-center gap-3 text-sm font-semibold text-forest hover:underline">See how we work <ArrowDownRight size={18} /></a></Reveal>
      <div ref={pillars} className="grid gap-y-5 sm:grid-cols-2">
        {reasons.map(([title, body], i) => <article key={title} className="relative pt-5 sm:pr-8">
          <Milestone progress={scrollYProgress} index={i} total={reasons.length} />
          <Reveal delay={(i % 2) * .12}><span className="mb-3 grid size-8 place-items-center rounded-full bg-emerald text-cream"><Check size={17} /></span><h3 className="font-display text-3xl leading-none font-semibold">{title}</h3><p className="mt-2 text-sm leading-6 text-muted">{body}</p></Reveal>
        </article>)}
      </div>
    </div>
  </section>
}

type Project = (typeof projects)[number]

function Projects() {
  const [selected, setSelected] = useState<number | null>(null)
  const [paused, setPaused] = useState(false)
  const [ready, setReady] = useState(false)
  const { reduced, compact } = useMotionPreferences()
  const gallery = useRef<HTMLDivElement>(null)
  const galleryVisible = useInView(gallery, entry)
  const { scrollYProgress } = useScroll({ target: gallery, offset: ['start end', 'end start'] })
  const imageY = useTransform(scrollYProgress, [0, 1], [-22, 22])
  const dialog = useRef<HTMLDialogElement>(null)
  const trigger = useRef<HTMLButtonElement | null>(null)
  const project = selected === null ? undefined : projects[selected]
  const go = (direction: number) => setSelected(previous => previous === null ? null : (previous + direction + projects.length) % projects.length)
  useEffect(() => {
    const element = dialog.current
    if (!element) return
    if (selected !== null && !element.open) element.showModal()
    if (selected === null && element.open) element.close()
  }, [selected])
  useEffect(() => {
    if (reduced || !galleryVisible) return
    const timeout = window.setTimeout(() => setReady(true), 930)
    return () => window.clearTimeout(timeout)
  }, [galleryVisible, reduced])
  function card(item: Project, duplicate = false) {
    const index = projects.indexOf(item)
    const content = <>
      <motion.span className="absolute -inset-y-[11%] inset-x-0 block" style={reduced || compact ? undefined : { y: imageY }}>
        <Image src={item.image} alt="" className="size-full object-cover transition-transform duration-500 group-hover:scale-105" />
      </motion.span>
      {!duplicate && <Curtain className="bg-night group-focus-within:invisible" />}
      <span className="absolute inset-0 bg-linear-to-t from-night via-night/45 to-transparent" />
      <span className="absolute top-4 right-4 grid size-10 place-items-center rounded-full border border-white/65 bg-night/75 text-white">{item.video ? <Play size={16} fill="currentColor" /> : <ArrowUpRight size={19} />}</span>
      <span className="absolute inset-x-0 bottom-0 block p-5 text-left"><span className="block text-xs font-semibold tracking-[.12em] text-[#f2d995] uppercase">{item.kind}</span><span className="mt-1 block font-display text-3xl leading-none font-semibold text-white">{item.title}</span></span>
    </>
    const classes = 'group relative block aspect-[1.65] w-[min(77vw,370px)] shrink-0 overflow-hidden bg-forest text-cream'
    return <motion.button key={item.title} type="button" aria-hidden={duplicate || undefined} tabIndex={duplicate ? -1 : undefined} aria-label={`Open ${item.video ? 'video' : 'project'}: ${item.title}`}
      initial={reduced ? false : { opacity: 0, y: compact ? 8 : 19, scale: item.video ? .9 : 1 }}
      animate={reduced || galleryVisible ? { opacity: 1, y: 0, scale: 1 } : undefined}
      transition={{ duration: reduced ? 0 : .7, delay: reduced ? 0 : (index % 4) * .065, ease: easeOut }}
      className={`${classes} ${focusReveal} cursor-pointer focus-visible:outline-offset-[-5px]`} onClick={event => { trigger.current = event.currentTarget; setSelected(index) }}>{content}</motion.button>
  }
  return <section id="projects" tabIndex={-1} className={`relative isolate overflow-hidden bg-night text-cream ${spacing}`}>
    <Blueprint dark />
    <ScrollSwoosh className="text-gold/50" />
    <div className={`${wrap} mb-10 flex flex-wrap items-end justify-between gap-6`}>
      <Reveal><Heading label="Selected work" title="Spaces with" accent="a story." light /><p className="mt-5 max-w-xl text-base leading-7 text-cream">Explore a sample collection of homes, interiors and commercial spaces. Select a card to take a closer look.</p></Reveal>
      {!reduced && <Reveal delay={.1}><button type="button" onClick={() => setPaused(!paused)} className={`${button} border border-white/45 hover:bg-emerald`} aria-pressed={paused}>{paused ? <Play size={17} /> : <Pause size={17} />}{paused ? 'Resume motion' : 'Pause motion'}</button></Reveal>}
    </div>
    <div ref={gallery} className="grid gap-4">
      {[projects.slice(0, 4), projects.slice(4)].map((row, i) => <div key={i} data-lenis-prevent-horizontal className="overflow-x-auto overscroll-x-contain [scrollbar-width:none]">
        <div className={`flex w-max ${ready && !reduced ? 'animate-projects focus-within:[animation-play-state:paused] hover:[animation-play-state:paused]' : ''} ${i ? '[animation-direction:reverse]' : ''} ${paused || selected !== null ? '[animation-play-state:paused]' : ''}`}>
          <div className="flex gap-4 px-2 py-1">{row.map(item => card(item))}</div>
          {!reduced && <div className="flex gap-4 px-2 py-1" aria-hidden="true">{row.map(item => card(item, true))}</div>}
        </div>
      </div>)}
    </div>
    <dialog ref={dialog} data-lenis-prevent aria-labelledby="project-title" onClose={() => { setSelected(null); trigger.current?.focus() }} onClick={event => { if (event.target === event.currentTarget) setSelected(null) }} onKeyDown={event => {
      if (event.target instanceof HTMLVideoElement) return
      if (event.key === 'ArrowLeft') go(-1)
      if (event.key === 'ArrowRight') go(1)
    }} className="m-auto max-h-[92dvh] w-[min(92vw,960px)] overflow-auto border border-white/25 bg-night text-cream backdrop:bg-black/80">
      {project && <div>
        <div className="flex items-start justify-between gap-4 p-4 sm:p-6"><div><p className="text-sm font-semibold text-[#e1bd66]">{project.kind} · {project.place}</p><h3 id="project-title" className="mt-1 font-display text-4xl leading-none font-semibold">{project.title}</h3></div><button type="button" autoFocus className={`${iconButton} border-white/40 hover:bg-forest`} onClick={() => setSelected(null)} aria-label="Close project"><X size={22} /></button></div>
        {project.video ? <video key={project.video} src={project.video} poster={project.image} controls playsInline preload="metadata" className="max-h-[58dvh] w-full bg-black object-contain" aria-label={project.title} /> : <Image key={project.image} src={project.image} alt={project.title} eager className="max-h-[58dvh] w-full bg-black object-contain" />}
        <div className="flex items-center justify-between gap-3 p-4"><button type="button" onClick={() => go(-1)} className={`${button} border border-white/40 hover:bg-forest`}><ArrowLeft size={16} /> Previous</button><span className="text-sm tabular-nums">{(selected ?? 0) + 1} / {projects.length}</span><button type="button" onClick={() => go(1)} className={`${button} border border-white/40 hover:bg-forest`}>Next <ArrowRight size={16} /></button></div>
      </div>}
    </dialog>
  </section>
}

function Process() {
  const timeline = useRef<HTMLOListElement>(null)
  const { scrollYProgress } = useScroll({ target: timeline, offset: ['start 92%', 'end 42%'] })
  return <section id="process" tabIndex={-1} className={`relative isolate ${spacing}`}>
    <Blueprint />
    <div className={wrap}>
      <Heading label="Our process" title="A clear path" accent="to completion." />
      <ol ref={timeline} className="mt-12 grid gap-y-8 sm:grid-cols-2 lg:grid-cols-4">
        {process.map(([title, description], i) => <li key={title} className="relative pt-8 pr-7">
          <Milestone progress={scrollYProgress} index={i} total={process.length} className="[&>span:last-child]:-top-[20px] [&>span:last-child]:-left-1 [&>span:last-child]:size-10" />
          <span className="absolute -top-4 left-0 grid size-8 place-items-center rounded-full bg-emerald text-xs font-semibold text-white">{number(i + 1)}</span>
          <Reveal delay={(i % 2) * .11}><h3 className="font-display text-[34px] leading-none font-semibold">{title}</h3><p className="mt-3 max-w-62 text-sm leading-6 text-muted">{description}</p></Reveal>
        </li>)}
      </ol>
    </div>
  </section>
}

function Comparison() {
  const [value, setValue] = useState(50)
  const scene = useRef<HTMLDivElement>(null)
  const sweep = useRef<ReturnType<typeof animate> | null>(null)
  const interacted = useRef(false)
  const inView = useInView(scene, { once: true, amount: .38 })
  const { reduced, compact } = useMotionPreferences()
  useEffect(() => {
    if (reduced || !inView || interacted.current) return
    sweep.current = animate(50, [50, compact ? 28 : 13, compact ? 72 : 88, 50], {
      duration: .9, times: [0, .24, .76, 1], ease: 'easeInOut',
      onUpdate: amount => setValue(Math.round(amount)),
    })
    return () => { sweep.current?.stop() }
  }, [inView, reduced, compact])
  function takeControl() {
    interacted.current = true
    sweep.current?.stop()
  }
  return <section className={`border-y border-emerald/10 bg-[#f0ede2] ${spacing}`}>
    <div className={`${wrap} grid items-center gap-8 md:grid-cols-[.76fr_1.24fr] lg:gap-20`}>
      <Reveal side="left"><Heading label="Before & after" title="What change" accent="can look like." /><p className="mt-5 max-w-sm text-base leading-7 text-muted">Drag the handle or use your arrow keys to compare the two stages of this illustrative villa build.</p></Reveal>
      <div ref={scene} className="group relative isolate aspect-square overflow-hidden bg-emerald sm:aspect-[1.3]">
        <Image src={comparison.after} alt="Finished villa with timber cladding and a landscaped front lawn" className="absolute inset-0 size-full object-cover object-[center_38%]" />
        <div className="absolute inset-0" style={{ clipPath: `inset(0 ${100 - value}% 0 0)` }}><Image src={comparison.before} alt="The unfinished villa with bare blockwork and open window frames" className="absolute inset-0 size-full object-cover object-[center_38%]" /></div>
        <span className="pointer-events-none absolute top-4 left-4 bg-night px-3 py-1.5 text-sm font-semibold text-white">Before</span><span className="pointer-events-none absolute top-4 right-4 bg-night px-3 py-1.5 text-sm font-semibold text-white">After</span>
        <div className="pointer-events-none absolute inset-y-0 w-0.5 -translate-x-1/2 bg-white" style={{ left: `${value}%` }}><span className="absolute top-1/2 left-1/2 flex size-11 -translate-x-1/2 -translate-y-1/2 items-center justify-center rounded-full bg-cream text-night shadow-md"><ChevronLeft size={17} /><ChevronRight size={17} /></span></div>
        <input type="range" min={0} max={100} value={value} aria-label="Before and after comparison" aria-valuetext={`${value}% before, ${100 - value}% after`} onPointerDown={takeControl} onFocus={takeControl} onChange={event => setValue(Number(event.target.value))} className="peer absolute inset-0 size-full cursor-ew-resize opacity-0" />
        <span aria-hidden="true" className="pointer-events-none absolute inset-1 peer-focus-visible:ring-2 peer-focus-visible:ring-cream" />
      </div>
    </div>
  </section>
}

function Testimonials() {
  const [index, setIndex] = useState(0)
  const { reduced } = useMotionPreferences()
  const [quote, name, type] = testimonials[index]
  return <section className={spacing} aria-label="Sample testimonials">
    <div className={`${wrap} grid items-center gap-8 lg:grid-cols-[.75fr_1.25fr] lg:gap-15`}>
      <Reveal><Heading label="Testimonials" title="The people" accent="behind the projects." /><p className="mt-5 text-sm leading-6 text-muted">Sample testimonials for this preview.</p></Reveal>
      <Reveal side="scale" delay={.13} className="border border-gold/70 bg-white/45 p-6 sm:p-9">
        <Quote size={34} strokeWidth={1.35} className="text-forest" />
        <div aria-live="polite" aria-atomic="true">
          <motion.div key={index} initial={reduced ? false : { opacity: 0, scale: .98 }} animate={{ opacity: 1, scale: 1 }} transition={{ duration: reduced ? 0 : .6, ease: easeOut }}>
            <blockquote className="mt-4 font-display text-[clamp(1.7rem,3.3vw,2.8rem)] leading-[1.06] font-semibold">“{quote}”</blockquote>
            <div className="mt-5"><p className="text-sm font-semibold">{name}</p><p className="mt-1 text-sm text-muted">{type}</p></div>
          </motion.div>
        </div>
        <div className="mt-5 flex items-center gap-2">
          <button type="button" aria-label="Previous testimonial" className={`${iconButton} border-forest/50 hover:bg-emerald hover:text-white`} onClick={() => setIndex((index - 1 + testimonials.length) % testimonials.length)}><ArrowLeft size={18} /></button>
          <button type="button" aria-label="Next testimonial" className={`${iconButton} border-forest/50 hover:bg-emerald hover:text-white`} onClick={() => setIndex((index + 1) % testimonials.length)}><ArrowRight size={18} /></button>
          <span className="ml-2 text-sm font-semibold tabular-nums text-muted">{number(index + 1)} / {number(testimonials.length)}</span>
        </div>
      </Reveal>
    </div>
  </section>
}

function FAQ() {
  return <section className={`border-t border-emerald/10 bg-[#f0ede2] ${spacing}`}>
    <div className={`${wrap} grid gap-9 lg:grid-cols-[.72fr_1.28fr] lg:gap-15`}>
      <Reveal><Heading label="FAQ" title="Good questions." accent="Clear answers." /><a href="#contact" className="mt-5 inline-flex min-h-11 items-center gap-2 text-sm font-semibold text-forest hover:underline">Ask us something else <ArrowUpRight size={17} /></a></Reveal>
      <div className="border-t border-emerald/20">{faqs.map(([question, answer], i) => <Reveal key={question} side="scale" delay={i * .065}><details name="faq" open={i === 0} className="group border-b border-emerald/20">
        <summary className="flex min-h-14 cursor-pointer list-none items-center justify-between gap-4 py-3 text-base font-semibold [&::-webkit-details-marker]:hidden">{question}<Plus size={20} className="shrink-0 text-forest transition-transform group-open:rotate-45" /></summary>
        <p className="max-w-2xl pb-5 pr-8 text-sm leading-6 text-muted">{answer}</p>
      </details></Reveal>)}</div>
    </div>
  </section>
}

function CTA() {
  const scene = useRef<HTMLElement>(null)
  const { reduced, compact } = useMotionPreferences()
  const { scrollYProgress } = useScroll({ target: scene, offset: ['start end', 'end start'] })
  const x = useTransform(scrollYProgress, [0, 1], ['-9%', '9%'])
  const opacity = useTransform(scrollYProgress, [0, .45, 1], [.45, .95, .52])
  return <section ref={scene} className="relative isolate overflow-hidden bg-emerald py-15 text-cream md:py-19">
    <motion.div aria-hidden="true" className="pointer-events-none absolute -inset-x-[10%] inset-y-0 -z-20 bg-[radial-gradient(ellipse_at_73%_0%,#246846_0%,transparent_65%),linear-gradient(115deg,#08291F_8%,#0B3D2E_63%,#12583C_100%)]" style={reduced || compact ? undefined : { x, opacity }} />
    <Blueprint dark />
    <ScrollSwoosh className="text-gold/55" />
    <div className={`${wrap} flex flex-wrap items-end justify-between gap-7`}>
      <Heading label="Let’s build together" title="Have a project" accent="in mind?" light />
      <Reveal className="flex flex-wrap gap-3" delay={.13}>
        <motion.a href="#contact" className={goldButton} initial={false} whileInView={{ scale: reduced || compact ? 1 : [1, 1.055, 1] }} viewport={entry} transition={{ duration: reduced ? 0 : .8, ease: easeOut }}>Get a Free Quote <ArrowUpRight size={18} /></motion.a>
        <a href={whatsApp} target="_blank" rel="noreferrer" className={`${button} border border-cream/55 hover:bg-forest`}><WhatsApp size={18} /> WhatsApp Us</a>
      </Reveal>
    </div>
  </section>
}

function Contact({ service, onService }: { service: string; onService: (service: string) => void }) {
  const [submitted, setSubmitted] = useState<{ name: string; service: string } | null>(null)
  const field = 'mt-1.5 min-h-12 w-full rounded-none border border-emerald/30 bg-white px-3 py-2 text-sm text-ink placeholder:text-muted focus:border-forest'
  function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault()
    const form = new FormData(event.currentTarget)
    const name = String(form.get('name') || '').trim()
    const selectedService = String(form.get('service') || '').trim()
    event.currentTarget.reset()
    onService('')
    setSubmitted({ name, service: selectedService })
  }
  return <section id="contact" tabIndex={-1} className={spacing}>
    <div className={`${wrap} grid gap-10 md:grid-cols-[.8fr_1.2fr] lg:gap-20`}>
      <Reveal side="right">
        <Heading label="Contact" title="Let’s talk about" accent="your project." />
        <p className="mt-5 max-w-md text-base leading-7 text-muted">Tell us what you’re planning. We’ll help you figure out the next step.</p>
        <address className="mt-7 grid gap-2 not-italic">
          <p className="font-display text-3xl font-semibold">{contact.name}</p>
          {contact.phones.map((phone, i) => <Reveal key={phone} side="right" delay={.06 + i * .07}><a href={tel(phone)} className="flex min-h-11 items-center gap-3 text-sm font-semibold text-forest hover:underline"><Phone size={17} /> +91 {phone}</a></Reveal>)}
          <Reveal side="right" delay={.2}><a href={`mailto:${contact.email}`} className="flex min-h-11 items-center gap-3 text-sm font-semibold text-forest hover:underline"><Mail size={18} /> {contact.email}</a></Reveal>
          <Reveal side="right" delay={.27}><p className="flex min-h-11 items-center gap-3 text-sm text-muted"><MapPin size={18} className="text-forest" /> {contact.area}</p></Reveal>
        </address>
      </Reveal>
      <Reveal side="left" delay={.12}>
      {submitted ? <div role="status" className="grid gap-4 border border-emerald/25 bg-[#f0ede2] p-6 sm:p-8">
        <span className="grid size-12 place-items-center rounded-full bg-emerald text-cream"><Check size={22} /></span>
        <h3 className="font-display text-3xl leading-none font-semibold text-ink">Enquiry sent successfully</h3>
        <p className="max-w-md text-sm leading-6 text-muted">
          Thank you{submitted.name ? `, ${submitted.name}` : ''}. We’ve received your{submitted.service ? ` ${submitted.service}` : ''} enquiry and will get back to you shortly.
        </p>
        <div><button type="button" onClick={() => setSubmitted(null)} className={`${greenButton} cursor-pointer`}>Send Another Enquiry <ArrowUpRight size={17} /></button></div>
      </div> : <form onSubmit={submit} className="grid gap-4 border border-emerald/15 bg-[#f0ede2] p-5 sm:grid-cols-2 sm:p-8">
        <label className="text-sm font-semibold">Full name <span aria-hidden="true">*</span><input name="name" autoComplete="name" required placeholder="Your name" className={field} /></label>
        <label className="text-sm font-semibold">Email address <span aria-hidden="true">*</span><input name="email" type="email" autoComplete="email" required placeholder="you@example.com" className={field} /></label>
        <label className="text-sm font-semibold">Phone number<input name="phone" type="tel" autoComplete="tel" placeholder="+91" className={field} /></label>
        <label className="text-sm font-semibold">Service<select name="service" value={service} onChange={event => onService(event.target.value)} className={field}><option value="">Select a service</option>{services.map(([title]) => <option key={title}>{title}</option>)}<option>Other / not sure</option></select></label>
        <label className="text-sm font-semibold sm:col-span-2">Project details <span aria-hidden="true">*</span><textarea name="message" rows={4} required placeholder="Tell us about your site, project and timeline." className={field} /></label>
        <div className="sm:col-span-2"><button type="submit" className={`${greenButton} cursor-pointer`}>Send Enquiry <ArrowUpRight size={17} /></button></div>
      </form>}
      </Reveal>
    </div>
  </section>
}

function Footer() {
  return <footer className="bg-night text-cream">
    <div className={`${wrap} grid gap-9 py-13 sm:grid-cols-2 lg:grid-cols-[1.2fr_.7fr_1fr]`}>
      <Reveal><Brand footer /><p className="mt-4 font-display text-3xl font-semibold italic text-[#e1bd66]">{contact.tagline}</p><p className="mt-2 max-w-xs text-sm leading-6">Construction, renovation and interiors in Tamil Nadu.</p></Reveal>
      <Reveal delay={.1}><h2 className="text-sm font-semibold tracking-widest text-[#e1bd66] uppercase">Explore</h2><div className="mt-3 grid grid-cols-2">{nav.map(item => <a key={item.id} href={`#${item.id}`} className="inline-flex min-h-11 items-center text-sm hover:text-[#e1bd66]">{item.label}</a>)}</div></Reveal>
      <Reveal delay={.2}><h2 className="text-sm font-semibold tracking-widest text-[#e1bd66] uppercase">Get in touch</h2><p className="mt-4 text-sm font-semibold">{contact.name}</p><div className="mt-2 flex flex-wrap gap-x-4">{contact.phones.map(phone => <a key={phone} href={tel(phone)} className="inline-flex min-h-11 items-center text-sm hover:text-[#e1bd66]">+91 {phone}</a>)}</div><a href={`mailto:${contact.email}`} className="inline-flex min-h-11 items-center gap-2 text-sm hover:text-[#e1bd66]"><Mail size={16} />{contact.email}</a></Reveal>
    </div>
    <div>
      <DrawLine className="w-full" />
      <div className={`${wrap} flex flex-wrap items-center justify-between gap-x-6 py-2 pr-20 text-sm`}>
        <p>© {new Date().getFullYear()} S Cube Constructions.</p>
        <p className="flex flex-wrap items-center gap-x-1.5">Developed by <a href="https://arivomtechnologies.com/" className="inline-flex min-h-11 items-center gap-1.5 font-semibold text-[#e1bd66] underline-offset-4 hover:underline">Arivom Technologies <ArrowUpRight size={14} aria-hidden="true" /></a></p>
        <a href="#home" className="inline-flex min-h-11 items-center gap-2 hover:text-[#e1bd66]">Back to top <ArrowUp size={15} /></a>
      </div>
    </div>
  </footer>
}

function FloatingActions() {
  const [scrolled, setScrolled] = useState(false)
  const { reduced } = useMotionPreferences()
  const { scrollYProgress } = useScroll()
  useEffect(() => {
    const update = () => setScrolled(window.scrollY > 450)
    update()
    window.addEventListener('scroll', update, { passive: true })
    return () => window.removeEventListener('scroll', update)
  }, [])
  return <aside aria-label="Quick actions" className="fixed right-2 bottom-23 z-30 flex flex-col items-end gap-2 sm:right-4 sm:bottom-6">
    <a href={whatsApp} target="_blank" rel="noreferrer" aria-label="Chat on WhatsApp" title="WhatsApp" className={`${iconButton} border-emerald/25 bg-lime text-night shadow-lg hover:bg-[#7eea99] sm:size-12`}><WhatsApp /></a>
    <a href={tel(contact.phones[0])} aria-label="Call 24/7" title="Call 24/7" className={`${iconButton} border-emerald/25 bg-gold text-night shadow-lg hover:bg-[#e0bd69] sm:size-12`}><Phone size={20} /></a>
    {scrolled && <a href="#home" aria-label="Back to top" title="Back to top" className={`${iconButton} relative border-white/40 bg-emerald text-white shadow-lg hover:bg-forest sm:size-12`}>
      {!reduced && <svg aria-hidden="true" viewBox="0 0 48 48" className="pointer-events-none absolute inset-0 size-full -rotate-90" fill="none"><motion.circle cx="24" cy="24" r="21.5" stroke="var(--color-lime)" strokeWidth="2" strokeLinecap="round" style={{ pathLength: scrollYProgress }} /></svg>}
      <ArrowUp size={20} />
    </a>}
  </aside>
}

export default function App() {
  const [service, setService] = useState('')
  return <ScrollMotion><MotionConfig reducedMotion="user">
    <a href="#main" className="sr-only z-50 bg-cream px-4 py-3 text-ink focus:not-sr-only focus:fixed focus:top-2 focus:left-2">Skip to main content</a>
    <Preloader />
    <Header />
    <main id="main" tabIndex={-1}>
      <Hero />
      <About />
      <Services onService={setService} />
      <Support />
      <Why />
      <Projects />
      <Process />
      <Comparison />
      <Testimonials />
      <FAQ />
      <CTA />
      <Contact service={service} onService={setService} />
    </main>
    <Footer />
    <FloatingActions />
  </MotionConfig></ScrollMotion>
}

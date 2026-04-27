'use client'

import { useEffect, useRef, type ReactNode } from 'react'
import { motion, useReducedMotion } from 'motion/react'

const cx = (...classes: (string | false | undefined)[]) =>
  classes.filter(Boolean).join(' ')

const snapEnabled = () => {
  const el = document.documentElement
  el.style.scrollSnapType = 'y mandatory'
  el.style.scrollBehavior = 'smooth'
}

const snapDisabled = () => {
  const el = document.documentElement
  el.style.scrollSnapType = ''
  el.style.scrollBehavior = ''
}

export function ContributeScrollBridge({ children }: { children: ReactNode }) {
  const reduceMotion = useReducedMotion()

  useEffect(() => {
    if (reduceMotion === true) return
    const el = document.documentElement
    snapEnabled()
    el.style.scrollPaddingTop = '6.5rem'
    el.style.scrollPaddingBottom = '2rem'
    return () => {
      snapDisabled()
      el.style.scrollPaddingTop = ''
      el.style.scrollPaddingBottom = ''
    }
  }, [reduceMotion])

  return <>{children}</>
}

/**
 * Placed between the snap “deck” and the form. `mandatory` snap on the root
 * otherwise tends to latch onto the last slide and block scrolling into the form.
 */
export function ContributeSnapSentinel() {
  const reduceMotion = useReducedMotion()
  const ref = useRef<HTMLDivElement>(null)

  useEffect(() => {
    if (reduceMotion === true) return
    const node = ref.current
    if (!node) return
    const el = document.documentElement

    const apply = (entry: IntersectionObserverEntry) => {
      if (entry.isIntersecting) {
        snapDisabled()
        return
      }
      const { top } = entry.boundingClientRect
      const vh = window.innerHeight
      if (top > vh) {
        snapEnabled()
        el.style.scrollPaddingTop = '6.5rem'
        el.style.scrollPaddingBottom = '2rem'
      }
    }

    const io = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) apply(entry)
      },
      {
        root: null,
        threshold: 0,
        rootMargin: '0px 0px 22% 0px',
      }
    )
    io.observe(node)
    return () => io.disconnect()
  }, [reduceMotion])

  return (
    <div
      ref={ref}
      aria-hidden
      className="h-px w-full shrink-0 scroll-mt-0"
    />
  )
}

export function ContributeSlide({
  children,
  className,
}: {
  children: ReactNode
  className?: string
}) {
  const reduceMotion = useReducedMotion()

  if (reduceMotion === true) {
    return (
      <section className={cx('mb-24 md:mb-32', className)}>{children}</section>
    )
  }

  return (
    <motion.section
      className={cx(
        'snap-center flex min-h-[calc(100dvh-8.5rem)] flex-col items-center justify-center py-14 md:py-20',
        className
      )}
      initial={{ opacity: 0, y: 28 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ amount: 0.22, once: true }}
      transition={{ duration: 0.55, ease: [0.22, 1, 0.36, 1] }}
    >
      <div className="w-full max-w-none">{children}</div>
    </motion.section>
  )
}

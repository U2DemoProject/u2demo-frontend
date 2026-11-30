import { Children, useEffect, useRef, useState } from 'react'
import { ArrowLeftIcon, ArrowRightIcon } from './icons.jsx'

export default function IndicatorCarousel({ children }) {
  const scrollRef = useRef(null)
  const itemRefs = useRef([])
  const [activeIndex, setActiveIndex] = useState(0)
  // Whether the row actually overflows its container. The dots and arrows only
  // make sense when there's something to scroll to — with few cards that all fit
  // (e.g. 3 indicators on desktop) there's no pagination, so we hide them.
  const [isScrollable, setIsScrollable] = useState(false)
  const drag = useRef({ active: false, startX: 0, startScrollLeft: 0 })

  const items = Children.toArray(children)

  function handlePointerDown(event) {
    if (event.pointerType !== 'mouse') return
    const container = scrollRef.current
    if (!container) return
    drag.current = { active: true, startX: event.clientX, startScrollLeft: container.scrollLeft }
    container.setPointerCapture(event.pointerId)
  }

  function handlePointerMove(event) {
    if (!drag.current.active) return
    const container = scrollRef.current
    if (!container) return
    container.scrollLeft = drag.current.startScrollLeft - (event.clientX - drag.current.startX)
  }

  function endDrag(event) {
    if (!drag.current.active) return
    drag.current.active = false
    scrollRef.current?.releasePointerCapture(event.pointerId)
  }

  useEffect(() => {
    const container = scrollRef.current
    if (!container) return

    const observer = new IntersectionObserver(
      (entries) => {
        setActiveIndex((current) => {
          let best = null
          for (const entry of entries) {
            if (entry.isIntersecting && (!best || entry.intersectionRatio > best.intersectionRatio)) {
              best = entry
            }
          }
          if (!best) return current
          const index = itemRefs.current.indexOf(best.target)
          return index === -1 ? current : index
        })
      },
      { root: container, threshold: [0.5, 0.75, 1] },
    )

    itemRefs.current.forEach((el) => el && observer.observe(el))
    return () => observer.disconnect()
  }, [items.length])

  // Track whether the row overflows (so the dots/arrows show only when needed),
  // re-checking on resize and when the number of cards changes.
  useEffect(() => {
    const container = scrollRef.current
    if (!container) return undefined
    const update = () => setIsScrollable(container.scrollWidth - container.clientWidth > 1)
    update()
    const observer = new ResizeObserver(update)
    observer.observe(container)
    return () => observer.disconnect()
  }, [items.length])

  function scrollBy(offset) {
    scrollRef.current?.scrollBy({ left: offset, behavior: 'smooth' })
  }

  function scrollToIndex(index) {
    itemRefs.current[index]?.scrollIntoView({
      behavior: 'smooth',
      inline: 'start',
      block: 'nearest',
    })
  }

  return (
    <div className="w-full min-w-0">
      <div className="relative min-w-0">
        <div
          ref={scrollRef}
          onPointerDown={handlePointerDown}
          onPointerMove={handlePointerMove}
          onPointerUp={endDrag}
          onPointerCancel={endDrag}
          onPointerLeave={endDrag}
          className="flex min-w-0 cursor-grab snap-x snap-mandatory gap-8 overflow-x-auto scroll-smooth py-1 scrollbar-none active:cursor-grabbing active:snap-none active:scroll-auto"
        >
          {items.map((child, index) => (
            <div
              key={child.key ?? index}
              ref={(el) => {
                itemRefs.current[index] = el
              }}
              className="w-[85%] shrink-0 snap-start sm:w-auto sm:min-w-72 sm:flex-1"
            >
              {child}
            </div>
          ))}
        </div>

        {isScrollable && (
          <>
            <button
              type="button"
              aria-label="Scroll left"
              onClick={() => scrollBy(-280)}
              className="absolute top-1/2 left-0 hidden h-11 w-11 -translate-x-1/2 -translate-y-1/2 cursor-pointer items-center justify-center rounded-full border border-brand-gray-border bg-white text-brand-purple-light shadow-md transition-colors hover:bg-brand-gray-lighter sm:flex"
            >
              <ArrowLeftIcon className="h-5 w-5" />
            </button>

            <button
              type="button"
              aria-label="Scroll right"
              onClick={() => scrollBy(280)}
              className="absolute top-1/2 right-0 hidden h-11 w-11 -translate-y-1/2 translate-x-1/2 cursor-pointer items-center justify-center rounded-full border border-brand-gray-border bg-white text-brand-purple-light shadow-md transition-colors hover:bg-brand-gray-lighter sm:flex"
            >
              <ArrowRightIcon className="h-5 w-5" />
            </button>
          </>
        )}
      </div>

      {isScrollable && (
        <div className="mt-4 flex justify-center gap-1.5">
          {items.map((child, index) => (
            <button
              key={child.key ?? index}
              type="button"
              aria-label={`Go to indicator ${index + 1}`}
              onClick={() => scrollToIndex(index)}
              className={`h-2 w-2 cursor-pointer rounded-full transition-colors ${
                index === activeIndex
                  ? 'bg-brand-purple-medium'
                  : 'border border-brand-gray-border hover:border-brand-gray-medium'
              }`}
            />
          ))}
        </div>
      )}
    </div>
  )
}

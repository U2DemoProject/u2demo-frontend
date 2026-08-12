import { Children, useEffect, useRef, useState } from 'react'
import { ArrowLeftIcon, ArrowRightIcon } from './icons.jsx'

export default function IndicatorCarousel({ children }) {
  const scrollRef = useRef(null)
  const itemRefs = useRef([])
  const [activeIndex, setActiveIndex] = useState(0)

  const items = Children.toArray(children)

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
          className="flex min-w-0 snap-x snap-mandatory gap-8 overflow-x-auto scroll-smooth py-1 scrollbar-none"
        >
          {items.map((child, index) => (
            <div
              key={child.key ?? index}
              ref={(el) => {
                itemRefs.current[index] = el
              }}
              className="min-w-72 flex-1 snap-start"
            >
              {child}
            </div>
          ))}
        </div>

        <button
          type="button"
          aria-label="Scroll left"
          onClick={() => scrollBy(-280)}
          className="absolute top-1/2 left-0 hidden h-11 w-11 -translate-x-1/2 -translate-y-1/2 cursor-pointer items-center justify-center rounded-full border border-gray-200 bg-white text-gray-400 shadow-md transition-colors hover:bg-gray-50 sm:flex"
        >
          <ArrowLeftIcon className="h-5 w-5" />
        </button>

        <button
          type="button"
          aria-label="Scroll right"
          onClick={() => scrollBy(280)}
          className="absolute top-1/2 right-0 hidden h-11 w-11 -translate-y-1/2 translate-x-1/2 cursor-pointer items-center justify-center rounded-full border border-gray-200 bg-white text-gray-400 shadow-md transition-colors hover:bg-gray-50 sm:flex"
        >
          <ArrowRightIcon className="h-5 w-5" />
        </button>
      </div>

      <div className="mt-4 flex justify-center gap-1.5">
        {items.map((child, index) => (
          <button
            key={child.key ?? index}
            type="button"
            aria-label={`Go to indicator ${index + 1}`}
            onClick={() => scrollToIndex(index)}
            className={`h-2 w-2 cursor-pointer rounded-full transition-colors ${
              index === activeIndex
                ? 'bg-[#5b2d86]'
                : 'border border-gray-300 hover:border-gray-400'
            }`}
          />
        ))}
      </div>
    </div>
  )
}

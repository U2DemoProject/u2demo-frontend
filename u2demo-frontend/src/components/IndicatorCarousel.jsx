import { useRef } from 'react'

export default function IndicatorCarousel({ children }) {
  const scrollRef = useRef(null)

  function scrollBy(offset) {
    scrollRef.current?.scrollBy({ left: offset, behavior: 'smooth' })
  }

  return (
    <div className="flex items-center gap-2">
      <button
        type="button"
        aria-label="Scroll left"
        onClick={() => scrollBy(-280)}
        className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full border border-gray-200 bg-white text-gray-500 hover:bg-gray-50"
      >
        ‹
      </button>

      <div
        ref={scrollRef}
        className="flex min-w-0 flex-1 snap-x snap-mandatory gap-4 overflow-x-auto scroll-smooth py-1 scrollbar-none"
      >
        {children}
      </div>

      <button
        type="button"
        aria-label="Scroll right"
        onClick={() => scrollBy(280)}
        className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full border border-gray-200 bg-white text-gray-500 hover:bg-gray-50"
      >
        ›
      </button>
    </div>
  )
}

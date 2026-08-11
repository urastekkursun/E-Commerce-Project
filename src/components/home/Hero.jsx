import { useCallback, useEffect, useState } from 'react'
import useEmblaCarousel from 'embla-carousel-react'
import { ChevronLeft, ChevronRight } from 'lucide-react'
import heroImage from '../../assets/images/hero.jpg'

const slides = [
  {
    id: 1,
    tagline: 'SUMMER 2020',
    title: 'NEW COLLECTION',
    description: 'We know how large objects will act, but things on a small scale.',
    cta: 'SHOP NOW',
  },
  {
    id: 2,
    tagline: 'SUMMER 2020',
    title: 'VITA CLASSIC PRODUCT',
    description: 'We know how large objects will act, but things on a small scale.',
    cta: 'ADD TO CART',
  },
  {
    id: 3,
    tagline: 'SUMMER 2020',
    title: 'PART OF THE NEATURE',
    description: 'We know how large objects will act, but things on a small scale.',
    cta: 'DISCOVER',
  },
]

function Hero() {
  const [emblaRef, emblaApi] = useEmblaCarousel({ loop: true })
  const [selectedIndex, setSelectedIndex] = useState(0)

  const scrollPrev = useCallback(() => emblaApi && emblaApi.scrollPrev(), [emblaApi])
  const scrollNext = useCallback(() => emblaApi && emblaApi.scrollNext(), [emblaApi])
  const scrollTo = useCallback((index) => emblaApi && emblaApi.scrollTo(index), [emblaApi])

  useEffect(() => {
    if (!emblaApi) return undefined

    const onSelect = () => setSelectedIndex(emblaApi.selectedScrollSnap())
    onSelect()
    emblaApi.on('select', onSelect)

    return () => {
      emblaApi.off('select', onSelect)
    }
  }, [emblaApi])

  return (
    <section className="flex flex-col w-full max-w-[1292px] mx-auto px-4 pt-6">
      <div className="relative flex flex-col w-full bg-hero-gradient rounded-[20px] overflow-hidden">
        <div className="overflow-hidden" ref={emblaRef}>
          <div className="flex flex-row">
            {slides.map((slide) => (
              <div key={slide.id} className="flex flex-shrink-0 flex-grow-0 basis-full">
                <div className="flex flex-col lg:flex-row lg:items-center w-full pt-20 lg:pt-0 lg:pl-[100px] xl:pl-[206px]">
                  <div className="flex flex-col items-center lg:items-start justify-center gap-[30px] lg:w-[548px] px-6 lg:px-0 text-center lg:text-left">
                    <p className="text-h5 text-hover-text">{slide.tagline}</p>
                    <h1 className="text-h2 lg:text-h1 text-text-dark">{slide.title}</h1>
                    <p className="text-h4 text-text-second max-w-[376px]">{slide.description}</p>
                    <button
                      type="button"
                      className="flex flex-col items-center px-10 py-[15px] bg-primary rounded-[5px] text-h3 text-white"
                    >
                      {slide.cta}
                    </button>
                  </div>

                  <div className="relative flex flex-grow items-end justify-center mt-16 lg:mt-0 min-h-[380px] lg:min-h-[619px]">
                    <div className="absolute left-[8%] top-[10%] w-[47px] h-[47px] md:w-20 md:h-20 rounded-full bg-white" />
                    <div className="absolute right-[12%] top-[24%] w-[15px] h-[15px] rounded-full bg-accent-purple" />
                    <div className="absolute left-[4%] bottom-[14%] w-[15px] h-[15px] rounded-full bg-accent-purple" />
                    <div className="absolute right-[6%] bottom-[36%] w-[31px] h-[31px] rounded-full bg-white" />
                    <img
                      src={heroImage}
                      alt=""
                      className="relative w-[294px] h-[294px] lg:w-[500px] lg:h-[500px] rounded-full object-cover"
                    />
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>

        <button
          type="button"
          onClick={scrollPrev}
          aria-label="Previous slide"
          className="absolute left-2 md:left-6 top-1/2 -translate-y-1/2 flex items-center justify-center w-10 h-10 rounded-full text-white/80 hover:text-white"
        >
          <ChevronLeft size={40} />
        </button>
        <button
          type="button"
          onClick={scrollNext}
          aria-label="Next slide"
          className="absolute right-2 md:right-6 top-1/2 -translate-y-1/2 flex items-center justify-center w-10 h-10 rounded-full text-white/80 hover:text-white"
        >
          <ChevronRight size={40} />
        </button>

        <div className="absolute bottom-6 left-0 right-0 flex flex-row justify-center items-center gap-2.5">
          {slides.map((slide, index) => (
            <button
              key={slide.id}
              type="button"
              onClick={() => scrollTo(index)}
              aria-label={`Go to slide ${index + 1}`}
              aria-current={index === selectedIndex}
              className={`h-2.5 rounded-full transition-all ${
                index === selectedIndex ? 'w-6 bg-white' : 'w-2.5 bg-white/50'
              }`}
            />
          ))}
        </div>
      </div>
    </section>
  )
}

export default Hero

import { useEffect, useState } from 'react'
import useEmblaCarousel from 'embla-carousel-react'
import { ChevronLeft, ChevronRight } from 'lucide-react'
import Placeholder from '../Placeholder'

const arrow =
  'absolute top-1/2 -translate-y-1/2 flex items-center justify-center w-11 h-11 text-white drop-shadow-[0_1px_2px_rgba(0,0,0,0.6)]'

// Büyük görsel, oklar ve altta küçük görseller.
function ProductGallery({ variants, title }) {
  const [emblaRef, emblaApi] = useEmblaCarousel({ loop: true })
  const [selectedIndex, setSelectedIndex] = useState(0)

  useEffect(() => {
    if (!emblaApi) return undefined

    const onSelect = () => setSelectedIndex(emblaApi.selectedScrollSnap())
    emblaApi.on('select', onSelect)

    return () => {
      emblaApi.off('select', onSelect)
    }
  }, [emblaApi])

  return (
    <div className="flex flex-col gap-[42px] md:gap-[21px] w-full md:flex-1 md:min-w-0">
      <div className="relative flex flex-col w-full rounded-[5px] overflow-hidden">
        <div className="overflow-hidden" ref={emblaRef}>
          <div className="flex flex-row">
            {variants.map((variant, index) => (
              <Placeholder
                key={variant}
                variant={variant}
                label={`${title} ${index + 1}`}
                className="flex-shrink-0 basis-full h-[277px] md:h-[450px]"
              />
            ))}
          </div>
        </div>

        <button
          type="button"
          aria-label="Previous image"
          onClick={() => emblaApi?.scrollPrev()}
          className={`${arrow} left-[30px]`}
        >
          <ChevronLeft size={44} />
        </button>
        <button
          type="button"
          aria-label="Next image"
          onClick={() => emblaApi?.scrollNext()}
          className={`${arrow} right-[30px]`}
        >
          <ChevronRight size={44} />
        </button>
      </div>

      <div className="flex flex-row gap-[19px]">
        {variants.map((variant, index) => (
          <button
            key={variant}
            type="button"
            aria-label={`Show image ${index + 1}`}
            aria-current={index === selectedIndex}
            onClick={() => emblaApi?.scrollTo(index)}
            className={`flex w-[100px] h-[75px] ${index === selectedIndex ? '' : 'opacity-50'}`}
          >
            <Placeholder variant={variant} className="w-full h-full" />
          </button>
        ))}
      </div>
    </div>
  )
}

export default ProductGallery

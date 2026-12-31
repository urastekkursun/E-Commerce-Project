import { Play } from 'lucide-react'
import Placeholder from '../Placeholder'

function AboutVideo() {
  return (
    <section className="flex flex-col w-full bg-white">
      <div className="flex flex-col items-center w-full max-w-[1050px] mx-auto px-6 py-20 lg:py-28">
        <div className="relative flex items-center justify-center w-full max-w-[307px] md:max-w-[989px] h-[316px] md:h-[400px] lg:h-[540px] rounded-[20px] overflow-hidden">
          <Placeholder variant={2} className="absolute inset-0 w-full h-full" />
          <div className="absolute inset-0 bg-gradient-to-b from-transparent to-text-dark/80" />
          <button
            type="button"
            aria-label="Play video"
            className="relative flex items-center justify-center w-[57px] h-[57px] lg:w-[93px] lg:h-[93px] rounded-full bg-primary text-white"
          >
            <Play fill="currentColor" className="w-4 h-4 lg:w-6 lg:h-6" />
          </button>
        </div>
      </div>
    </section>
  )
}

export default AboutVideo

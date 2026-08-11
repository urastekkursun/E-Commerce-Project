import contentImage1 from '../../assets/images/content-1.jpg'
import contentImage2 from '../../assets/images/content-2.jpg'

function FeaturedContent() {
  return (
    <section className="flex flex-col w-full bg-white">
      <div className="flex flex-col lg:flex-row-reverse lg:items-center gap-[50px] lg:gap-[90px] w-full max-w-[1050px] mx-auto px-6 py-20">
        <div className="flex flex-col items-start gap-4 lg:w-[447px]">
          <p className="text-h5 text-primary">Featured Products</p>
          <h2 className="text-h2 text-text-dark">We love what we do</h2>
          <p className="text-paragraph text-text-second">
            Problems trying to resolve the conflict between the two major realms of Classical
            physics: Newtonian mechanics and quantum mechanics. Problems trying to resolve the
            conflict between the two major realms of Classical physics.
          </p>
        </div>

        {/* Genişlikler 158/204 oranında esner, lg üstünde tasarımdaki sabit ölçüler. */}
        <div className="flex flex-row items-start gap-[22px] lg:gap-4 w-full lg:w-[513px]">
          <img
            src={contentImage1}
            alt=""
            className="w-0 flex-[158] lg:flex-none lg:w-[217px] h-[364px] lg:h-[498px] object-cover"
          />
          <img
            src={contentImage2}
            alt=""
            className="w-0 flex-[204] lg:flex-none lg:w-[280px] h-[364px] lg:h-[498px] object-cover"
          />
        </div>
      </div>
    </section>
  )
}

export default FeaturedContent

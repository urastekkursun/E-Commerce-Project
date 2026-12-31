import Placeholder from '../Placeholder'

function AboutHero() {
  return (
    <section className="flex flex-col w-full bg-white">
      <div className="flex flex-col lg:flex-row lg:justify-between items-center gap-20 lg:gap-[30px] w-full max-w-[1050px] mx-auto px-6 pt-20 pb-10 lg:py-16">
        <div className="flex flex-col items-center lg:items-start gap-10 lg:gap-[35px] text-center lg:text-left">
          <p className="hidden lg:block text-h5 text-text-dark">ABOUT COMPANY</p>
          <h1 className="text-h2 lg:text-h1 text-text-dark">ABOUT US</h1>
          <p className="text-h4 text-text-second max-w-[277px] lg:max-w-[376px]">
            We make everyday fashion simple: pieces that fit well, last long and feel like you.
          </p>
          <button
            type="button"
            className="flex flex-col items-center px-10 py-[15px] bg-primary rounded-[5px] text-btn text-white"
          >
            Get in Touch
          </button>
        </div>

        <div className="relative flex items-center justify-center w-full max-w-[366px] lg:w-[560px] lg:max-w-none">
          <Placeholder
            variant={3}
            className="w-[296px] h-[296px] lg:w-[484px] lg:h-[484px] rounded-full"
          />
          <div className="absolute right-0 top-[24%] w-[9px] h-[9px] lg:w-[15px] lg:h-[15px] rounded-full bg-accent-purple" />
          <div className="absolute left-0 bottom-[16%] w-[9px] h-[9px] lg:w-[15px] lg:h-[15px] rounded-full bg-accent-purple" />
        </div>
      </div>
    </section>
  )
}

export default AboutHero

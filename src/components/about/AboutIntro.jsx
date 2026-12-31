function AboutIntro() {
  return (
    <section className="flex flex-col w-full bg-white">
      <div className="flex flex-col lg:flex-row lg:justify-center items-center gap-[60px] w-full max-w-[1050px] mx-auto px-6 py-20 lg:py-12">
        <div className="flex flex-col items-center lg:items-start gap-6 max-w-[269px] lg:max-w-none lg:w-[394px] text-center lg:text-left">
          <p className="text-paragraph text-danger">Our story</p>
          <h2 className="text-h3 text-text-dark">
            Good clothes should be easy to find and a pleasure to wear.
          </h2>
        </div>

        <p className="text-paragraph text-text-second max-w-[306px] lg:max-w-[529px]">
          Bandage started with a simple idea: shopping for clothes should feel as good as wearing
          them. We keep our collections clear, our product details honest and every step from
          browsing to delivery easy to follow.
        </p>
      </div>
    </section>
  )
}

export default AboutIntro

import Placeholder from '../Placeholder'

function AboutCta() {
  return (
    <section className="flex flex-row w-full bg-hover-text">
      {/* lg sol boşluğu yazıyı 1050px'lik sayfa konteynerinin soluna hizalar. */}
      <div className="flex flex-col items-center lg:items-start justify-center gap-6 w-full lg:w-[59%] px-6 lg:pl-[max(24px,calc(50%-501px))] py-[90px] lg:py-28 text-center lg:text-left text-white">
        <p className="text-h5">WORK WITH US</p>
        <h2 className="text-h2 max-w-[274px] lg:max-w-none">Now Let’s grow Yours</h2>
        <p className="text-paragraph max-w-[257px] lg:max-w-[440px]">
          Have an idea, a brand or a question? Tell us about it and let&apos;s build something people
          will love to wear.
        </p>
        <button
          type="button"
          className="flex flex-col items-center px-10 py-[15px] border border-light-gray rounded-[5px] text-btn text-light-gray"
        >
          Join Us
        </button>
      </div>

      <Placeholder variant={1} className="hidden lg:flex lg:w-[41%] h-[636px]" />
    </section>
  )
}

export default AboutCta

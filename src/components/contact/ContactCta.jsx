function ContactCta() {
  return (
    <section className="flex flex-col w-full bg-white">
      <div className="flex flex-col items-center w-full max-w-[1050px] mx-auto px-6 pt-10 lg:pt-0 pb-28 lg:pb-20 text-center">
        <svg
          viewBox="0 0 62 64"
          fill="none"
          strokeWidth="4"
          aria-hidden="true"
          className="w-[62px] h-16 mb-2 lg:mb-4 -translate-x-3 stroke-primary"
        >
          <path d="M1 3C29 4 47 24 45 60M33 45 45 60 60 49" />
        </svg>

        <div className="flex flex-col items-center gap-[30px] lg:gap-4">
          <p className="text-h5 text-text-dark">WE Can&apos;t WAIT TO MEET YOU</p>
          <h2 className="text-h1 text-text-dark">Let’s Talk</h2>
          <button
            type="button"
            className="flex flex-col items-center px-10 py-[15px] bg-primary rounded-[5px] text-btn text-white"
          >
            Try it free now
          </button>
        </div>
      </div>
    </section>
  )
}

export default ContactCta

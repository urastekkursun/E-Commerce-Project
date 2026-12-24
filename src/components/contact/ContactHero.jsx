import BrandLogo from '../BrandLogo'
import { contactSocials } from '../../data/social'

// seed aynı kaldıkça hep aynı fotoğraf gelir
const HERO_IMAGE = 'https://picsum.photos/seed/bandage-contact/1000/1000'

function ContactHero() {
  return (
    <section className="flex flex-col w-full bg-white">
      <div className="flex flex-col lg:flex-row lg:justify-between items-center gap-10 lg:gap-[30px] w-full max-w-[1050px] mx-auto px-6 pt-20 pb-10 lg:py-0">
        <div className="flex flex-col items-center lg:items-start gap-10 lg:gap-[35px] text-center lg:text-left">
          <p className="text-h5 text-text-dark">CONTACT US</p>
          <h1 className="text-h2 lg:text-h1 text-text-dark max-w-[331px] lg:max-w-[378px]">
            Get in touch today!
          </h1>
          <p className="text-h4 text-text-second max-w-[277px] lg:max-w-[376px]">
            We know how large objects will act, but things on a small scale
            {/* cümlenin devamı yalnızca mobil tasarımda var */}
            <span className="lg:hidden"> just do not act that way.</span>
          </p>

          <div className="flex flex-col gap-5 text-h3 text-text-dark">
            <p>Phone ; +451 215 215</p>
            <p>Fax : +451 215 215</p>
          </div>

          <div className="flex flex-row items-center gap-[34px] p-2.5 text-text-dark">
            {contactSocials.map((social) => (
              <a key={social.name} href={social.href} aria-label={social.name}>
                <BrandLogo
                  viewBox={social.viewBox}
                  path={social.path}
                  className="h-[30px] w-[30px]"
                />
              </a>
            ))}
          </div>
        </div>

        <div className="relative flex items-center justify-center w-full max-w-[387px] lg:w-[500px] lg:max-w-none h-[387px] lg:h-[786px]">
          <img
            src={HERO_IMAGE}
            alt=""
            width={1000}
            height={1000}
            className="w-[294px] h-[294px] lg:w-[500px] lg:h-[500px] rounded-full object-cover bg-light-gray"
          />
          <div className="absolute right-[2%] top-[24%] w-[9px] h-[9px] lg:w-[15px] lg:h-[15px] rounded-full bg-accent-purple" />
          <div className="absolute left-[4%] bottom-[28%] w-[9px] h-[9px] lg:w-[15px] lg:h-[15px] rounded-full bg-accent-purple" />
        </div>
      </div>
    </section>
  )
}

export default ContactHero

import { Link } from 'react-router-dom'
import BrandLogo from '../components/BrandLogo'
import { footerColumns } from '../data/navigation'
import { footerSocials } from '../data/social'

function Footer() {
  return (
    <footer className="flex flex-col">
      {/* Üst bant: marka + sosyal */}
      <div className="flex flex-col bg-light-gray">
        <div className="flex flex-col md:flex-row md:justify-between md:items-center gap-2.5 w-full max-w-[1050px] mx-auto px-6 py-10">
          <Link to="/" className="text-h3 text-text-dark">
            Bandage
          </Link>
          <div className="flex flex-row items-center gap-5 text-primary">
            {footerSocials.map((social) => (
              <a key={social.name} href={social.href} aria-label={social.name}>
                <BrandLogo viewBox={social.viewBox} path={social.path} className="h-6 w-6" />
              </a>
            ))}
          </div>
        </div>
      </div>

      {/* Orta bant: link kolonları + abonelik */}
      <div className="flex flex-col bg-white">
        <div className="flex flex-col md:flex-row md:flex-wrap lg:flex-nowrap md:justify-between gap-[30px] w-full max-w-[1050px] mx-auto px-6 py-[50px]">
          {footerColumns.map((column) => (
            <div key={column.title} className="flex flex-col items-start gap-5">
              <h5 className="text-h5 text-text-dark">{column.title}</h5>
              <div className="flex flex-col items-start gap-2.5">
                {column.links.map((item) => (
                  <Link key={item.label} to={item.to} className="text-link text-text-second">
                    {item.label}
                  </Link>
                ))}
              </div>
            </div>
          ))}

          <div className="flex flex-col items-start gap-5 md:w-[321px]">
            <h5 className="text-h5 text-text-dark">Get In Touch</h5>
            <form
              className="flex flex-col items-start gap-1.5 w-full"
              onSubmit={(event) => event.preventDefault()}
            >
              <div className="flex flex-row items-stretch w-full h-[58px]">
                <label htmlFor="footer-email" className="sr-only">
                  Your Email
                </label>
                <input
                  id="footer-email"
                  type="email"
                  placeholder="Your Email"
                  className="flex-grow min-w-0 px-5 bg-input-bg border border-border-gray rounded-l-[5px] text-paragraph text-text-second outline-none focus:border-primary"
                />
                <button
                  type="submit"
                  className="flex flex-col items-center justify-center px-6 bg-primary border border-border-gray rounded-r-[5px] text-paragraph text-white"
                >
                  Subscribe
                </button>
              </div>
              <p className="text-small text-text-second">Lore imp sum dolor Amit</p>
            </form>
          </div>
        </div>
      </div>

      {/* Alt bant: telif */}
      <div className="flex flex-col bg-light-gray">
        <div className="flex flex-col w-full max-w-[1050px] mx-auto px-6 py-[25px]">
          <p className="text-h6 text-text-second text-center md:text-left">
            Made With Love By Finland All Right Reserved
          </p>
        </div>
      </div>
    </footer>
  )
}

export default Footer

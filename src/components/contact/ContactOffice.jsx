import { MapPin, Phone, Send } from 'lucide-react'
import SectionHeading from '../SectionHeading'

function EnvelopeIcon({ className }) {
  return (
    <svg viewBox="0 0 72 72" fill="none" aria-hidden="true" className={className}>
      <rect y="9" width="72" height="55" rx="8" className="fill-primary" />
      <path
        d="M0 20 36 44 72 20M0 60 27 38M72 60 45 38"
        strokeWidth="4"
        className="stroke-white"
      />
    </svg>
  )
}

const cards = [
  {
    id: 1,
    icon: <Phone size={72} strokeWidth={2.5} className="text-primary" />,
  },
  {
    id: 2,
    isDark: true,
    icon: (
      <MapPin
        size={72}
        strokeWidth={0}
        className="fill-primary [&>circle]:fill-text-dark"
      />
    ),
  },
  {
    // Mobil tasarımda kâğıt uçak, masaüstünde zarf var.
    id: 3,
    icon: (
      <>
        <Send size={72} strokeWidth={2} className="text-primary lg:hidden" />
        <EnvelopeIcon className="hidden lg:block w-[72px] h-[72px]" />
      </>
    ),
  },
]

function ContactOffice() {
  return (
    <section className="flex flex-col w-full bg-light-gray lg:bg-white">
      <div className="flex flex-col items-center gap-[60px] lg:gap-20 w-full max-w-[1050px] mx-auto px-6 py-[75px] lg:py-28">
        <div className="flex flex-col max-w-[301px] lg:max-w-[600px]">
          <SectionHeading
            tagline="VISIT OUR OFFICE"
            title="We help small businesses with big ideas"
            taglineClassName="text-h6 text-text-dark"
            titleClassName="text-h2 text-text-dark"
          />
        </div>

        <div className="flex flex-col lg:flex-row items-center lg:justify-center gap-[30px] lg:gap-0 w-full">
          {cards.map(({ id, icon, isDark }) => (
            <div
              key={id}
              className={`flex flex-col items-center gap-[15px] w-full max-w-[328px] px-10 text-center ${
                isDark ? 'py-20 bg-text-dark text-white' : 'py-[50px] bg-white text-text-dark'
              }`}
            >
              {icon}
              <div className="flex flex-col text-h6">
                <p>georgia.young@example.com</p>
                <p>georgia.young@ple.com</p>
              </div>
              <h3 className="text-h5">Get Support</h3>
              <button
                type="button"
                className="flex flex-col items-center px-5 lg:px-9 py-2.5 lg:py-[15px] border border-primary rounded-[5px] lg:rounded-[37px] text-h6 text-primary"
              >
                Submit Request
              </button>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}

export default ContactOffice

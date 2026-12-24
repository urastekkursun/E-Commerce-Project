import ContactHero from '../components/contact/ContactHero'
import ContactOffice from '../components/contact/ContactOffice'
import ContactCta from '../components/contact/ContactCta'

function ContactPage() {
  return (
    <div className="flex flex-col">
      <ContactHero />
      <ContactOffice />
      <ContactCta />
    </div>
  )
}

export default ContactPage

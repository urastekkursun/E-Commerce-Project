import SectionHeading from '../SectionHeading'
import Clients from '../home/Clients'

function AboutClients() {
  return (
    <section className="flex flex-col w-full bg-light-gray">
      <div className="flex flex-col items-center md:gap-6 w-full py-[120px] md:py-20">
        <SectionHeading
          title="Big Companies Are Here"
          titleClassName="text-h2 text-text-dark max-w-[287px] md:max-w-none mb-5"
          description="We bring well-known names and fresh styles together in one place"
          descriptionClassName="max-w-[328px] md:max-w-[547px]"
        />
        <Clients className="bg-light-gray" />
      </div>
    </section>
  )
}

export default AboutClients

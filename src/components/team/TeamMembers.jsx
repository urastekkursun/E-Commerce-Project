import Placeholder from '../Placeholder'
import SectionHeading from '../SectionHeading'
import { teamMembers } from '../../data/team'

function TeamMembers() {
  return (
    <section className="flex flex-col w-full bg-light-gray">
      <div className="flex flex-col items-center gap-[60px] md:gap-28 w-full max-w-[1050px] mx-auto px-6 py-[70px] md:py-28">
        <SectionHeading
          title="Meet Our Team"
          titleClassName="text-h2 text-text-dark max-w-[299px] md:max-w-none"
          description={
            <>
              Problems trying to resolve <br className="md:hidden" />
              the conflict between <br className="hidden md:block" />
              the two major realms of Classical physics: Newtonian&nbsp;mechanics
            </>
          }
          descriptionClassName="max-w-[298px] md:max-w-[469px]"
        />

        <div className="flex flex-col md:flex-row md:flex-wrap items-center md:items-stretch md:justify-center gap-[30px] md:gap-10">
          {teamMembers.map((member) => (
            <div
              key={member.id}
              className="flex flex-col items-center gap-2.5 w-[230px] px-5 py-[30px] bg-white text-center"
            >
              <Placeholder variant={member.variant} className="w-32 h-32 rounded-full" />
              <p className="text-h6 text-primary">{member.job}</p>
              <h3 className="text-h5 text-text-dark">{member.name}</h3>
              <p className="text-paragraph text-text-second">{member.description}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}

export default TeamMembers

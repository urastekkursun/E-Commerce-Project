import SectionHeading from '../SectionHeading'
import TeamCard from '../TeamCard'
import { teamMembers } from '../../data/team'

function AboutTeam() {
  return (
    <section className="flex flex-col w-full bg-white">
      <div className="flex flex-col items-center gap-[60px] md:gap-28 w-full max-w-[1050px] mx-auto px-6 py-[75px] md:py-28">
        <SectionHeading
          title="Meet Our Team"
          titleClassName="text-h2 text-text-dark max-w-[302px] md:max-w-none"
          description="Meet the people who plan, design and build this store"
          descriptionClassName="max-w-[302px] md:max-w-[469px]"
        />

        <div className="flex flex-col md:flex-row items-center md:items-stretch md:justify-center gap-[30px]">
          {teamMembers.map((member) => (
            <TeamCard key={member.id} member={member} />
          ))}
        </div>
      </div>
    </section>
  )
}

export default AboutTeam

import Placeholder from './Placeholder'

// Team ve About sayfalarındaki ekip kartı.
function TeamCard({ member }) {
  return (
    <div className="flex flex-col items-center gap-2.5 w-[230px] px-5 py-[30px] bg-white text-center">
      <Placeholder variant={member.variant} className="w-32 h-32 rounded-full" />
      <p className="text-h6 text-primary">{member.job}</p>
      <h3 className="text-h5 text-text-dark">{member.name}</h3>
      <p className="text-paragraph text-text-second">{member.description}</p>
    </div>
  )
}

export default TeamCard

import { BookOpen, Book, TrendingUp } from 'lucide-react'
import SectionHeading from '../SectionHeading'

const features = [
  {
    id: 1,
    Icon: BookOpen,
    title: 'Easy Wins',
    description: 'Get your best looking smile now!',
  },
  {
    id: 2,
    Icon: Book,
    title: 'Concrete',
    description:
      'Defalcate is most focused in helping you discover your most beautiful smile',
  },
  {
    id: 3,
    Icon: TrendingUp,
    title: 'Hack Growth',
    description: 'Overcome any hurdle or any other problem.',
  },
]

function Features() {
  return (
    <section className="flex flex-col w-full bg-white">
      <div className="flex flex-col items-center gap-20 w-full max-w-[1050px] mx-auto px-6 py-20">
        <SectionHeading
          tagline="Featuring Products"
          title="THE BEST SERVICES"
          description="Problems trying to resolve the conflict between the two major realms of Classical physics: Newtonian mechanics"
        />

        <div className="flex flex-col lg:flex-row lg:justify-center items-center lg:items-start gap-[30px] w-full">
          {features.map(({ id, Icon, title, description }) => (
            <div
              key={id}
              className="flex flex-col items-center gap-5 w-[315px] px-10 py-[35px] text-center"
            >
              <Icon size={72} strokeWidth={1.25} className="text-primary" />
              <h3 className="text-h3 text-text-dark">{title}</h3>
              <p className="text-paragraph text-text-second">{description}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}

export default Features
